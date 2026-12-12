# FineReport 11.5.17 版本操作说明

本项目固定 Windows + DBeaver Community + MySQL Server + FineReport 11.5.17 本地设计器。帆软官方更新日志记载 11.5.17 于 2026-11-10 发布；涉及 FVS V4.16.0、PDF 导出相关插件优化及云账号单点登录插件。它不代表所有机器都已安装该 FVS 插件或获得相应许可。

## 安装与确认
1. 已安装 11.5.17：直接打开设计器，帮助 → 关于软件，确认版本及 JAR 日期。不要自动升级。若需安装，从帆软官方下载渠道查找对应版本或联系官方获取，不使用不明镜像。
2. 核对本地工作目录；在 DBeaver 先验证练习库 SQL，再在设计器通过服务器 → 定义数据连接建立独立 MySQL JDBC 连接。通过服务器 → 服务器数据集添加数据库查询；在模板内选择对应服务器/模板数据集。
3. FVS 另行确认 FineVis 插件版本、启用状态和工程许可；不要把服务器版本与插件版本等同。记录截图及环境，不记录密码。

## 版本差异与操作路线
| 功能 | 11.5.17 课程路线 |
| --- | --- |
| 新建普通报表 | 文件 → 新建普通报表；CPT |
| 服务器数据集 | 服务器 → 服务器数据集；按 B01 创建及预览 |
| 参数/下拉复选框 | CPT 参数面板；数据字典实际值/显示值；字符串返回、半角逗号、空开始/结束符；按 C01/C02 |
| 新建驾驶舱 | 文件 → 新建可视化看板（FineVis/FVS 插件和许可满足时）；按 D02 |
| 旧决策报表 FRM | 11.5.1 起取消新建入口；已有 FRM 可继续编辑与访问。迁移前备份、逐项验收 |
| FVS 联动 | 组件交互 → 点击事件 → 组件联动；指定对象和参数值；实际字段以安装插件为准 |
| 无 FVS 条件 | 普通 CPT 指标/图表、参数与钻取替代交付；不计作已完成 FVS |
| 定时调度 | 使用授权测试平台；结合运行检测、执行记录及日志（11.5.13 已引入运行检测） |
| 安全 | 11.5.10 已内置安全检查；勿禁用安全机制以解决连接或权限问题 |

## 官方核对资料
- [11.5.17 更新日志](https://help.fanruan.com/finereport/doc-view-5608.html)
- [11.5.1 更新日志：FRM 新建入口变更](https://help.fanruan.com/finereport/doc-view-5530.html)
- [版本日志索引](https://help.fanruan.com/finereport/doc-view-4699.html)
- [定义数据连接](https://help.fanruan.com/finereport/doc-view-234.html)
- [服务器数据集](https://help.fanruan.com/finereport/doc-view-235.html)
- [数据集参数](https://help.fanruan.com/finereport/doc-view-158.html)
- [下拉复选框控件](https://help.fanruan.com/finereport/doc-view-256.html)
- [FVS 界面概览](https://help.fanruan.com/finereport/doc-view-4733.html)
- [FVS 表格组件](https://help.fanruan.com/finereport/doc-view-4337.html)
- [FVS 图表组件](https://help.fanruan.com/finereport/doc-view-4339.html)
- [FVS 点击联动组件](https://help.fanruan.com/finereport/edition-view-60905-18.html)
- [注册管理 / FVS 功能点](https://help.fanruan.com/finereport/doc-view-658.html)

官方在线帮助可能随版本更新，并非全部页面都是 11.5.17 的固定截图；应优先核对页面的版本表及用户实际界面。课程进行了文档级适配，尚未在真实 11.5.17 客户端逐步执行；实际许可、驱动、组件与菜单须现场核验。
