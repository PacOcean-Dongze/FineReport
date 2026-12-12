-- 03: 生成全年业务数据。纯 SQL，无 Python、无存储过程、无 SOURCE、无外部 CSV。
-- 12 店 * 365 天 * 5 单/天/店，最后一天第12店故意无销售（保留目标）。
-- 每个订单2行商品；折扣、数量、商品、支付方式由固定公式决定，方便复现与对账。
USE biz_report_lab;
SET NAMES utf8mb4;

START TRANSACTION;
INSERT INTO fact_order(order_id,order_time,order_date,store_id)
SELECT DATEDIFF(d.d,'2026-01-01')*60+(s.store_id-1)*5+n.n+1,
       TIMESTAMP(d.d,MAKETIME(10+n.n*2,MOD(s.store_id*7+n.n*11,60),0)),d.d,s.store_id
FROM dim_date d CROSS JOIN dim_store s CROSS JOIN util_digit n
WHERE d.d BETWEEN '2026-01-01' AND '2026-12-31' AND s.store_id BETWEEN 1 AND 12 AND n.n<5
AND NOT(d.d='2026-12-31' AND s.store_id=12)
ON DUPLICATE KEY UPDATE order_id=fact_order.order_id;

INSERT INTO fact_order_item(order_id,line_no,product_id,quantity,sale_price,unit_cost,discount_rate,line_amount,cost_amount)
SELECT x.oid,x.ln,p.product_id,x.qty,p.unit_price,p.unit_cost,x.disc,
       ROUND(x.qty*p.unit_price*(1-x.disc),2),ROUND(x.qty*p.unit_cost,2)
FROM (
  SELECT o.order_id AS oid,n.n+1 AS ln,1+MOD(o.order_id+7*n.n,24) AS pid,
         1+MOD(o.order_id+n.n,4) AS qty,
         CASE WHEN MOD(o.order_id+n.n,5)=0 THEN 0.1000 ELSE 0.0000 END AS disc
  FROM fact_order o CROSS JOIN util_digit n
  WHERE o.order_id BETWEEN 1 AND 21900 AND n.n<2
) x JOIN dim_product p ON p.product_id=x.pid
ON DUPLICATE KEY UPDATE line_no=fact_order_item.line_no;

INSERT INTO fact_daily_target(d,store_id,target_amount)
SELECT d.d,s.store_id,CASE WHEN d.d='2026-01-01' AND s.store_id=1 THEN 0
       ELSE 1100+s.store_id*35+IF(d.is_weekend=1,300,0) END
FROM dim_date d CROSS JOIN dim_store s
WHERE d.d BETWEEN '2026-01-01' AND '2026-12-31' AND s.store_id BETWEEN 1 AND 12
ON DUPLICATE KEY UPDATE target_amount=fact_daily_target.target_amount;

INSERT INTO fact_payment(order_id,payment_method,amount)
SELECT i.order_id,CASE MOD(i.order_id,4) WHEN 0 THEN '微信' WHEN 1 THEN '支付宝' WHEN 2 THEN '银行卡' ELSE '现金' END,
       SUM(i.line_amount)
FROM fact_order_item i WHERE i.order_id BETWEEN 1 AND 21900 GROUP BY i.order_id
ON DUPLICATE KEY UPDATE amount=fact_payment.amount;

INSERT INTO fact_monthly_expense(ym,store_id,rent_amount,labor_amount,other_amount)
SELECT m.ym,s.store_id,12000+s.store_id*250,9000+s.store_id*120,1500+MONTH(m.d)*80
FROM dim_date m CROSS JOIN dim_store s
WHERE m.d BETWEEN '2026-01-01' AND '2026-12-31' AND DAY(m.d)=1 AND s.store_id BETWEEN 1 AND 12
ON DUPLICATE KEY UPDATE ym=fact_monthly_expense.ym;

INSERT INTO fact_inventory_snapshot(snapshot_date,store_id,product_id,stock_qty,safety_qty)
SELECT d.d,s.store_id,p.product_id,MOD(s.store_id*17+p.product_id*13+MONTH(d.d)*7,100),20+MOD(p.product_id,3)*5
FROM dim_date d CROSS JOIN dim_store s CROSS JOIN dim_product p
WHERE d.d BETWEEN '2026-01-01' AND '2026-12-31' AND d.d=LAST_DAY(d.d)
AND s.store_id BETWEEN 1 AND 12 AND p.product_id BETWEEN 1 AND 24
ON DUPLICATE KEY UPDATE stock_qty=fact_inventory_snapshot.stock_qty;

INSERT INTO sys_audit_log(log_id,event_time,operation,result_code,actor_code)
SELECT DATEDIFF(d,'2026-01-01')+1,TIMESTAMP(d,'09:00:00'),
       CASE MOD(DAYOFYEAR(d),3) WHEN 0 THEN '导出' WHEN 1 THEN '查询' ELSE '登录' END,
       IF(MOD(DAYOFYEAR(d),17)=0,'FAIL','OK'),CONCAT('DEMO',LPAD(MOD(DAYOFYEAR(d),8)+1,2,'0'))
FROM dim_date WHERE d BETWEEN '2026-01-01' AND '2026-12-31'
ON DUPLICATE KEY UPDATE log_id=sys_audit_log.log_id;
COMMIT;
