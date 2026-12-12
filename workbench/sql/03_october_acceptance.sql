-- G04 / G07 | Initial synthetic lab; read-only acceptance.
USE biz_report_lab;
SELECT 'October daily' AS test_name,372 AS expected,COUNT(*) AS actual,
 IF(COUNT(*)=372,'PASS','FAIL') AS status FROM v_daily_store_sales WHERE d>='2026-10-01' AND d<'2026-11-01';
SELECT 'Zhengzhou two stores' AS test_name,62 AS expected,COUNT(*) AS actual,
 IF(COUNT(*)=62,'PASS','FAIL') AS status FROM v_daily_store_sales
 WHERE d>='2026-10-01' AND d<'2026-11-01' AND city='郑州' AND store_code IN ('S001','S002');
SELECT 'October KPIs' AS test_name,SUM(net_amount) AS sales,SUM(target_amount) AS target,
 SUM(order_cnt) AS orders,SUM(gross_profit) AS profit,
 SUM(net_amount)/NULLIF(SUM(target_amount),0) AS rate,
 IF(SUM(net_amount)=543221.10 AND SUM(target_amount)=526230 AND SUM(order_cnt)=1860 AND SUM(gross_profit)=284667.60,'PASS','FAIL') AS status
 FROM v_daily_store_sales WHERE d>='2026-10-01' AND d<'2026-11-01';
SELECT 'October payment reconciliation' AS test_name,
 (SELECT SUM(payment_amount) FROM v_payment_summary WHERE order_date>='2026-10-01' AND order_date<'2026-11-01') AS payments,
 (SELECT SUM(net_amount) FROM v_daily_store_sales WHERE d>='2026-10-01' AND d<'2026-11-01') AS sales,
 IF((SELECT SUM(payment_amount) FROM v_payment_summary WHERE order_date>='2026-10-01' AND order_date<'2026-11-01')=
 (SELECT SUM(net_amount) FROM v_daily_store_sales WHERE d>='2026-10-01' AND d<'2026-11-01'),'PASS','FAIL') AS status;
SELECT 'October monthly PNL' AS test_name,COUNT(*) AS row_count,SUM(operating_profit) AS operating_profit,
 IF(COUNT(*)=12 AND SUM(operating_profit)=-23792.40,'PASS','FAIL') AS status
 FROM v_monthly_store_pnl WHERE ym='2026-10';
SELECT 'October inventory alerts' AS test_name,73 AS expected,COUNT(*) AS actual,
 IF(COUNT(*)=73,'PASS','FAIL') AS status FROM v_inventory_alert WHERE snapshot_date='2026-10-31' AND alert_status='预警';
