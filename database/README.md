# 企业经营实训数据库（独立数据包）
本目录参考 FineReport_WorkBench 的分阶段 SQL 安装思路，重新设计独立的虚构零售/餐饮经营数据。无需 Python、CSV 或其他生成工具。目标 MySQL 8.0.16+；DBeaver Community 中可以直接运行纯 SQL。未在真实 MySQL 实例执行验证，安装后请先执行验收脚本。
 
## 选哪一个库？
- **biz_report_training**：原来的 3 天、3 门店、16 单、9 日报行基础库（sql/01_init.sql）。A01–F02 的原有标准答案和网页模拟器使用这个库，保持不变。
- **biz_report_lab**：本目录新增的 2026 全年企业实训库，12 门店、24 商品、21895 单、43790 明细，适合进阶 SQL、经营报表、FVS、库存、支付与利润。两库可以并存，不影响已有 biz_report。进阶库门店主键是整数，门店编码是 store_code；不要直接把基础库 SQL 的 S001 当成整数 store_id。
 
## DBeaver 一键安装（推荐小白）
1. 下载或 git pull 项目；启动本地 MySQL 与 DBeaver。新建或打开本地 MySQL 连接（Host 127.0.0.1，实际端口，具有建库权限的账号），测试连接。不要选择公司或生产连接。
2. 在 DBeaver 新建 SQL 脚本，执行 `SELECT VERSION(), @@port, DATABASE();` 和 `SHOW DATABASES LIKE 'biz_report_lab';`。若同名数据库存在且非本课程创建，**停止**。不要随意删除它。
3. 用文本编辑器打开 [00_install_all.sql](00_install_all.sql)，将全部 SQL 复制到已绑定本地连接的空白 SQL Editor（也可通过 DBeaver 导入脚本）。确认连接和 UTF-8 编码，取消局部选区，按 **Alt+X**（Execute SQL Script），等待全部语句执行结束并查看执行日志。脚本已含 USE，不需要事先创建库，不需要运行其他安装文件。第一次若失败，停止并排错；DDL 可能已经提交。
4. 右键本地连接 → Refresh，展开 biz_report_lab → Tables / Views。预期有 **14 张表、7 个视图**。若处于手动提交模式，确认脚本执行 COMMIT；必要时刷新。
5. 一键脚本末尾已包含验收；还可单独打开 [05_verify.sql](05_verify.sql) 按 Alt+X 检查所有 PASS/FAIL。**Ctrl+Enter** 用于单条查询，不用于执行整个安装文件。
6. 开始 [06_practice_queries.sql](06_practice_queries.sql)，逐条执行，观察结果。进入 FineReport，使用新建的独立 JDBC 连接 `lab_mysql`，URL 为 `jdbc:mysql://127.0.0.1:3306/biz_report_lab`（替换实际端口）；报表使用仅有必要 SELECT 权限的本地账户，填报需单独限定 lab_feedback 写权限。
 
## 分阶段导入（学习数据库结构时推荐）
也可以不运行 00，而是按顺序在同一本地连接分别运行每个脚本，每个都按 Alt+X：
 
| 文件 | 内容 |
| --- | --- |
| [01_create_database.sql](01_create_database.sql) | 创建独立数据库 |
| [02_schema.sql](02_schema.sql) | 创建表、主键、外键、索引 |
| [03_base_data.sql](03_base_data.sql) | 日期、门店、分类、供应商、商品、填报初始数据 |
| [04_generate_data.sql](04_generate_data.sql) | 全年订单、商品明细、目标、支付、费用、库存、日志 |
| [04b_views.sql](04b_views.sql) | 报表视图 |
| [05_verify.sql](05_verify.sql) | 只读验收，对账 |
| [06_practice_queries.sql](06_practice_queries.sql) | 14 项只读实操 |
 
00 是前六个阶段文件（01、02、03、04、04b、05）的完整拼接版本，**二选一**即可。重复安装采用固定主键、冲突时不覆盖既有记录；视图定义会重新创建。重复运行不是重置工具，不会自动恢复被修改的业务数据。无 DROP DATABASE、TRUNCATE、DELETE，不自动创建用户或保存密码。若练习数据已修改，验收数字可能改变。
 
## 初始数据规模（理论验收）
 
