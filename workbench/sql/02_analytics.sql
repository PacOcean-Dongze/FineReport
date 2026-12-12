-- G02 | MySQL 8.x. Run one query at a time.
USE biz_report_lab;
-- Month over month; first month NULL. Do not filter before LAG.
WITH m AS (
 SELECT ym,store_id,store_name,net_amount,LAG(net_amount) OVER(PARTITION BY store_id ORDER BY ym) AS prev_sales
 FROM v_monthly_store_pnl
)
SELECT ym,store_id,store_name,net_amount,prev_sales,(net_amount-prev_sales)/NULLIF(prev_sales,0) AS mom_rate
FROM m ORDER BY ym,store_id;
-- Fixed Top 3 per month (36 rows).
WITH ranked AS (
 SELECT ym,store_id,store_name,net_amount,ROW_NUMBER() OVER(PARTITION BY ym ORDER BY net_amount DESC,store_id) AS rn
 FROM v_monthly_store_pnl
)
SELECT ym,store_id,store_name,net_amount,rn FROM ranked WHERE rn<=3 ORDER BY ym,rn;
-- Category share for October.
SELECT category_name,SUM(line_amount) AS sales,
 SUM(line_amount)/NULLIF(SUM(SUM(line_amount)) OVER(),0) AS share
FROM v_order_detail WHERE order_date>='2026-10-01' AND order_date<'2026-11-01'
GROUP BY category_name ORDER BY category_name;
-- Date/store skeleton for a limited week; preserves no-sale day.
SELECT d.d,s.store_code,COALESCE(v.net_amount,0) AS sales,v.target_amount,
 CASE WHEN v.d IS NULL THEN '缺记录' ELSE '有记录' END AS data_status
FROM dim_date d CROSS JOIN dim_store s
LEFT JOIN v_daily_store_sales v ON v.d=d.d AND v.store_id=s.store_id
WHERE d.d>='2026-12-25' AND d.d<'2027-01-01'
ORDER BY d.d,s.store_code;
