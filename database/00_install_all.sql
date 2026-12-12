-- FineReport Academy | 企业经营综合练习库 | MySQL 8.0.16+
-- 全部为确定性模拟数据。仅在授权的本地练习 MySQL 实例运行。
-- 首次运行前手动执行 SHOW DATABASES LIKE 'biz_report_lab';
-- 若已存在且不是本项目创建的数据库，停止！本脚本不删除库、不清空表、不修改原有 biz_report 或 biz_report_training。

CREATE DATABASE IF NOT EXISTS biz_report_lab DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE biz_report_lab;
SET NAMES utf8mb4;



-- 01: 创建表（先维度、后事实）；InnoDB 保证外键约束。
USE biz_report_lab;
SET NAMES utf8mb4;

CREATE TABLE IF NOT EXISTS util_digit (
  n TINYINT UNSIGNED PRIMARY KEY
) ENGINE=InnoDB COMMENT='数字辅助表：0到9';
CREATE TABLE IF NOT EXISTS dim_date (
  d DATE PRIMARY KEY, ym CHAR(7) NOT NULL, weekday_no TINYINT NOT NULL, is_weekend TINYINT NOT NULL,
  KEY idx_ym(ym)
) ENGINE=InnoDB COMMENT='日期维度：一日一行';
CREATE TABLE IF NOT EXISTS dim_store (
  store_id INT PRIMARY KEY, store_code VARCHAR(12) NOT NULL UNIQUE, store_name VARCHAR(60) NOT NULL,
  city VARCHAR(30) NOT NULL, floor_no INT NOT NULL, brand VARCHAR(40) NOT NULL,
  KEY idx_city(city,store_id)
) ENGINE=InnoDB COMMENT='门店维度';
CREATE TABLE IF NOT EXISTS dim_category (
  category_id INT PRIMARY KEY, category_name VARCHAR(40) NOT NULL UNIQUE
) ENGINE=InnoDB COMMENT='商品分类';
CREATE TABLE IF NOT EXISTS dim_supplier (
  supplier_id INT PRIMARY KEY, supplier_name VARCHAR(60) NOT NULL
) ENGINE=InnoDB COMMENT='模拟供应商';
CREATE TABLE IF NOT EXISTS dim_product (
  product_id INT PRIMARY KEY, product_code VARCHAR(12) NOT NULL UNIQUE, product_name VARCHAR(60) NOT NULL,
  category_id INT NOT NULL, supplier_id INT NOT NULL,
  unit_price DECIMAL(10,2) NOT NULL, unit_cost DECIMAL(10,2) NOT NULL,
  FOREIGN KEY(category_id) REFERENCES dim_category(category_id),
  FOREIGN KEY(supplier_id) REFERENCES dim_supplier(supplier_id),
  CHECK(unit_price>0 AND unit_cost>=0 AND unit_cost<=unit_price)
) ENGINE=InnoDB COMMENT='商品维度与标准售价成本';
CREATE TABLE IF NOT EXISTS fact_order (
  order_id INT PRIMARY KEY, order_time DATETIME NOT NULL, order_date DATE NOT NULL, store_id INT NOT NULL,
  FOREIGN KEY(order_date) REFERENCES dim_date(d), FOREIGN KEY(store_id) REFERENCES dim_store(store_id),
  KEY idx_date_store(order_date,store_id), KEY idx_store_date(store_id,order_date)
) ENGINE=InnoDB COMMENT='订单头：每订单一行，不重复存储金额';
CREATE TABLE IF NOT EXISTS fact_order_item (
  order_id INT NOT NULL, line_no INT NOT NULL, product_id INT NOT NULL, quantity INT NOT NULL,
  sale_price DECIMAL(10,2) NOT NULL, unit_cost DECIMAL(10,2) NOT NULL, discount_rate DECIMAL(5,4) NOT NULL,
  line_amount DECIMAL(12,2) NOT NULL, cost_amount DECIMAL(12,2) NOT NULL,
  PRIMARY KEY(order_id,line_no), KEY idx_product(product_id),
  FOREIGN KEY(order_id) REFERENCES fact_order(order_id),
  FOREIGN KEY(product_id) REFERENCES dim_product(product_id),
  CHECK(quantity>0 AND sale_price>=0 AND unit_cost>=0 AND discount_rate BETWEEN 0 AND 1 AND line_amount>=0 AND cost_amount>=0)
) ENGINE=InnoDB COMMENT='订单明细：每订单每行商品一行；折扣率是减免比例';
CREATE TABLE IF NOT EXISTS fact_daily_target (
  d DATE NOT NULL, store_id INT NOT NULL, target_amount DECIMAL(12,2) NOT NULL,
  PRIMARY KEY(d,store_id),
  FOREIGN KEY(d) REFERENCES dim_date(d), FOREIGN KEY(store_id) REFERENCES dim_store(store_id),
  CHECK(target_amount>=0)
) ENGINE=InnoDB COMMENT='每日门店目标';
CREATE TABLE IF NOT EXISTS fact_payment (
  order_id INT PRIMARY KEY, payment_method VARCHAR(20) NOT NULL, amount DECIMAL(12,2) NOT NULL,
  FOREIGN KEY(order_id) REFERENCES fact_order(order_id), CHECK(amount>=0)
) ENGINE=InnoDB COMMENT='每订单一笔支付，与订单金额对账';
CREATE TABLE IF NOT EXISTS fact_monthly_expense (
  ym CHAR(7) NOT NULL, store_id INT NOT NULL, rent_amount DECIMAL(12,2) NOT NULL,
  labor_amount DECIMAL(12,2) NOT NULL, other_amount DECIMAL(12,2) NOT NULL,
  PRIMARY KEY(ym,store_id), FOREIGN KEY(store_id) REFERENCES dim_store(store_id),
  CHECK(rent_amount>=0 AND labor_amount>=0 AND other_amount>=0)
) ENGINE=InnoDB COMMENT='月度门店费用，不得直接连接订单明细重复求和';
CREATE TABLE IF NOT EXISTS fact_inventory_snapshot (
  snapshot_date DATE NOT NULL, store_id INT NOT NULL, product_id INT NOT NULL,
  stock_qty INT NOT NULL, safety_qty INT NOT NULL,
  PRIMARY KEY(snapshot_date,store_id,product_id),
  FOREIGN KEY(snapshot_date) REFERENCES dim_date(d),
  FOREIGN KEY(store_id) REFERENCES dim_store(store_id),
  FOREIGN KEY(product_id) REFERENCES dim_product(product_id),
  CHECK(stock_qty>=0 AND safety_qty>=0)
) ENGINE=InnoDB COMMENT='月末库存快照；库存不能跨日期直接求和';
CREATE TABLE IF NOT EXISTS sys_audit_log (
  log_id INT PRIMARY KEY, event_time DATETIME NOT NULL, operation VARCHAR(30) NOT NULL,
  result_code VARCHAR(15) NOT NULL, actor_code VARCHAR(20) NOT NULL
) ENGINE=InnoDB COMMENT='虚构系统日志，不含真实账号';
CREATE TABLE IF NOT EXISTS lab_feedback (
  feedback_id VARCHAR(12) PRIMARY KEY, store_id INT NOT NULL, score INT NOT NULL, note VARCHAR(200) NOT NULL DEFAULT '',
  FOREIGN KEY(store_id) REFERENCES dim_store(store_id), CHECK(score BETWEEN 1 AND 5)
) ENGINE=InnoDB COMMENT='填报练习专用表';


