---
name: finereport-academy
description: FineReport 11.5.17 中文教学与企业报表工作台。用于 DBeaver/MySQL 数据库认知、数据集 SQL、CPT/FVS 参数与事件、操作指导、接口集成、排错和项目验收。
metadata:
  version: "2.0.0"
  language: zh-CN
---
# FineReport Academy 工作台

## 入口
先读 AGENTS.md、VERSION_11.5.17.md 和 COURSE_INDEX.md。默认 Windows + DBeaver Community + MySQL + FineReport 11.5.17。教学使用基础库 biz_report_training；G01/G02/G04/G07 使用企业库 biz_report_lab，G03 使用基础库，G05/G06 按任务确认。新建看板为 FVS（核对 FineVis 插件和许可），旧 FRM 仅维护。不得把两个库的字段互换。已有环境不重复安装。

按用户任务选一条主路线；需要时串联，不要一次读完全部资料。先说明模板类型、数据库、实际版本、需求口径和交付目标；尚未确定的业务规则明确列为待确认。

| 指令 | 场景 | 先读资料 | 可复用产物 |
| --- | --- | --- | --- |
| R1 | 数据库认知、数据模型、查表 | references/database-analysis.md | workbench/sql/01_inspect.sql、assets/data-asset-card.md |
| R2 | 写 SQL、指标、排名、参数 | references/sql-development.md | workbench/sql/02_analytics.sql、assets/dataset-example.sql、scripts/check-sql.js |
| R3 | 控件与 JS 事件 | references/js-events.md | assets/control-event.js、scripts/check-js.js |
| R4 | 从零教学、章节学习 | references/teaching.md、COURSE_INDEX.md | lessons/、index.html |
| R5 | 设计器操作、排错 | references/operations.md | assets/incident-report.md |
| R6 | 接口、系统集成 | references/integration.md | assets/test-cases.md |
| R7 | 交付、验收、评审 | references/delivery.md | assets/delivery-checklist.md、projects/retail-operations.md |

## 执行标准
- R1 → R2：先核对真实表结构、粒度、主外键和口径确认单，再编写 SQL。数据库认知仅授权只读，生产避免大表全扫。初始化限于用户确认的本地练习实例。
- R2 → R3：先用 DBeaver 具体值 SQL 得到正确结果，再到 FineReport 数据集预览；只有原生参数/控件不能完成时添加 JS。查官方 API、明确事件位置与运行上下文，禁止猜测接口名。
- R4：展示可点章节网页或编号菜单，按目标、最小实例、点击步骤、结果、独立练习逐步教学。先画表头坐标，再写 SQL。学生未提交证据，不宣布通过。
- R5：每步给位置、输入、预期、失败分支；版本/插件差异依据截图。排错保持备份，一次只改变一项；不未经验证改写模板内部文件。
- R6：仅授权测试环境、官方支持的 API 与管理员认可的最小权限应用。不得复制真实 Cookie、Token 或绕过鉴权；无法核验接口时交付测试计划。
- R7：分别记录静态检查、数据库执行、设计器预览、权限及业务验收。失败修复后回归；缺环境注明未验证。生产部署由有授权人员执行。
 
## 可选本地检查
Node 18+：`node tests/check.js`、`node scripts/check-sql.js <sql文件>`、`node scripts/check-js.js <js文件>`。检查器为有限静态规则，不证明安全、语法或实机兼容。不能运行就记录，不谎报成功。课程网页无需 Node。

## 边界
参考 FineReport_WorkBench 的工作流设计思想，本仓库独立编写，不复制其专有内容，不要求安装上游 skill。连接凭据、公司数据、客户信息不入 GitHub。所有未实机验证的操作明确标注。
