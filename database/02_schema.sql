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
