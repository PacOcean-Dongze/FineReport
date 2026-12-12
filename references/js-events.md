# R3 · 控件事件和 JS
首先尝试 C01/C02 的原生参数与字典联动。CPT 单元格公式使用帆软公式；SQL 数据集使用 MySQL；浏览器 JS 仅放在事件编辑区。FVS 事件与 CPT 不可混用。
 
## 已查阅的官方接口资料
- [控件事件](https://help.fanruan.com/finereport/doc-view-1176.html)：初始化、编辑后、点击等事件的触发条件因控件而异。
- [获取控件](https://help.fanruan.com/finereport/doc-view-1677.html)：当前控件事件中 this 可指向控件对象，示例 this.getValue()。
- [JS API 汇总](https://help.fanruan.com/finereport/doc-view-4327)：核对具体方法、模板类型、版本、移动端和 FVS 支持情况。
 
## 最小可观察实验
复制 C01 的 CPT，选参数控件 store → 事件设置 → 编辑后 → 粘贴 assets/control-event.js 的事件体 → 分页预览 → F12 Console → 改 S001 为 S002 → 确认实际值 → 点击原生查询。若不支持编辑后事件，以官方文档及实际控件为准。日志只记录模拟数据，上线前移除。
 
## 决策树
数据字典能满足 → 原生联动；仅显示控制或辅助校验 → 查事件 API 后最小 JS；原生图表联动 → 优先内建交互；FVS → 核实插件 API 与点击事件参数；旧 FRM → 仅维护备份。不得猜测 refresh 方法、调用未确认的私有 API 或通过 DOM 隐藏实现权限。
 
node --check 与 scripts/check-js.js 只做静态检查。浏览器 Console 无错、真实控件触发且结果正确才是运行验收。遇到 this 未定义/方法不存在时先检查事件上下文，再核对官方方法，不盲目替换函数名。完整课程 G03。
