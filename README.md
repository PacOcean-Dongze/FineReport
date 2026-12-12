# FineReport Academy 2.0 | 零基础教学 + 企业开发工作台

面向第一次接触 FineReport、希望从 SQL 取数走到企业报表交付的学员。中文课程以 **DBeaver Community + MySQL Server + FineReport 11.5.17 本地设计器** 为基线，使用可复现的模拟门店经营数据。不是帆软官方项目。

## 版本基线：FineReport 11.5.17

本课程锁定 FineReport **11.5.17**（官方 2026-11-10 发布），不再使用泛称 11.x 作为操作基线。请在设计器「帮助 → 关于软件」核对实际版本。本版自 11.5.1 起已无新建 FRM 入口，新组件式看板使用 FVS；已有 FRM 仍可维护。FVS 依赖实际安装的兼容 FineVis 插件及工程许可；没有条件时按 D02 的 CPT 替代路线学习。详见 [VERSION_11.5.17.md](VERSION_11.5.17.md)。

## 只给 Agent 一个链接即可开始

将下面一段发送给支持 Git/文件读取的本地 Agent（例如具备本地文件及浏览器能力的编码 Agent）：

> 加载 https://github.com/PacOcean-Dongze/FineReport.git ，读取 README.md、AGENTS.md 和 SKILL.md，打开交互教程 index.html，启动 FineReport 零基础教学。按我选择的章节一步一步教，结合练习数据库和我的实际界面进行核验。

Agent 应读取 [AGENTS.md](AGENTS.md) 的教学协议。若能打开本地浏览器，会呈现可点击章节的学习网页；若不能打开，可提供章节编号菜单并通过对话教学。**不是所有 Agent 都能直接在聊天中展示可点击界面；网页没有接入模型 API，选择章节后可复制指令到 Agent。** 无需 API Key、npm、付费后端或额外插件来阅读网页。

## 直接打开课程（无需 Agent）

```bash
git clone https://github.com/PacOcean-Dongze/FineReport.git
cd FineReport
```

Windows 双击 `start.cmd` 或 `index.html`；其他系统直接在浏览器打开 `index.html`。也可在仓库目录运行：

```bash
python -m http.server 8765 --bind 127.0.0.1
```

浏览器访问 http://127.0.0.1:8765/ ，终端 Ctrl+C 停止服务。使用本地 HTTP 可获得较一致的浏览器进度存储；直接 file:// 也能阅读。若没有 Git，可在 GitHub 的 Code → Download ZIP 下载并解压，再打开 index.html。GitHub 的源码预览不会执行网页。

## 课程导航

| 阶段 | 章节 | 能力 |
| --- | --- | --- |
| A 入门 | [A01](lessons/A01.md) · [A02](lessons/A02.md) · [A03](lessons/A03.md) | 三软件分工、DBeaver 连接与导入、SQL |
| B 普通报表 | [B01](lessons/B01.md) · [B02](lessons/B02.md) · [B03](lessons/B03.md) · [B04](lessons/B04.md) | 服务器数据集、父子格、交叉表、公式与导出 |
| C 参数 | [C01](lessons/C01.md) · [C02](lessons/C02.md) · [C03](lessons/C03.md) | 日期/下拉框、复选框、级联、钻取 |
| D 看板 | [D01](lessons/D01.md) · [D02](lessons/D02.md) | 图表、FVS、组件联动 |
| E 交付 | [E01](lessons/E01.md) · [E02](lessons/E02.md) · [E03](lessons/E03.md) | 填报、部署、权限、调度和性能 |
| F 实战 | [F01](lessons/F01.md) · [F02](lessons/F02.md) | 完整项目、毕业考核 |
| G 企业开发工作台 | [G01](lessons/G01.md) · [G02](lessons/G02.md) · [G03](lessons/G03.md) · [G04](lessons/G04.md) · [G05](lessons/G05.md) · [G06](lessons/G06.md) · [G07](lessons/G07.md) | 数据库认知、高级 SQL、JS、企业项目、集成、排错、交付 |

24 章均有目标、原理、详细操作、验收、练习、参考答案、测验、排错与参考文档。网页可检索章节、记录完成进度与笔记、上一章/下一章、复制 SQL、展开答案及导出学习记录，还有多选查询模拟实验。模拟器不连接数据库、不生成实际 CPT。

## 企业开发工作台（本地 Agent）

通过 [SKILL.md](SKILL.md) 按任务分流：R1 数据库分析、R2 SQL 开发、R3 JS 事件、R4 教学、R5 操作指导/排错、R6 系统集成、R7 项目验收。支持按需阅读 `references/`、复用 `assets/`、执行 `scripts/` 静态检查。学习从 A01 开始；具备基础后进入 G01–G07；业务使用者可优先 A01/C01/B04，运维优先 E02/E03/G05/G06/G07。参考项目采用专有许可，本仓库只借鉴工作流组织方式，不直接移植其文档、SQL 或脚本；以本项目 11.5.17、CPT/FVS、MySQL 与 DBeaver 为准。

