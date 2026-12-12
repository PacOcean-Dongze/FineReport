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
