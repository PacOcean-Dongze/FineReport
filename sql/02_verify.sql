-- Read-only acceptance queries. Initial synthetic dataset only.
USE biz_report_training;
SELECT 'stores=3' AS expected, COUNT(*) actual FROM dim_store;
SELECT 'orders=16' AS expected, COUNT(*) actual FROM fact_order;
SELECT 'daily_rows=9' AS expected, COUNT(*) actual FROM v_daily_store_sales;
SELECT 'sales=6000,target=6400,rate=0.9375,profit=2400' AS expected,
 SUM(net_amount) sales,SUM(target_amount) target,
 SUM(net_amount)/NULLIF(SUM(target_amount),0) rate,SUM(gross_profit) profit
FROM v_daily_store_sales;
SELECT store_id,net_amount,target_amount,achieve_rate,order_cnt,gross_profit
FROM v_monthly_store_pnl ORDER BY store_id;
SELECT d,SUM(net_amount) sales FROM v_daily_store_sales GROUP BY d ORDER BY d;
SELECT * FROM v_daily_store_sales WHERE d='2026-10-03' AND store_id='S003';
-- Expected: zero sales, zero target, NULL achieve_rate, zero orders.
SELECT city,COUNT(*) daily_rows,SUM(net_amount) sales FROM v_daily_store_sales GROUP BY city;
SELECT * FROM lab_feedback ORDER BY feedback_id; -- initial F001; changes after E01 are expected