[企业项目任务书](projects/retail-operations.md) · [工作台使用说明](workbench/README.md) · [数据资产卡](assets/data-asset-card.md) · [口径确认单](assets/metric-contract.md) · [交付清单](assets/delivery-checklist.md)

可选检查（Node 18+，无需安装 npm 依赖）：`node tests/check.js`、`node tests/workbench-check.js`、`node scripts/check-sql.js assets/dataset-example.sql`、`node scripts/check-js.js assets/control-event.js`。这些均不是实机验收。

## 新增：企业经营数据包（DBeaver 一键导入）

[database/README.md](database/README.md) 是完整数据包说明。新手可直接下载 [database/00_install_all.sql](database/00_install_all.sql)，在 DBeaver 本地 MySQL SQL Editor 中按 Alt+X 执行整个文件，自动创建独立的 `biz_report_lab`（14 张表、7 个视图、12 门店、24 商品、21,895 单、43,790 条订单明细、2026 全年数据），再运行 [database/05_verify.sql](database/05_verify.sql) 与 [database/06_practice_queries.sql](database/06_practice_queries.sql)。也可分阶段执行。原有 17 章标准答案继续使用基础库 `biz_report_training`，两者可并存，进阶库用于独立实操；不覆盖任何已有业务库。首次确认同名库不存在或确为本课程库，真实 MySQL 执行后必须验收。

## 本地数据库实操（基础课程）

1. 安装或复用 [MySQL Community Server](https://dev.mysql.com/downloads/mysql/)、[DBeaver Community](https://dbeaver.io/download/) 与合法 FineReport 设计器。MySQL 存储数据并执行 SQL；DBeaver 编写和验证 SQL；FineReport 独立连接 MySQL，不通过 DBeaver 转发。详见 [A02](lessons/A02.md)。
2. 在 DBeaver 连接 **本地练习实例**（Host 127.0.0.1、实际 Port、Database 初次留空），用有建库权限的账户测试连接。将 [sql/01_init.sql](sql/01_init.sql) 完整载入 SQL 编辑器，清除选区并按 Alt+X 执行整个脚本；它使用独立的 `biz_report_training`，不覆盖原有 `biz_report`。若已有同名非课程库，停止，先核对。
3. 刷新 Database Navigator，展开 biz_report_training 的 Tables / Views，执行 [sql/02_verify.sql](sql/02_verify.sql)。Alt+X 执行脚本，Ctrl+Enter 执行当前/选中语句。初始值：3 门店、16 单、9 日报行、销售 6000、目标 6400、达成 93.75%、毛利 2400。
4. 先在 DBeaver 核验 SQL，再按 B01 在 FineReport 设计器独立建立 `training_mysql` 连接及服务器数据集；按 E01 单独配置仅测试表的写权限。不把任何账号密码写入仓库。
5. 已有数据库可以另行适配，先核对表结构、粒度与字段；不要直接替换库名假定兼容。

## 文件结构

```text
FineReport/
  AGENTS.md             Agent 教学协议
  SKILL.md              按需加载的开发工作台入口
  references/           开发与排错手册
  workbench/sql/        元数据、分析与业务验收 SQL
  assets/               可复用交付模板
  projects/             企业项目任务书
  scripts/              可选静态检查
  README.md             启动说明
  COURSE_INDEX.md       章节目录
  index.html            本地网页入口
  course.js             课程内容数据
  app.js                交互与多选模拟
  style.css             页面样式
  start.cmd             Windows 打开课程
  lessons/              独立 Markdown 章节
  database/             企业经营综合练习库（含一键安装、分阶段脚本、数据字典、练习）
  sql/01_init.sql       建库、表、模拟数据、视图
  sql/02_verify.sql     对账查询
  tests/check.js        内容与模拟器静态/逻辑检查（可选 Node）
```

## 数据字典与安全

- dim_store：门店维度；主键 store_id。fact_order：订单事实；主键 order_id；每条订单仅一行。fact_daily_target：日期×门店目标。v_daily_store_sales：日期×门店，包含无订单的目标日期；销售/目标比值为小数，目标为 0 或缺失时达成率为空。
- v_monthly_store_pnl：月份×门店。v_order_detail：订单明细。lab_feedback：仅用于测试填报。
- 模拟数据不代表任何真实企业。所有账号、接口、公司数据库和生产权限均由用户自行授权管理。参数替换语法只用于本地只读演示，不等于预编译绑定；生产必须有服务端授权、校验和防注入措施。
- FineReport 版本、许可和界面可能不同；课程提供官方帮助参考。安装包、商业许可、实际 CPT/FVS（旧 FRM 仅维护） 产物不随仓库分发。学习者需亲自在设计器操作并核对结果。网页进度只存浏览器，可手动导出/导入，不与 Agent 自动同步。
- 可选检查：安装 Node 后运行 `node tests/check.js`。这是课程数据和模拟计算检查，不代替真实 MySQL/FineReport 验证。

官方文档：[DBeaver MySQL 连接](https://dbeaver.com/docs/dbeaver/Database-driver-MySQL/) · [DBeaver SQL 执行](https://dbeaver.com/docs/dbeaver/SQL-Execution/) · [FineReport 帮助中心](https://help.fanruan.com/finereport/)。
