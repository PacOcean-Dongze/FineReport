-- 05: 初次全新安装的只读验收。每个结果 expected 与 actual 相等，status 为 PASS。
-- 学员修改测试数据后相应结果会变化；不要通过重新导入覆盖练习结果。
USE biz_report_lab;
SET NAMES utf8mb4;

SELECT 'util_digit' AS object_name,10 AS expected,COUNT(*) AS actual,IF(COUNT(*)=10,'PASS','FAIL') AS status FROM util_digit;
SELECT 'dim_date' AS object_name,365 AS expected,COUNT(*) AS actual,IF(COUNT(*)=365,'PASS','FAIL') AS status FROM dim_date;
SELECT 'dim_store' AS object_name,12 AS expected,COUNT(*) AS actual,IF(COUNT(*)=12,'PASS','FAIL') AS status FROM dim_store;
SELECT 'dim_category' AS object_name,4 AS expected,COUNT(*) AS actual,IF(COUNT(*)=4,'PASS','FAIL') AS status FROM dim_category;
SELECT 'dim_supplier' AS object_name,4 AS expected,COUNT(*) AS actual,IF(COUNT(*)=4,'PASS','FAIL') AS status FROM dim_supplier;
SELECT 'dim_product' AS object_name,24 AS expected,COUNT(*) AS actual,IF(COUNT(*)=24,'PASS','FAIL') AS status FROM dim_product;
SELECT 'fact_order' AS object_name,21895 AS expected,COUNT(*) AS actual,IF(COUNT(*)=21895,'PASS','FAIL') AS status FROM fact_order;
SELECT 'fact_order_item' AS object_name,43790 AS expected,COUNT(*) AS actual,IF(COUNT(*)=43790,'PASS','FAIL') AS status FROM fact_order_item;
SELECT 'fact_daily_target' AS object_name,4380 AS expected,COUNT(*) AS actual,IF(COUNT(*)=4380,'PASS','FAIL') AS status FROM fact_daily_target;
SELECT 'fact_payment' AS object_name,21895 AS expected,COUNT(*) AS actual,IF(COUNT(*)=21895,'PASS','FAIL') AS status FROM fact_payment;
SELECT 'fact_monthly_expense' AS object_name,144 AS expected,COUNT(*) AS actual,IF(COUNT(*)=144,'PASS','FAIL') AS status FROM fact_monthly_expense;
SELECT 'fact_inventory_snapshot' AS object_name,3456 AS expected,COUNT(*) AS actual,IF(COUNT(*)=3456,'PASS','FAIL') AS status FROM fact_inventory_snapshot;
SELECT 'sys_audit_log' AS object_name,365 AS expected,COUNT(*) AS actual,IF(COUNT(*)=365,'PASS','FAIL') AS status FROM sys_audit_log;
SELECT 'lab_feedback' AS object_name,1 AS expected,COUNT(*) AS actual,IF(COUNT(*)=1,'PASS','FAIL') AS status FROM lab_feedback;
SELECT 'v_daily_store_sales' AS object_name,4380 AS expected,COUNT(*) AS actual,IF(COUNT(*)=4380,'PASS','FAIL') AS status FROM v_daily_store_sales;
SELECT 'v_monthly_store_pnl' AS object_name,144 AS expected,COUNT(*) AS actual,IF(COUNT(*)=144,'PASS','FAIL') AS status FROM v_monthly_store_pnl;
SELECT 'v_inventory_alert:预警' AS object_name,866 AS expected,COUNT(*) AS actual,IF(COUNT(*)=866,'PASS','FAIL') AS status FROM v_inventory_alert WHERE alert_status='预警';
SELECT '全年销售目标及毛利' AS check_name,
       6394217.50 AS expected_sales,SUM(net_amount) AS actual_sales,
       6187715.00 AS expected_target,SUM(target_amount) AS actual_target,
       3350806.00 AS expected_profit,SUM(gross_profit) AS actual_profit,
       IF(SUM(net_amount)=6394217.50 AND SUM(target_amount)=6187715 AND SUM(gross_profit)=3350806.00,'PASS','FAIL') AS status
FROM v_daily_store_sales;
SELECT '订单、支付金额差异' AS check_name,0 AS expected,COUNT(*) AS actual,IF(COUNT(*)=0,'PASS','FAIL') AS status
FROM v_order_summary o LEFT JOIN fact_payment p ON p.order_id=o.order_id WHERE p.order_id IS NULL OR p.amount<>o.net_amount;
SELECT '目标为0时达成率为空' AS check_name,1 AS expected,COUNT(*) AS actual,IF(COUNT(*)=1,'PASS','FAIL') AS status
FROM v_daily_store_sales WHERE d='2026-01-01' AND store_id=1 AND target_amount=0 AND achieve_rate IS NULL;
SELECT '无订单日期保留目标' AS check_name,1 AS expected,COUNT(*) AS actual,IF(COUNT(*)=1,'PASS','FAIL') AS status
FROM v_daily_store_sales WHERE d='2026-12-31' AND store_id=12 AND order_cnt=0 AND net_amount=0 AND target_amount>0;
SELECT '订单明细与日报对账' AS check_name,
       (SELECT SUM(line_amount) FROM fact_order_item) AS detail_sales,
       (SELECT SUM(net_amount) FROM v_daily_store_sales) AS daily_sales,
       IF((SELECT SUM(line_amount) FROM fact_order_item)=(SELECT SUM(net_amount) FROM v_daily_store_sales),'PASS','FAIL') AS status;
SELECT '月报与日报对账' AS check_name,
       (SELECT SUM(net_amount) FROM v_monthly_store_pnl) AS monthly_sales,
       (SELECT SUM(net_amount) FROM v_daily_store_sales) AS daily_sales,
       IF((SELECT SUM(net_amount) FROM v_monthly_store_pnl)=(SELECT SUM(net_amount) FROM v_daily_store_sales),'PASS','FAIL') AS status;
