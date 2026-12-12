# R1 · MySQL 数据库认知
先在 DBeaver 确认连接和活动库，练习用 biz_report_lab；陌生业务库仅使用授权只读账号。运行 workbench/sql/01_inspect.sql（其中 USE 仅针对练习库，真实库先确认目标再改）。依次观察表清单、字段类型、PK/索引、FK，不先查询全表。
 
## 如何判断粒度
fact_order 一单一行，fact_order_item 一单两行；连接后 21,895 → 43,790 行是正常的一对多，订单数用 COUNT(DISTINCT order_id) 或订单级视图。fact_daily_target 是日期×门店、fact_monthly_expense 是月×店，必须先把销售聚到相同粒度才能连接；库存快照不跨时间求和。NULL 目标不同于 0 目标。
 
## DBeaver 操作
左侧 Database Navigator → 表 → 双击 → Properties/Columns、Constraints、Foreign Keys、Indexes；右键 → SQL Editor → New SQL Script。Ctrl+Enter 单条，Alt+X 整段。information_schema 的 TABLE_ROWS 为估算；准确 COUNT(*) 仅在练习库或经评估的有限范围使用。EXPLAIN 普通查询先看 type、key、rows，估算不是实测。避免向生产运行 EXPLAIN ANALYZE 或无边界抽样。
 
## 交付
填写 assets/data-asset-card.md 与 assets/metric-contract.md，注明时间字段、主键、粒度、来源、指标公式和空值语义。没有字段证据则标待确认，不能编造。G01 是完整实操。
