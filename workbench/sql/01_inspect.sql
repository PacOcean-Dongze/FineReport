-- Local lab only; metadata row estimates are not exact counts.
USE biz_report_lab;
SELECT DATABASE() AS active_db,VERSION() AS mysql_version;
SELECT table_name,table_type,table_rows,table_comment FROM information_schema.tables
WHERE table_schema=DATABASE() ORDER BY table_type,table_name;
SELECT table_name,ordinal_position,column_name,column_type,is_nullable,column_key,column_comment
FROM information_schema.columns WHERE table_schema=DATABASE() ORDER BY table_name,ordinal_position;
SELECT table_name,index_name,non_unique,GROUP_CONCAT(column_name ORDER BY seq_in_index) AS columns_in_index
FROM information_schema.statistics WHERE table_schema=DATABASE() GROUP BY table_name,index_name,non_unique;
SELECT table_name,column_name,referenced_table_name,referenced_column_name
FROM information_schema.key_column_usage WHERE table_schema=DATABASE() AND referenced_table_name IS NOT NULL
ORDER BY table_name,column_name;
SELECT COUNT(*) AS orders FROM fact_order;
SELECT COUNT(*) AS detail_rows,COUNT(DISTINCT o.order_id) AS order_count
FROM fact_order o JOIN fact_order_item i ON i.order_id=o.order_id;
EXPLAIN SELECT order_id,store_id FROM fact_order WHERE order_date>='2026-10-01' AND order_date<'2026-11-01' AND store_id=1;