-- 02: 基础数据。使用固定主键、重复执行不新增重复记录，也不会覆盖已编辑的记录。
USE biz_report_lab;
SET NAMES utf8mb4;

START TRANSACTION;
INSERT INTO util_digit(n) VALUES (0),(1),(2),(3),(4),(5),(6),(7),(8),(9)
ON DUPLICATE KEY UPDATE n=util_digit.n;
INSERT INTO dim_date(d,ym,weekday_no,is_weekend)
SELECT x.d,DATE_FORMAT(x.d,'%Y-%m'),WEEKDAY(x.d)+1,IF(WEEKDAY(x.d)>=5,1,0)
FROM (SELECT DATE_ADD('2026-01-01',INTERVAL (a.n+10*b.n+100*c.n) DAY) AS d
      FROM util_digit a CROSS JOIN util_digit b CROSS JOIN util_digit c
      WHERE a.n+10*b.n+100*c.n<365) x
ON DUPLICATE KEY UPDATE d=dim_date.d;
INSERT INTO dim_store(store_id,store_code,store_name,city,floor_no,brand) VALUES
(1,'S001','郑州·禾味餐厅1店','郑州',2,'禾味餐厅'),
(2,'S002','郑州·青禾茶饮2店','郑州',3,'青禾茶饮'),
(3,'S003','郑州·悦食小馆3店','郑州',4,'悦食小馆'),
(4,'S004','郑州·星点零售4店','郑州',5,'星点零售'),
(5,'S005','洛阳·禾味餐厅5店','洛阳',2,'禾味餐厅'),
(6,'S006','洛阳·青禾茶饮6店','洛阳',3,'青禾茶饮'),
(7,'S007','洛阳·悦食小馆7店','洛阳',4,'悦食小馆'),
(8,'S008','洛阳·星点零售8店','洛阳',5,'星点零售'),
(9,'S009','开封·禾味餐厅9店','开封',2,'禾味餐厅'),
(10,'S010','开封·青禾茶饮10店','开封',3,'青禾茶饮'),
(11,'S011','开封·悦食小馆11店','开封',4,'悦食小馆'),
(12,'S012','开封·星点零售12店','开封',5,'星点零售')
ON DUPLICATE KEY UPDATE store_id=dim_store.store_id;
INSERT INTO dim_category(category_id,category_name) VALUES (1,'主食'),(2,'饮品'),(3,'甜点'),(4,'零售用品')
ON DUPLICATE KEY UPDATE category_id=dim_category.category_id;
INSERT INTO dim_supplier(supplier_id,supplier_name) VALUES (1,'模拟供应商甲'),(2,'模拟供应商乙'),(3,'模拟供应商丙'),(4,'模拟供应商丁')
ON DUPLICATE KEY UPDATE supplier_id=dim_supplier.supplier_id;
INSERT INTO dim_product(product_id,product_code,product_name,category_id,supplier_id,unit_price,unit_cost) VALUES
(1,'P001','招牌牛肉饭',1,1,27,11.5),
(2,'P002','番茄鸡肉饭',1,2,34,15),
(3,'P003','菌菇盖饭',1,3,41,18.5),
(4,'P004','香辣鸡腿饭',1,4,48,22),
(5,'P005','照烧鸡排饭',1,1,55,25.5),
(6,'P006','时蔬拌饭',1,2,62,29),
(7,'P007','原味奶茶',2,3,69,32.5),
(8,'P008','茉莉鲜茶',2,4,76,36),
(9,'P009','柠檬果茶',2,1,83,39.5),
(10,'P010','黑糖奶茶',2,2,90,43),
(11,'P011','乌龙茶',2,3,97,46.5),
(12,'P012','桂花酸梅汤',2,4,23,9.5),
(13,'P013','芝士蛋糕',3,1,30,13),
(14,'P014','芒果布丁',3,2,37,16.5),
(15,'P015','红豆面包',3,3,44,20),
(16,'P016','抹茶曲奇',3,4,51,23.5),
(17,'P017','焦糖蛋挞',3,1,58,27),
(18,'P018','巧克力松饼',3,2,65,30.5),
(19,'P019','纸巾',4,3,72,34),
(20,'P020','保温杯',4,4,79,37.5),
(21,'P021','帆布袋',4,1,86,41),
(22,'P022','餐具套装',4,2,93,44.5),
(23,'P023','便携水瓶',4,3,100,48),
(24,'P024','随行收纳盒',4,4,26,11)
ON DUPLICATE KEY UPDATE product_id=dim_product.product_id;
INSERT INTO lab_feedback(feedback_id,store_id,score,note) VALUES ('F001',1,3,'初始模拟反馈')
ON DUPLICATE KEY UPDATE feedback_id=lab_feedback.feedback_id;
COMMIT;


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
