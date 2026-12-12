-- 04: 报表视图；先汇总明细，后关联目标或费用，避免一对多放大金额。
USE biz_report_lab;
SET NAMES utf8mb4;

CREATE OR REPLACE SQL SECURITY INVOKER VIEW v_order_detail AS
SELECT o.order_id,o.order_time,o.order_date,s.store_id,s.store_code,s.store_name,s.city,s.brand,s.floor_no,
       i.line_no,p.product_id,p.product_name,c.category_id,c.category_name,i.quantity,i.sale_price,i.discount_rate,
       i.line_amount,i.cost_amount,i.line_amount-i.cost_amount AS gross_profit
FROM fact_order o JOIN dim_store s ON s.store_id=o.store_id
JOIN fact_order_item i ON i.order_id=o.order_id
JOIN dim_product p ON p.product_id=i.product_id JOIN dim_category c ON c.category_id=p.category_id;

CREATE OR REPLACE SQL SECURITY INVOKER VIEW v_order_summary AS
SELECT o.order_id,o.order_date,o.order_time,o.store_id,s.store_code,s.store_name,s.city,
       SUM(i.line_amount) AS net_amount,SUM(i.cost_amount) AS cost_amount,
       SUM(i.line_amount-i.cost_amount) AS gross_profit,SUM(i.quantity) AS item_qty
FROM fact_order o JOIN dim_store s ON s.store_id=o.store_id
JOIN fact_order_item i ON i.order_id=o.order_id
GROUP BY o.order_id,o.order_date,o.order_time,o.store_id,s.store_code,s.store_name,s.city;

CREATE OR REPLACE SQL SECURITY INVOKER VIEW v_daily_store_sales AS
SELECT k.d,k.store_id,s.store_code,s.store_name,s.city,s.brand,s.floor_no,
       COALESCE(o.net_amount,0) AS net_amount,t.target_amount,
       COALESCE(o.net_amount,0)/NULLIF(t.target_amount,0) AS achieve_rate,
       COALESCE(o.order_cnt,0) AS order_cnt,COALESCE(o.gross_profit,0) AS gross_profit,
       COALESCE(o.net_amount,0)/NULLIF(o.order_cnt,0) AS avg_order_value
FROM (SELECT d,store_id FROM fact_daily_target UNION SELECT order_date,store_id FROM fact_order) k
JOIN dim_store s ON s.store_id=k.store_id
LEFT JOIN fact_daily_target t ON t.d=k.d AND t.store_id=k.store_id
LEFT JOIN (SELECT order_date,store_id,SUM(net_amount) AS net_amount,COUNT(*) AS order_cnt,SUM(gross_profit) AS gross_profit
           FROM v_order_summary GROUP BY order_date,store_id) o ON o.order_date=k.d AND o.store_id=k.store_id;

CREATE OR REPLACE SQL SECURITY INVOKER VIEW v_monthly_store_pnl AS
SELECT a.ym,a.store_id,a.store_code,a.store_name,a.city,a.net_amount,a.target_amount,
       a.net_amount/NULLIF(a.target_amount,0) AS achieve_rate,a.order_cnt,a.gross_profit,
       e.rent_amount,e.labor_amount,e.other_amount,
       e.rent_amount+e.labor_amount+e.other_amount AS expense_amount,
       a.gross_profit-e.rent_amount-e.labor_amount-e.other_amount AS operating_profit
FROM (SELECT DATE_FORMAT(d,'%Y-%m') AS ym,store_id,store_code,store_name,city,
             SUM(net_amount) AS net_amount,SUM(target_amount) AS target_amount,SUM(order_cnt) AS order_cnt,
             SUM(gross_profit) AS gross_profit
      FROM v_daily_store_sales GROUP BY DATE_FORMAT(d,'%Y-%m'),store_id,store_code,store_name,city) a
LEFT JOIN fact_monthly_expense e ON e.ym=a.ym AND e.store_id=a.store_id;

CREATE OR REPLACE SQL SECURITY INVOKER VIEW v_inventory_alert AS
SELECT i.snapshot_date,i.store_id,s.store_name,s.city,i.product_id,p.product_name,c.category_name,
       i.stock_qty,i.safety_qty,i.stock_qty-i.safety_qty AS stock_gap,
       CASE WHEN i.stock_qty<i.safety_qty THEN '预警' ELSE '正常' END AS alert_status
FROM fact_inventory_snapshot i JOIN dim_store s ON s.store_id=i.store_id
JOIN dim_product p ON p.product_id=i.product_id JOIN dim_category c ON c.category_id=p.category_id;

CREATE OR REPLACE SQL SECURITY INVOKER VIEW v_product_sales AS
SELECT order_date,store_id,product_id,product_name,category_id,category_name,
       SUM(quantity) AS quantity,SUM(line_amount) AS net_amount,SUM(gross_profit) AS gross_profit
FROM v_order_detail GROUP BY order_date,store_id,product_id,product_name,category_id,category_name;

CREATE OR REPLACE SQL SECURITY INVOKER VIEW v_payment_summary AS
SELECT o.order_date,o.store_id,s.store_name,s.city,p.payment_method,COUNT(*) AS payment_cnt,SUM(p.amount) AS payment_amount
FROM fact_payment p JOIN fact_order o ON o.order_id=p.order_id JOIN dim_store s ON s.store_id=o.store_id
GROUP BY o.order_date,o.store_id,s.store_name,s.city,p.payment_method;