| 对象 | 行数 |
| --- | ---: |
| util_digit | 10 |
| dim_date | 365 |
| dim_store | 12 |
| dim_category | 4 |
| dim_supplier | 4 |
| dim_product | 24 |
| fact_order | 21895 |
| fact_order_item | 43790 |
| fact_daily_target | 4380 |
| fact_payment | 21895 |
| fact_monthly_expense | 144 |
| fact_inventory_snapshot | 3456 |
| sys_audit_log | 365 |
| lab_feedback | 1 |
| v_daily_store_sales | 4380 |
| v_monthly_store_pnl | 144 |
| v_inventory_alert | 3456（其中预警 866） |
 
全年销售预期 **6394217.50 元**，目标 **6187715.00 元**，毛利 **3350806.00 元**。初始值由生成规则计算，需以真实 MySQL 执行验收为准。2026-01-01 第1店零目标但有销售；2026-12-31 第12店无订单但有目标。
 
## 数据字典 / 粒度
| 表或视图 | 关键字段与粒度 |
| --- | --- |
| util_digit | n：0–9，用于纯 SQL 批量生成 |
| dim_date | d：每天一行；ym、weekday_no、is_weekend |
| dim_store | store_id 整数主键；store_code S001…S012、store_name、city、brand、floor_no |
| dim_category | category_id、category_name |
| dim_supplier | supplier_id、supplier_name |
| dim_product | product_id、category_id、supplier_id、unit_price、unit_cost |
| fact_order | order_id、order_date、order_time、store_id；订单头一行一单 |
| fact_order_item | order_id+line_no；quantity、sale_price、discount_rate、line_amount、cost_amount |
| fact_daily_target | d+store_id；target_amount |
| fact_payment | order_id；payment_method、amount，一单一支付 |
| fact_monthly_expense | ym+store_id；租金、人工、其他费用 |
| fact_inventory_snapshot | snapshot_date+store_id+product_id；月末库存、安全库存 |
| sys_audit_log | log_id、event_time、operation、result_code、虚构 actor_code |
| lab_feedback | feedback_id、store_id、score、note（唯一填报测试表） |
| v_order_detail | 一单一商品行；不可用 COUNT(*) 作为订单数 |
| v_order_summary | 一单一行；净销售、成本、毛利、件数 |
| v_daily_store_sales | 一天一家店；销售、目标、达成率、订单数、客单价、毛利 |
| v_monthly_store_pnl | 一月一家店；销售、毛利、费用、模拟经营利润 |
| v_inventory_alert | 月末×店×商品；stock_qty、safety_qty、alert_status |
| v_product_sales | 日期×店×商品；销量、销售、毛利 |
| v_payment_summary | 日期×店×支付方式；payment_cnt、payment_amount |
 
指标：净销售=数量×售价×(1−折扣率)，毛利=净销售−商品成本，整体达成率=SUM(销售)/NULLIF(SUM(目标),0)，客单价=销售/订单数，经营利润=毛利−模拟费用（非完整会计利润）。库存是快照，不能跨月份简单求和；目标、费用必须先按相同粒度聚合再 JOIN。全部数据为模拟，不对应真实品牌、个人或公司。
 
## FineReport 11.5.17 进阶实操路线
建 lab_mysql 连接后先在 DBeaver 核验 [06_practice_queries.sql](06_practice_queries.sql)，然后创建服务器数据集：ds_lab_daily（日报）、ds_lab_store（门店字典）、ds_lab_pnl（月报）、ds_lab_inventory（库存预警）、ds_lab_product（品类分析）、ds_lab_payment（支付）。每个数据集使用一条 SELECT，不要把 USE 或整份 SQL 安装脚本粘贴到 FineReport 数据集。
 
建议独立完成：10月经营日报（372行，12×31）、城市下拉联动门店复选框（郑州双选S001/S002为62行）、按门店钻取订单、月度损益表（12行）、品类及支付图表、月末库存预警、KPI 驾驶舱（FVS，需兼容 FineVis 插件及许可；不可用则按 D02 制作 CPT 替代页）、填报练习。11.5.17 无新建 FRM 入口。DBeaver 验证 FineReport 参数时先换为真实值。生产使用受支持的安全参数机制及服务端数据授权；本练习只用本地只读数据。
 
参考结构：[FineReport_WorkBench/sql](https://github.com/HoneybadgerOvO/FineReport_WorkBench/tree/main/sql)。本目录不复制其 SQL 内容，使用本项目独立生成的表和数据。
