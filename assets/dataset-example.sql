-- Example dataset: biz_report_lab, October, one row per store/day.
-- In DBeaver validate concrete values; in FineReport use ONE SELECT.
-- No credentials, no writes; real deployment requires server-side authorization.
SELECT d,city,store_code,store_name,net_amount,target_amount,achieve_rate,order_cnt,gross_profit
FROM v_daily_store_sales
WHERE d>='2026-10-01' AND d<'2026-11-01' AND city='郑州'
ORDER BY d,store_code;
