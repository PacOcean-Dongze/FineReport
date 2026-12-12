# R2 · SQL 开发与数据集
## 开发顺序
1. R1 验证实际库与字段。先确定目标粒度和日期、门店、权限，再选视图或写 JOIN。
2. 在 DBeaver 运行具体值 SQL，核验行数与指标。日期左闭右开，明确字段，不 SELECT * 拉全量。MySQL 支持 SELECT 别名排序；若 FineReport 包装导致错误，以实机最终 SQL 为依据，改为派生表字段排序，不将某方言限制说成通用限制。
3. 在 FineReport 新建数据库查询，粘贴单条 SELECT/CTE，不粘贴 USE、建表或整份脚本。配置参数默认值、控件名、数据字典，验证实际值和空选语义。文本替换不是绑定参数；本项目参数 SQL 仅隔离只读模拟环境演示。真实生产须使用版本支持的安全参数方式、服务端值校验及数据权限。
4. 先预览数据集，再预览 CPT/FVS，再导出核对。视图、窗口函数等须核实 JDBC/引擎兼容；必要时经管理员授权创建数据库视图。
 
## SQL 模式
- 汇总达成率 SUM(net_amount)/NULLIF(SUM(target_amount),0)，客单价 SUM(net_amount)/NULLIF(SUM(order_cnt),0)。
- 日期×门店全组合只在业务要求显示无销售日期且规模可控时生成；先限定日期和组织，再 LEFT JOIN 聚合事实。
- 环比用 LAG，在窗口计算后过滤输出月份；同比分母需上年数据，本库无 2025 年数据。
- TopN 用 ROW_NUMBER（固定名额）或 DENSE_RANK（保留并列），排序加稳定键。
- 费用、库存、订单等不同粒度不得随意 JOIN。复核目标为零、没有订单、空筛选、跨月、大小写、重复键。
 
查看 workbench/sql/02_analytics.sql、database/06_practice_queries.sql 和 G02。运行 `node scripts/check-sql.js assets/dataset-example.sql`；检查器不会执行 SQL，不能替代数据库只读账号与审查。检查通过后仍须实机验证。
