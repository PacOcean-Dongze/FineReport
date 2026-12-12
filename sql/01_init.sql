-- FineReport Academy / MySQL 8.x
-- Synthetic data only. Run in a LOCAL practice instance with CREATE privileges.
-- This creates a separate schema; it never touches biz_report or production.
-- If the schema already exists and was not created by this course, STOP.
-- Rerunning keeps existing rows (including feedback edits); it is not a reset.
CREATE DATABASE IF NOT EXISTS biz_report_training CHARACTER SET utf8mb4;
USE biz_report_training;

CREATE TABLE IF NOT EXISTS dim_store (
  store_id VARCHAR(10) PRIMARY KEY,
  store_name VARCHAR(80) NOT NULL,
  city VARCHAR(30) NOT NULL,
  KEY idx_city(city,store_id)
);
CREATE TABLE IF NOT EXISTS fact_order (
  order_id VARCHAR(12) PRIMARY KEY,
  order_date DATE NOT NULL,
  store_id VARCHAR(10) NOT NULL,
  net_amount DECIMAL(12,2) NOT NULL CHECK (net_amount >= 0),
  cost_amount DECIMAL(12,2) NOT NULL CHECK (cost_amount >= 0 AND cost_amount <= net_amount),
  FOREIGN KEY (store_id) REFERENCES dim_store(store_id),
  KEY idx_date_store(order_date,store_id)
);
CREATE TABLE IF NOT EXISTS fact_daily_target (
  d DATE NOT NULL,
  store_id VARCHAR(10) NOT NULL,
  target_amount DECIMAL(12,2) NOT NULL CHECK (target_amount >= 0),
  PRIMARY KEY(d,store_id),
  FOREIGN KEY (store_id) REFERENCES dim_store(store_id)
);
CREATE TABLE IF NOT EXISTS lab_feedback (
  feedback_id VARCHAR(12) PRIMARY KEY,
  store_id VARCHAR(10) NOT NULL,
  score INT NOT NULL CHECK(score BETWEEN 1 AND 5),
  note VARCHAR(200) NOT NULL DEFAULT '',
  FOREIGN KEY(store_id) REFERENCES dim_store(store_id)
);

START TRANSACTION;
INSERT INTO dim_store(store_id,store_name,city) VALUES
('S001','郑州·示例一店','郑州'),('S002','郑州·示例二店','郑州'),('S003','洛阳·示例三店','洛阳')
ON DUPLICATE KEY UPDATE store_id=dim_store.store_id;
INSERT INTO fact_order(order_id,order_date,store_id,net_amount,cost_amount) VALUES
('O001','2026-10-01','S001',400,240),('O002','2026-10-01','S001',600,360),
('O003','2026-10-01','S002',200,120),('O004','2026-10-01','S002',400,240),
('O005','2026-10-01','S003',150,90),('O006','2026-10-01','S003',250,150),
('O007','2026-10-02','S001',300,180),('O008','2026-10-02','S001',500,300),
('O009','2026-10-02','S002',400,240),('O010','2026-10-02','S002',500,300),
('O011','2026-10-02','S003',200,120),('O012','2026-10-02','S003',400,240),
('O013','2026-10-03','S001',700,420),('O014','2026-10-03','S001',500,300),
('O015','2026-10-03','S002',200,120),('O016','2026-10-03','S002',300,180)
ON DUPLICATE KEY UPDATE order_id=fact_order.order_id;
INSERT INTO fact_daily_target(d,store_id,target_amount) VALUES
('2026-10-01','S001',1000),('2026-10-01','S002',800),('2026-10-01','S003',500),
('2026-10-02','S001',1000),('2026-10-02','S002',800),('2026-10-02','S003',500),
('2026-10-03','S001',1000),('2026-10-03','S002',800),('2026-10-03','S003',0)
ON DUPLICATE KEY UPDATE d=fact_daily_target.d;
INSERT INTO lab_feedback(feedback_id,store_id,score,note)
VALUES ('F001','S001',3,'初始测试记录')
ON DUPLICATE KEY UPDATE feedback_id=lab_feedback.feedback_id;
COMMIT;

-- Union all date/store keys so orders without targets are not silently dropped.
-- Missing target stays NULL; an explicitly zero target is different.
CREATE OR REPLACE SQL SECURITY INVOKER VIEW v_daily_store_sales AS
SELECT k.d,s.city,k.store_id,s.store_name,
       COALESCE(o.net_amount,0) AS net_amount,
       t.target_amount,
       COALESCE(o.net_amount,0)/NULLIF(t.target_amount,0) AS achieve_rate,
       COALESCE(o.order_cnt,0) AS order_cnt,
       COALESCE(o.gross_profit,0) AS gross_profit
FROM (
  SELECT d,store_id FROM fact_daily_target
  UNION
  SELECT order_date,store_id FROM fact_order
) k
JOIN dim_store s ON s.store_id=k.store_id
LEFT JOIN fact_daily_target t ON t.d=k.d AND t.store_id=k.store_id
LEFT JOIN (
  SELECT order_date,store_id,SUM(net_amount) net_amount,
         COUNT(*) order_cnt,SUM(net_amount-cost_amount) gross_profit
  FROM fact_order GROUP BY order_date,store_id
) o ON o.order_date=k.d AND o.store_id=k.store_id;
CREATE OR REPLACE SQL SECURITY INVOKER VIEW v_monthly_store_pnl AS
SELECT DATE_FORMAT(d,'%Y-%m') ym,store_id,store_name,city,
       SUM(net_amount) net_amount,SUM(target_amount) target_amount,
       SUM(net_amount)/NULLIF(SUM(target_amount),0) achieve_rate,
       SUM(order_cnt) order_cnt,SUM(gross_profit) gross_profit
FROM v_daily_store_sales GROUP BY DATE_FORMAT(d,'%Y-%m'),store_id,store_name,city;
CREATE OR REPLACE SQL SECURITY INVOKER VIEW v_order_detail AS
SELECT o.order_id,o.order_date,o.store_id,s.store_name,s.city,
       o.net_amount,o.cost_amount,o.net_amount-o.cost_amount gross_profit
FROM fact_order o JOIN dim_store s ON s.store_id=o.store_id;

SELECT COUNT(*) stores FROM dim_store;
SELECT COUNT(*) orders,SUM(net_amount) sales FROM fact_order;
SELECT COUNT(*) daily_rows,SUM(net_amount) sales,SUM(target_amount) target,
       SUM(net_amount)/NULLIF(SUM(target_amount),0) rate,SUM(gross_profit) profit
FROM v_daily_store_sales;
