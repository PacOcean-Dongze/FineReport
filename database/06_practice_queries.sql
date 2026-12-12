-- 06: 只读业务练习：在 DBeaver 中 Ctrl+Enter 逐条执行；按需求修改条件。
USE biz_report_lab;
SET NAMES utf8mb4;

-- 1. 订单明细：单行商品粒度，不能把 COUNT(*) 当订单数。
SELECT * FROM v_order_detail WHERE order_date='2026-10-01' ORDER BY order_id,line_no LIMIT 20;
-- 2. 日报：日期×门店粒度，支持 FineReport 明细/分页。
SELECT d,city,store_code,store_name,net_amount,target_amount,achieve_rate,order_cnt,gross_profit
FROM v_daily_store_sales WHERE d BETWEEN '2026-10-01' AND '2026-10-31' ORDER BY d,store_id;
-- 3. 月度门店排名：10月销售、目标、达成率、客单价。
SELECT store_code,store_name,SUM(net_amount) AS sales,SUM(target_amount) AS target,
       SUM(net_amount)/NULLIF(SUM(target_amount),0) AS rate,
       SUM(net_amount)/NULLIF(SUM(order_cnt),0) AS avg_order_value
FROM v_daily_store_sales WHERE d>='2026-10-01' AND d<'2026-11-01'
GROUP BY store_code,store_name ORDER BY sales DESC,store_code;
-- 4. 城市筛选字典（actual city / display city）
SELECT DISTINCT city FROM dim_store ORDER BY city;
-- 5. 门店字典（actual store_code / display store_name）
SELECT store_code,store_name FROM dim_store WHERE city='郑州' ORDER BY store_code;
-- 6. 多选查询：DBeaver 具体值版；FineReport 本地只读课可用经过校验的参数替换。
SELECT d,city,store_code,store_name,net_amount,target_amount,achieve_rate
FROM v_daily_store_sales WHERE d>='2026-10-01' AND d<'2026-11-01'
AND city='郑州' AND FIND_IN_SET(store_code,'S001,S002')>0 ORDER BY d,store_code;
-- 7. 驾驶舱 KPI（整体达成率不能直接平均）
SELECT SUM(net_amount) AS sales,SUM(target_amount) AS target,
       SUM(net_amount)/NULLIF(SUM(target_amount),0) AS rate,SUM(order_cnt) AS orders,
       SUM(gross_profit) AS gross_profit
FROM v_daily_store_sales WHERE d BETWEEN '2026-10-01' AND '2026-10-31';
-- 8. 销售趋势
SELECT d,SUM(net_amount) AS sales,SUM(target_amount) AS target
FROM v_daily_store_sales WHERE d BETWEEN '2026-10-01' AND '2026-10-31' GROUP BY d ORDER BY d;
-- 9. 商品分类销售（图表）
SELECT category_name,SUM(net_amount) AS sales,SUM(quantity) AS qty
FROM v_product_sales WHERE order_date BETWEEN '2026-10-01' AND '2026-10-31' GROUP BY category_name ORDER BY sales DESC;
-- 10. 月度经营损益
SELECT * FROM v_monthly_store_pnl WHERE ym='2026-10' ORDER BY operating_profit DESC;
-- 11. 月末库存预警（库存是快照，不跨日期求和）
SELECT snapshot_date,store_name,product_name,stock_qty,safety_qty,stock_gap
FROM v_inventory_alert WHERE snapshot_date='2026-10-31' AND alert_status='预警' ORDER BY stock_gap;
-- 12. 支付方式分析
SELECT payment_method,SUM(payment_amount) AS amount,SUM(payment_cnt) AS orders
FROM v_payment_summary WHERE order_date BETWEEN '2026-10-01' AND '2026-10-31' GROUP BY payment_method ORDER BY amount DESC;
-- 13. 日志统计
SELECT operation,result_code,COUNT(*) AS cnt FROM sys_audit_log GROUP BY operation,result_code ORDER BY operation,result_code;
-- 14. 填报专用查询
SELECT feedback_id,store_id,score,note FROM lab_feedback ORDER BY feedback_id;
