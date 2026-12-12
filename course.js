// UTF-8; FineReport 11.5.17 lesson catalog; usable offline.
window.FINEREPORT_COURSE = [
  {
    "id": "A01",
    "group": "A · 入门与环境",
    "title": "认识 FineReport 与第一张报表",
    "time": 35,
    "goal": "理解 DBeaver、MySQL、FineReport 的分工，认识数据流，独立制作并预览第一张 CPT。",
    "concept": "MySQL Server 是实际存储数据和执行 SQL 的数据库服务；DBeaver Community 是数据库客户端，用于连接 MySQL、查看表结构、编写 SQL 和校验结果；FineReport 是独立连接 MySQL 的报表开发平台。开发流程：DBeaver 编写 SQL → MySQL 执行并返回结果 → 将验证过的 SQL 配置到 FineReport 数据集 → 设计器排版 → 浏览器预览和交付。DBeaver 并不转发数据，关闭它不影响正常连接 MySQL 的报表。CPT 适合普通报表和填报；FVS（FineVis 数据可视化）适合组件式看板；旧 FRM 自 11.5.1 起已取消新建入口，已有 FRM 仍可编辑和访问；服务器数据集是可复用的查询定义，不是 MySQL 新表。",
    "steps": [
      "准备 Windows、MySQL Server、DBeaver Community 与 FineReport 本地设计器，已安装的软件无需重复安装。A02 详细讲解连接和初始化练习库，本章先做不依赖数据库的静态报表。",
      "从帆软官方下载渠道获取 11.5.17 对应设计器（已经安装则不重装、不自动升级），打开「帮助 → 关于软件」核对版本 11.5.17 及 JAR 日期；课程默认此版本，记录本地工程路径。版本不符先说明差异，不按其他版本界面硬套。",
      "在设计器菜单栏点击 文件 → 新建普通报表。认识左下数据集区、中间单元格网格、右侧单元格属性、上方工具栏。",
      "在 A1 输入 门店经营日报，在 A2 输入 门店，B2 输入 销售额，A3 输入 示例门店，B3 输入 1000（数字，不是带元字的文本）。",
      "拖动 A1:B1 选区，使用工具栏合并单元格；标题居中、加粗，表头设置浅色背景；拖动列边界调整宽度。",
      "文件 → 保存，选择本地工程 reportlets 下新建 training 文件夹，保存 A01_first.cpt。通过工具栏 分页预览 在浏览器打开；若未自动打开，复制设计器提供的本地预览地址。",
      "修改 B3 为 1200，再保存和刷新预览；理解设计器中看到的是设计状态，浏览器是运行状态。",
      "在文件菜单确认「新建普通报表」；若有「新建可视化看板」，将在 D02 学习 FVS。没有「新建决策报表」是 11.5.17 的正常情况，不必重装。FVS 入口还取决于 FineVis 插件、工程及许可。"
    ],
    "expected": "预览显示标题、两列数据，销售额为 1200。关闭后仍能在设计器重新打开 CPT。",
    "exercise": "不看步骤，新建一张含日期、门店、销售额三列表的静态报表。",
    "answer": "A1:C1 合并写标题；A2:C2 写表头；A3:C3 输入 2026-10-01、S001、1000；保存、分页预览。",
    "quiz": [
      "CPT 文件主要保存什么？",
      [
        "MySQL 原始数据",
        "报表模板和配置",
        "浏览器账号密码"
      ],
      1,
      "CPT 保存模板结构、数据集定义及显示配置等，而不是数据库全部数据。"
    ],
    "trouble": "浏览器无法打开：先确认本地引擎启动、端口没有冲突，查看设计器预览日志。菜单名称因版本略有差异；提供截图给 Agent，而不是猜按钮。",
    "refs": [
      "https://help.fanruan.com/finereport/doc-view-72.html",
      "https://dbeaver.com/docs/dbeaver/Database-driver-MySQL/",
      "https://help.fanruan.com/finereport/doc-view-5608.html",
      "https://help.fanruan.com/finereport/doc-view-5530.html",
      "https://help.fanruan.com/finereport/doc-view-4733.html"
    ]
  },
  {
    "id": "A02",
    "group": "A · 入门与环境",
    "title": "DBeaver + MySQL：安装、连接与导入练习库",
    "time": 75,
    "goal": "从零完成本地 MySQL 服务检查、DBeaver 驱动与连接配置、SQL 文件导入、表和视图查看及对账。",
    "concept": "MySQL Server 保存数据并运行 SQL，DBeaver Community 仅是客户端，不能替代数据库服务。Host 是服务器地址，Port 是监听端口，Database 是库名，Username/Password 是 MySQL 凭据。先连接服务器，再创建独立的 biz_report_training，不使用原有 biz_report。Database Navigator 是对象树，SQL Editor 是 SQL 编辑器，Results 是结果区。表保存记录，视图保存查询定义；主键唯一标识行，外键关联其他表；日报视图一行是日期×门店。",
    "steps": [
      "在 Windows 按 Win+R，输入 services.msc，找到实际安装的 MySQL 服务，确认正在运行。已安装则不必重装；未安装时从 MySQL 官方下载 Community Server 并按安装向导创建本地实例，记录真实端口（常见3306）和个人本地管理员凭据。mysql --version 只检查客户端版本，不代表服务在运行。课程按 MySQL 8.x 常见语法编写，其他版本需验证。",
      "从 https://dbeaver.io/download/ 下载 DBeaver Community Windows 版，安装并启动。认识左侧 Database Navigator（数据库导航器）、中间 SQL Editor、下方 Results。导航器未显示时通过 Window → Show View 找到 Database Navigator。",
      "点击 Database → New Database Connection（或左上角插头加号），搜索并选择 MySQL → Next。Host 填 127.0.0.1，Port 填实际端口，Database 首次留空（练习库尚未建立），用户名与密码使用本地有建库权限的账号。点击 Test Connection；若首次提示下载 JDBC 驱动，点击 Download，成功后 Finish。不要向 Agent 发送密码。",
      "在左侧右键刚创建的本地连接 → SQL Editor → New SQL Script（也可用主菜单 SQL Editor → New SQL Editor）。确认编辑器绑定本地 MySQL。逐条执行 SELECT VERSION(), @@port, DATABASE(); 和 SHOW DATABASES LIKE 'biz_report_training';，光标位于语句内按 Ctrl+Enter。未选库时 DATABASE() 为 NULL 正常；若练习库已存在且来源不明，停止初始化。",
      "用 UTF-8 文本编辑器打开仓库 sql/01_init.sql，复制完整脚本到 DBeaver 空白 SQL 编辑器（或用 DBeaver 导入 SQL 脚本功能）。确认本地连接、清除局部选区，选择 SQL Editor → Execute SQL Script 或按 Alt+X。Ctrl+Enter 仅执行当前或选中语句，不可代替完整初始化。查看执行日志，若有错误先定位；MySQL DDL 可能隐式提交，不要假定回滚恢复全部结构。",
      "右键本地连接 → Refresh，展开 Databases（也可能显示 Schemas 或直接显示库名）→ biz_report_training → Tables / Views。应有 dim_store、fact_order、fact_daily_target、lab_feedback 四张表，以及 v_daily_store_sales、v_monthly_store_pnl、v_order_detail 三个视图。双击表，查看 Properties/Columns 与 Data；双击视图查看定义和数据。只显示一个库时检查连接的默认 Database 和 Show all databases（如可用）。",
      "新建 SQL 编辑器，选择 biz_report_training 为活动库，或先单独执行 USE biz_report_training;。然后逐条执行本章 SQL，检查下方结果网格；也可以打开 sql/02_verify.sql 后按 Alt+X 完整执行。核对3门店、16订单、9日报行、销售6000、目标6400、毛利2400、达成率0.9375。保存 SQL 和脱敏结果截图。",
      "初始化用有建库权限的本地账号。完成后请管理员单独创建只读报表账户，授予练习库必需 SELECT 权限，用于 FineReport JDBC 连接；填报另设限定写权限账号。记录三个软件版本、真实端口及库名，不记录密码。",
      "扩展数据包：完成基础库后可进入 database/README.md，在 DBeaver 的本地连接中按 Alt+X 执行 database/00_install_all.sql，建立独立的 biz_report_lab（12门店、24商品、21895订单、43790明细、全年数据），再执行 database/05_verify.sql。也可按编号分阶段执行。注意先检查是否已有同名非课程库。基础课程仍用 biz_report_training，不用大库替换基础答案。"
    ],
    "sql": "-- 在 DBeaver 逐条执行（Ctrl+Enter）\nSELECT VERSION() AS mysql_version, @@port AS mysql_port, DATABASE() AS current_database;\nSHOW DATABASES LIKE 'biz_report_training';\n-- 初始化后再执行以下语句\nUSE biz_report_training;\nSELECT DATABASE() AS current_database;\nSHOW FULL TABLES;\nDESCRIBE fact_order;\nSELECT * FROM dim_store ORDER BY store_id;\nSELECT COUNT(*) AS stores FROM dim_store;\nSELECT COUNT(*) AS orders, SUM(net_amount) AS sales FROM fact_order;\nSELECT COUNT(*) AS daily_rows, SUM(net_amount) AS sales, SUM(target_amount) AS target, SUM(net_amount)/NULLIF(SUM(target_amount),0) AS rate, SUM(gross_profit) AS profit FROM v_daily_store_sales;",
    "expected": "连接测试成功；导航器有4张表和3个视图；SELECT DATABASE() 返回 biz_report_training；3门店、16订单、9日报行、销售6000、目标6400、毛利2400、达成率0.9375。",
    "exercise": "在 DBeaver 独立新建脚本，查询当前库、O001订单及三家门店名称，说明 Ctrl+Enter 与 Alt+X 的区别。",
    "answer": "先执行 USE biz_report_training;，再执行 SELECT DATABASE();、SELECT * FROM fact_order WHERE order_id='O001';、SELECT store_id,store_name FROM dim_store ORDER BY store_id;。O001 属于 S001。Ctrl+Enter 执行当前/选中语句，Alt+X 执行全部脚本（有选区时执行选中脚本）。",
    "quiz": [
      "如何执行包含建表、插入、建视图等多条语句的初始化文件？",
      [
        "只在第一条语句上按 Ctrl+Enter",
        "核对连接并清除选区后按 Alt+X",
        "粘贴到 FineReport 单元格"
      ],
      1,
      "Alt+X 执行脚本，Ctrl+Enter 执行当前/选中语句。始终先核对本地练习连接。"
    ],
    "trouble": "Connection refused / Communications link failure：检查 MySQL 服务和端口；Access denied：检查凭据及授权；驱动下载失败：检查网络及 Database → Driver Manager 中的 MySQL 官方兼容驱动；Unknown database：首次连接 Database 留空；No database selected：执行 USE biz_report_training;；找不到视图：展开 Views 并刷新，执行 SHOW FULL TABLES；导入不完整：核对执行日志和 Alt+X/选区。不要为解决错误关闭 TLS、绕过认证或扩大生产权限。",
    "refs": [
      "https://dbeaver.io/download/",
      "https://dev.mysql.com/downloads/mysql/",
      "https://dbeaver.com/docs/dbeaver/Database-driver-MySQL/",
      "https://dbeaver.com/docs/dbeaver/Create-Connection/",
      "https://dbeaver.com/docs/dbeaver/SQL-Execution/",
      "https://dbeaver.com/docs/dbeaver/Database-Navigator/"
    ]
  },
  {
    "id": "A03",
    "group": "A · 入门与环境",
    "title": "SQL 零基础：筛选、排序、聚合与连接",
    "time": 70,
    "goal": "能在 DBeaver 自行写出取数 SQL，并核对业务口径。",
    "concept": "SELECT 选择列，FROM 指定来源，WHERE 过滤明细，GROUP BY 划分统计粒度，SUM/COUNT 聚合，HAVING 过滤分组，ORDER BY 排序。JOIN 根据键关联；先想清楚一对多，再连接，避免目标金额重复。",
    "steps": [
      "在 DBeaver 右键本地连接 → SQL Editor → New SQL Script，确认编辑器绑定本地 MySQL。先执行 USE biz_report_training;，再将光标置于第一条 SELECT 内按 Ctrl+Enter，观察下方 Results。星号适合探索，生产报表明确列名；LIMIT 用于少量样本。",
      "执行第二条，理解日期区间用 >= 起始日 和 < 结束日下一天；即便以后字段改为 DATETIME，也不会遗漏结束日夜间订单。",
      "执行第三条，按 store_id 汇总，ORDER BY sales DESC 从高到低；对照 S001=3000、S002=2000、S003=1000。",
      "执行第四条，LEFT JOIN 把名称加到订单；核对连接前后订单行数，应均为16。连接键是 store_id，不是名称。",
      "执行最后一条查询，先汇总销售与目标，再计算达成率。NULLIF 防止除零；比率保持 0~1 的小数，用 FineReport 的百分比格式显示。",
      "尝试把日期改成 2026-10-02，检查结果总额为 2300。注意不能直接平均各门店达成率，也不能用订单明细直接连接每日目标后 SUM 目标。",
      "按 Ctrl+S 保存 SQL 文件（如 A03_practice.sql）。在结果网格核对列名、行数与金额；需要导出时可用结果网格 Export Data，选择 CSV 等可用格式并核对编码、小数精度。"
    ],
    "sql": "SELECT * FROM fact_order LIMIT 5;\nSELECT order_id,store_id,net_amount FROM fact_order WHERE order_date >= '2026-10-01' AND order_date < '2026-10-04' ORDER BY net_amount DESC;\nSELECT store_id,SUM(net_amount) AS sales FROM fact_order GROUP BY store_id ORDER BY sales DESC;\nSELECT o.order_id,s.store_name,o.net_amount FROM fact_order o LEFT JOIN dim_store s ON o.store_id=s.store_id;\nSELECT SUM(net_amount) AS sales,SUM(target_amount) AS target,SUM(net_amount)/NULLIF(SUM(target_amount),0) AS achieve_rate FROM v_daily_store_sales;",
    "expected": "总销售 6000 / 总目标 6400 = 93.75%；连接后 16 行。",
    "exercise": "写出 10月2日各门店业绩降序 SQL，并解释为何 GROUP BY store_id。",
    "answer": "SELECT store_id,SUM(net_amount) sales FROM fact_order WHERE order_date='2026-10-02' GROUP BY store_id ORDER BY sales DESC; 结果 S002=900、S001=800、S003=600。GROUP BY 确保每店一行。",
    "quiz": [
      "整体达成率应该如何求？",
      [
        "各店比率直接平均",
        "SUM(销售)/SUM(目标)",
        "SUM(各店比率)"
      ],
      1,
      "比率是非可加指标，必须按汇总后的分子分母计算。"
    ],
    "trouble": "ONLY_FULL_GROUP_BY 报错：SELECT 中非聚合字段应在 GROUP BY 中；出现重复行：检查连接键和右表唯一性。",
    "refs": [
      "https://dbeaver.com/docs/dbeaver/SQL-Editor/",
      "https://dbeaver.com/docs/dbeaver/SQL-Execution/"
    ]
  },
  {
    "id": "B01",
    "group": "B · 数据与普通报表",
    "title": "数据连接与服务器数据集",
    "time": 55,
    "goal": "使用本地设计器创建 JDBC 连接、服务器数据集与模板数据集。",
    "concept": "连接回答去哪取数据；数据集回答取哪些字段和记录。服务器数据集在当前工程内可复用；模板数据集属于当前模板。两者都不是 MySQL 视图。 DBeaver 和 FineReport 分别通过 JDBC 直接连接同一 MySQL；DBeaver 保存的连接不会自动出现在 FineReport 中，也无需导出 Excel 才能做报表。",
    "steps": [
      "在 DBeaver 选择练习库 SQL 编辑器，按 Ctrl+Enter 执行 SELECT @@port, DATABASE(); 确认实例及库，再执行本章 SQL，核对9行。记录真实主机、端口、库名及字段；两个客户端的连接和驱动配置相互独立。",
      "在 11.5.17 设计器顶部菜单「服务器 → 定义数据连接」，点击新增，选择 JDBC/MySQL 类型（按对话框所显示的选项），连接名称填 training_mysql。",
      "URL 填 jdbc:mysql://127.0.0.1:3306/biz_report_training（3306 替换为真实端口）；驱动使用版本自带且兼容的 MySQL 驱动，现代驱动类常见 com.mysql.cj.jdbc.Driver。输入本地报表只读账号密码，点击测试连接，成功后保存。",
      "进入 服务器 → 服务器数据集，新增 数据库查询，命名 ds_daily，数据连接选择 training_mysql，粘贴下方 SQL。点击预览，确认九行及字段。保存。",
      "新建普通报表，在数据集面板切换到 服务器数据集 标签，找到 ds_daily 并展开字段。若没有出现，刷新或确认当前工作目录是否为刚才定义数据集的工程。",
      "再在 模板数据集 标签下点击 + → 数据库查询，命名 ds_local，选择同一连接，使用同一 SQL 预览；观察切换另一个 CPT 时 ds_local 不存在，但 ds_daily 可复用。",
      "保存 B01_data.cpt。把 store_name、net_amount 分别拖到 A2、B2，并在 A1/B1 写表头；先做基础预览，下一章统一配置扩展和列表。",
      "把 FineReport 数据集预览与 DBeaver 的同一 SQL 结果逐列比对（日期、门店、销售、达成率）。确认9行后可关闭 DBeaver，只要 MySQL 正常运行且 FineReport 独立连接可用，报表仍可查询。"
    ],
    "sql": "SELECT d,city,store_id,store_name,net_amount,target_amount,achieve_rate,order_cnt,gross_profit FROM v_daily_store_sales ORDER BY d,store_id;",
    "expected": "连接测试成功；服务器数据集 9 行；换模板仍能找到 ds_daily。",
    "exercise": "新增服务器数据集 ds_stores，只取门店编码与名称，预览 3 行。",
    "answer": "SELECT store_id,store_name FROM dim_store ORDER BY store_id; 连接、预览、保存，与 ds_daily 同属当前工程。",
    "quiz": [
      "跨多个模板复用查询，应优先建什么？",
      [
        "服务器数据集",
        "普通文本单元格",
        "数据库密码文件"
      ],
      0,
      "服务器数据集可跨模板复用；数据库视图是另一层的数据复用方式。"
    ],
    "trouble": "No suitable driver：核对 JDBC 驱动和设计器 JAR；Unknown database：核对库名；找不到服务器数据集：检查本地/远程工作目录。WebReport 的 HTTP 端口不是 MySQL 端口。 DBeaver 可查而 FineReport 不可查：核对两者 host、port、database、用户授权、驱动和 FineReport 本地/远程运行位置。",
    "refs": [
      "https://help.fanruan.com/finereport/doc-view-234.html",
      "https://help.fanruan.com/finereport/doc-view-235.html",
      "https://help.fanruan.com/finereport/doc-view-106.html"
    ]
  },
  {
    "id": "B02",
    "group": "B · 数据与普通报表",
    "title": "明细表、扩展方向、父子格",
    "time": 65,
    "goal": "制作一张正确展开、每行对应一条数据的门店日报。",
    "concept": "单元格扩展使一个设计单元格生成多行/列。列表保留明细记录，分组按值归并。父格决定子格扩展时的上下文。明细首列选日期或唯一订单号时，重复日期也必须保留。",
    "steps": [
      "文件 → 新建普通报表，使用 B01 的 ds_daily。A1:H1 合并写 门店经营日报。A2:H2 依次写 日期、城市、门店编码、门店、销售额、目标额、达成率、订单数。",
      "把 ds_daily 的 d、city、store_id、store_name、net_amount、target_amount、achieve_rate、order_cnt 分别拖入 A3:H3。选 A3，在右侧 单元格属性 → 扩展 设置纵向扩展；数据列设置为列表（而非分组）。",
      "依次检查 B3:H3 数据列均为列表，左父格为同一行的上一格或按当前版本自动父格链设置，确保它们共享 A3 的明细上下文；不要让多个独立纵向扩展列彼此产生笛卡尔积。",
      "分页预览，重点核对同一天是否出现三家店、每个日期是否共三行，合计 9 行。若父格链在当前版本产生异常，改用唯一明细键（CONCAT(d,store_id) 作为额外字段并绑定首列）再绑定其余字段。",
      "选 A3，检查日期格式 yyyy-MM-dd；调整 E/F 列宽。保存 B02_daily.cpt。",
      "对照 DBeaver 按日期和门店排序的结果，抽查 10月1日 S001=1000、10月3日 S003=0（不是缺行）。"
    ],
    "sql": "SELECT d,store_id,store_name,net_amount FROM v_daily_store_sales ORDER BY d,store_id;",
    "expected": "9 条数据，每条与 SQL 记录一致，不重复、不丢失。",
    "exercise": "把明细改为订单表：订单号、日期、门店、销售、成本；要求 16 行。",
    "answer": "新增 SELECT order_id,order_date,store_id,net_amount,cost_amount FROM fact_order ORDER BY order_id; 用 order_id 作纵向列表首列，其余字段同一父格上下文，预览 16 行。",
    "quiz": [
      "为什么同一日期的三条明细不能按日期分组显示？",
      [
        "会可能合并重复值",
        "日期不允许扩展",
        "日期不能排序"
      ],
      0,
      "分组与列表语义不同；明细需保留每条记录。"
    ],
    "trouble": "重复或错位：检查数据列类型、父格箭头与每列数据集；先用唯一键验证，不靠合并单元格掩盖错误。",
    "refs": [
      "https://help.fanruan.com/finereport/doc-view-141.html",
      "https://help.fanruan.com/finereport/doc-view-72.html"
    ]
  },
  {
    "id": "B03",
    "group": "B · 数据与普通报表",
    "title": "分组、合计、交叉表与指标口径",
    "time": 75,
    "goal": "完成门店月度汇总和横向日期交叉表，避免比例错误。",
    "concept": "日报按天，月报按店；先确定统计粒度。交叉表一边纵向分组、一边横向分组，交点聚合对应两个维度的记录。总达成率必须用总销售/总目标。",
    "steps": [
      "新增服务器数据集 ds_month：使用下方第一条 SQL，预览三行。新建普通报表 A2:E2 写 门店、销售、目标、达成率、毛利；A3:E3 拖字段，A3 列表纵向扩展。",
      "在模板数据集中另建 ds_total，使用第二条 SQL（只返回一行）。A4 写 总计；B4:E4 拖入 ds_total 指标，均设不扩展，父格设无，避免被逐行复制；预览验证位置。",
      "可在简单报表中试用 SUM(B3) 等扩展格汇总，但须先确认引用范围；本课程的总计优先由 SQL 算，保证非可加指标准确。",
      "新建交叉报表 CPT，引用 ds_daily。A2 写 门店/日期，A3 拖 store_name，设纵向扩展、分组；B2 拖 d，设横向扩展、分组。",
      "B3 拖 net_amount，在单元格扩展/数据列属性中设置左父格 A3、上父格 B2，并设对应分组汇总方式为求和；预览 3×3 矩阵。若不熟悉交叉父格，先用第三条 SQL 做固定三列对照版本。",
      "检查 S001 行 1000、800、1200，S002 行 600、900、500，S003 行 400、600、0。保存 B03_month.cpt 与 B03_cross.cpt。"
    ],
    "sql": "SELECT store_id,store_name,SUM(net_amount) sales,SUM(target_amount) target,SUM(net_amount)/NULLIF(SUM(target_amount),0) rate,SUM(gross_profit) profit FROM v_daily_store_sales GROUP BY store_id,store_name ORDER BY store_id;\nSELECT SUM(net_amount) sales,SUM(target_amount) target,SUM(net_amount)/NULLIF(SUM(target_amount),0) rate,SUM(gross_profit) profit FROM v_daily_store_sales;\nSELECT store_name,SUM(CASE WHEN d='2026-10-01' THEN net_amount ELSE 0 END) d1,SUM(CASE WHEN d='2026-10-02' THEN net_amount ELSE 0 END) d2,SUM(CASE WHEN d='2026-10-03' THEN net_amount ELSE 0 END) d3 FROM v_daily_store_sales GROUP BY store_id,store_name ORDER BY store_id;",
    "expected": "总计销售 6000，目标 6400，达成 93.75%，毛利 2400；交叉表九个值无错位。",
    "exercise": "增加各店订单数合计；解释 S003 的月达成率为何为100%。",
    "answer": "在 ds_month 增加 SUM(order_cnt) orders；S003 销售 1000，目标 1000（第三日为0），故 100%。第三日日达成率为空，不能显示 0% 来误导。",
    "quiz": [
      "分组汇总中哪个字段不能直接求和？",
      [
        "销售额",
        "订单数",
        "达成率"
      ],
      2,
      "比率不可直接加总。"
    ],
    "trouble": "交叉表为空或重复：核对上、左父格、同数据集、分组方式；先用固定列 SQL 核验。",
    "refs": [
      "https://help.fanruan.com/finereport/doc-view-141.html"
    ]
  },
  {
    "id": "B04",
    "group": "B · 数据与普通报表",
    "title": "格式、公式、条件属性与打印导出",
    "time": 55,
    "goal": "掌握数字格式、条件高亮、表头重复与导出验证。",
    "concept": "格式改变展示，不改变底层数字。0.9375 用 0.00% 显示 93.75%；若 SQL 已乘100，则不能再用百分比格式。条件属性是按条件改变显示，不应用作权限控制。",
    "steps": [
      "打开 B02_daily.cpt。选 E3:F3，在右侧 单元格属性 → 样式/格式（或右键 单元格属性）中选择数字或自定义格式，输入 #,##0.00。预览 1000 显示 1,000.00。",
      "G3 选百分比格式 0.00%，保持数据集小数；空值保持空白或通过形态/公式显示 —，不把空当0。H3 使用整数格式 #,##0。",
      "在空白单元格测试公式：以公式方式输入 =1+2，预览结果 3；再测试 =IF(1>0,\"正常\",\"异常\")。理解公式与普通文本的区别。",
      "选 G3，右侧 条件属性 → 新增，使用当前单元格值或公式条件，并确保非空且小于1才设字体红色/浅红背景；大于等于1可用绿色。不同版本的当前值表达式通过公式编辑器选择。",
      "通过 模板 → 页面设置，选 A4 横向并调整页边距；在重复标题/页眉相关设置中指定表头行（按版本界面）。分页预览后确认没有横向截断。",
      "从预览工具栏导出 Excel 和 PDF，打开核对数值、列宽、表头与分页。保存 B04_format.cpt。若需排序，先在 SQL ORDER BY 完成，避免格式化文本后按字典序排序。"
    ],
    "expected": "1,000.00、93.75% 等数值正常显示；未达标红色，目标0不误判；导出与预览数据一致。",
    "exercise": "用 G3 条件属性增加 80% 以下的醒目色，设置优先级并检查 10月3日 S002=62.50%。",
    "answer": "先设非空且 <0.8 的强告警，再设 0.8≤值<1 的普通告警，两个条件不重叠；S002 第三日 500/800=62.50%。",
    "quiz": [
      "SQL 返回 0.9375，使用哪个格式得到93.75%？",
      [
        "#,##0.00",
        "0.00%",
        "0.00 元"
      ],
      1,
      "百分比格式自动按比例显示，无需 SQL 乘100。"
    ],
    "trouble": "百分比大100倍：SQL 与格式重复换算；条件不生效：检查数据类型和条件范围；PDF断列：检查纸张方向、边距和列宽。",
    "refs": [
      "https://help.fanruan.com/finereport/doc-view-218.html"
    ]
  },
  {
    "id": "C01",
    "group": "C · 参数与交互",
    "title": "日期参数、查询按钮与单选下拉框",
    "time": 70,
    "goal": "用浏览器参数查询指定日期和门店，理解参数替换过程。",
    "concept": "数据集参数在 SQL 中使用 ${参数名}，FineReport 先替换后送数据库。DBeaver 的变量/参数机制与 FineReport 不同；在 DBeaver 验证前必须将占位符手动替换为实际值。控件名称必须与参数一致；数据字典区分显示值与实际值。课程仅在隔离只读环境演示替换语法，生产必须采用安全校验和授权。",
    "steps": [
      "复制 B04_format.cpt 为 C01_filter.cpt。在模板数据集区新建 ds_filter，连接 training_mysql，粘贴下方 SQL；参数区识别 start_date、end_date、store。",
      "给参数默认值 2026-10-01、2026-10-03、S001；测试数据集预览应三行。重新将 A3:H3 绑定 ds_filter 对应字段（日期、城市、编码、名称、销售、目标、达成、订单）。",
      "进入报表上方参数面板编辑区域，使用参数面板的控件添加/生成方式；拖入两个日期控件和一个下拉框，名称分别设为 start_date、end_date、store，日期格式 yyyy-MM-dd，默认值和 SQL 一致。",
      "选中 store 下拉框，在右侧属性 → 数据字典 → 编辑，选择数据查询/数据集，选择 ds_stores，实际值 store_id、显示值 store_name，默认实际值 S001；拖入查询按钮，布局成两日期一门店一按钮。",
      "分页预览，选 10月2日 到 10月3日、S002，点击查询；应只出现两条（900、500）。再改 S003 检查最后一天保留0销售。",
      "测试开始日期大于结束日期时应无结果，并在生产加入日期必填、范围和起止校验；对非法门店代码拒绝请求，开启平台 SQL 防注入并使用最小权限。"
    ],
    "sql": "SELECT d,city,store_id,store_name,net_amount,target_amount,achieve_rate,order_cnt FROM v_daily_store_sales\nWHERE d >= '${start_date}' AND d < DATE_ADD('${end_date}', INTERVAL 1 DAY)\nAND store_id = '${store}'\nORDER BY d,store_id;",
    "expected": "S002 10月2~3日两行，销售总额1400；参数名不匹配时不得靠硬编码掩盖。",
    "exercise": "改为 S001 的 10月1~2日，预测并核验合计。",
    "answer": "应有2行：1000、800，合计1800。DBeaver 验证时把占位符替换为实际日期和 S001。",
    "quiz": [
      "下拉框显示门店名但 SQL 按编码筛选，实际值应设什么？",
      [
        "store_name",
        "store_id",
        "net_amount"
      ],
      1,
      "显示名称便于用户理解，实际值编码用于精确查询。"
    ],
    "trouble": "SQL 语法错误：确认引号及参数格式；没有查询按钮：进入参数面板编辑而非报表主体；无结果先查看数据集默认值预览。",
    "refs": [
      "https://help.fanruan.com/finereport/doc-view-158.html",
      "https://help.fanruan.com/finereport/edition-view-61159-0.html",
      "https://help.fanruan.com/finereport/doc-view-2219.html"
    ]
  },
  {
    "id": "C02",
    "group": "C · 参数与交互",
    "title": "复选框、多选查询与城市门店联动",
    "time": 80,
    "goal": "独立设置多选门店、空选择语义及城市→门店级联。",
    "concept": "普通复选框是布尔开关；下拉复选框用于多项选择。这里使用字符串返回值、英文逗号分隔和 MySQL FIND_IN_SET，避免演示直接拼 IN 列表；仍是文本替换，不是防注入机制。空选明确为不查询，不能自动等同全部。",
    "steps": [
      "复制 C01 为 C02_multi.cpt。新建数据集 ds_cities：SELECT DISTINCT city FROM dim_store ORDER BY city;；新建 ds_city_stores（下方第一条 SQL），测试 city 默认 郑州，返回 S001/S002。",
      "在参数面板拖一个下拉框，名称 city，字典 ds_cities，实际/显示均 city，默认 郑州。删除原 store 单选控件，新增 下拉复选框，名称 stores。字典 ds_city_stores，实际 store_id、显示 store_name。",
      "在下拉复选框属性中选择返回值类型 字符串，分隔符填半角逗号 ,；开始符、结束符都留空（不要加引号）；默认 S001。选中 S001/S002 时，参数应返回 S001,S002。",
      "创建/改用 ds_multi（第二条 SQL），参数 city、stores、start_date、end_date 默认设 郑州、S001,S002、2026-10-01、2026-10-03。先预览6行，再重新绑定 A3:H3 到 ds_multi 对应字段。",
      "参数字典引用 city 后通常随前置控件改变而刷新；若当前版本未刷新，核对控件联动配置及数据集参数默认/传值。切换洛阳时清空原 stores 选择、重新选择 S003；查询应仅3行。",
      "验证空选择、单选、多选与切换城市：空选0行；郑州两店6行、销售5000；洛阳S003三行销售1000。即使旧门店值未清空，主 SQL city 条件也阻止不一致组合。生产另加服务端授权、值白名单、输入长度限制和 SQL 防注入。",
      "在 DBeaver 核验多选时，先将 FineReport 参数替换为真实值（如 city='郑州'、FIND_IN_SET(store_id,'S001,S002')>0 和起止日期），再执行 SQL，与数据集和浏览器结果比较。"
    ],
    "sql": "-- ds_city_stores\nSELECT store_id,store_name FROM dim_store WHERE city='${city}' ORDER BY store_id;\n-- ds_multi（分别创建两个数据集，不要一次粘贴两条）\nSELECT d,city,store_id,store_name,net_amount,target_amount,achieve_rate,order_cnt FROM v_daily_store_sales\nWHERE d >= '${start_date}' AND d < DATE_ADD('${end_date}', INTERVAL 1 DAY)\nAND city='${city}' AND FIND_IN_SET(store_id,'${stores}') > 0\nORDER BY d,store_id;",
    "expected": "郑州双选6行5000；洛阳单选3行1000；清空0行；下拉选项随城市更新。",
    "exercise": "增加只看未达标的普通复选框，先说明默认关闭、开启时只保留目标>0且销售<目标的行；设计安全的布尔参数取值。",
    "answer": "布尔控件可按版本配置实际值 0/1（先预览验证返回值）；SQL 逻辑 AND ('${only_low}'='0' OR ('${only_low}'='1' AND target_amount>0 AND net_amount<target_amount))。仅本地只读演示，生产要校验参数；若控件返回 true/false 则对应修改。",
    "quiz": [
      "多选 S001,S002 使用本章分隔符时，应如何筛选？",
      [
        "store_id='S001,S002'",
        "FIND_IN_SET(store_id,'S001,S002')>0",
        "store_id IS NULL"
      ],
      1,
      "FIND_IN_SET 判断编码是否在逗号分隔列表中；不能把整串当成一个编码。"
    ],
    "trouble": "只返回第一项：检查字符串返回方式与分隔符；城市变更不刷新：检查字典数据集是否引用 city；空选异常：检查参数实际值。",
    "refs": [
      "https://help.fanruan.com/finereport/doc-view-256.html",
      "https://help.fanruan.com/finereport/doc-view-158.html",
      "https://help.fanruan.com/finereport/doc-view-2219.html"
    ]
  },
  {
    "id": "C03",
    "group": "C · 参数与交互",
    "title": "超级链接、明细钻取与联动",
    "time": 55,
    "goal": "点击月报门店进入对应订单明细，参数正确传递。",
    "concept": "钻取不是重新计算所有明细，而是从汇总维度向细粒度传递筛选条件。用于传递的最好是编码而非可能重复的名称。页面参数不是身份授权。",
    "steps": [
      "新建 C03_orders.cpt，模板数据集 ds_orders_detail 使用下方第一条 SQL，参数 store 默认为 S001；将订单号、日期、编码、销售、成本拖入 A3:E3，纵向列表，分页预览应6行。",
      "在目标报表参数面板加入 store（可用下拉框和查询按钮），默认 S001，并保存到 training/C03_orders.cpt。",
      "复制 B03_month.cpt 为 C03_summary.cpt；确保 ds_month 包含 store_id 与 store_name。将 store_id 放 A3，名称 B3，销售 C3，目标 D3，达成 E3，毛利 F3，保持列表对应。",
      "选择 B3 → 右侧 超级链接 → 新增 → 网络报表，目标选择 training/C03_orders.cpt。添加参数 store，值使用公式 =A3（引用当前扩展行编码），打开方式新窗口或当前标签。",
      "分页预览，点击第一家门店，核对目标6条订单合计3000；点击 S003 对应4条订单合计1000。确认不是所有行都跳到同一家。",
      "验证异常和权限：不存在的门店编码返回空；生产端目标模板必须独立校验用户是否可访问门店，不能仅隐藏链接。保存两张模板并记录路径。",
      "DBeaver 中只运行核验查询，或将目标 SQL 的 FineReport 参数替换为实际门店编码（如 S001）后再运行。不要将两段 SQL 一起粘贴到 FineReport 同一个数据集。"
    ],
    "sql": "SELECT order_id,order_date,store_id,net_amount,cost_amount FROM fact_order WHERE store_id='${store}' AND order_date >= '2026-10-01' AND order_date < '2026-10-04' ORDER BY order_date,order_id;\n-- DBeaver 核验\nSELECT store_id,COUNT(*) orders,SUM(net_amount) sales FROM fact_order GROUP BY store_id;",
    "expected": "S001 6单/3000，S002 6单/2000，S003 4单/1000。",
    "exercise": "将固定日期范围改为传递 start_date/end_date，说明源报表与目标报表各需做什么。",
    "answer": "源和目标均定义同名日期参数，源链接参数中追加日期值，目标 SQL 使用日期上下界，测试两个不同区间。",
    "quiz": [
      "钻取参数优先传什么？",
      [
        "门店编码",
        "表头颜色",
        "浏览器密码"
      ],
      0,
      "稳定唯一的编码便于目标 SQL 精确过滤。"
    ],
    "trouble": "点击跳错店：参数值应为公式引用当前行，而非固定字符串；目标打不开：核对模板路径、预览模式及权限。",
    "refs": [
      "https://help.fanruan.com/finereport/edition-view-44473-44.html"
    ]
  },
  {
    "id": "D01",
    "group": "D · 可视化与驾驶舱",
    "title": "柱状图、折线图、饼图与数据绑定",
    "time": 60,
    "goal": "制作与业务指标匹配的图表，核对数据源和汇总方式。",
    "concept": "柱状图比较离散门店，折线图展示连续日期趋势，饼图展示非负组成。图表数据可以直接绑定数据集，分类对应维度，系列值对应指标；先在 SQL 按所需粒度聚合。",
    "steps": [
      "新建 ds_store_chart 使用第一条 SQL，三行；ds_trend 使用第二条，三行。打开一个普通报表，新建图表区域（选中单元格插入图表或插入悬浮图表，视版本）。",
      "选柱状图 → 图表属性/数据，数据来源选择数据集 ds_store_chart，分类字段 store_name，系列值 sales，系列名称 销售额；标题 门店业绩对比，纵轴单位 元。",
      "插入第二个图表选择折线图，分类 d、值 sales，按日期升序。设置标记和工具提示；不要把日期按销售额排序。",
      "第三个图表可选饼图，分类 store_name、值 sales，显示百分比，注意各扇区是 50%、33.33%、16.67%。负值或大量类别不使用饼图。",
      "预览并核对柱状值3000/2000/1000，趋势2000/2300/1700，保持图表颜色与标题一致。保存 D01_charts.cpt。",
      "尝试在柱状图上添加目标系列（ds_store_chart 增加 SUM(target_amount) target），对比两组柱而不是把销售和目标相加。"
    ],
    "sql": "SELECT store_id,store_name,SUM(net_amount) sales,SUM(target_amount) target FROM v_daily_store_sales GROUP BY store_id,store_name ORDER BY sales DESC;\nSELECT d,SUM(net_amount) sales FROM v_daily_store_sales GROUP BY d ORDER BY d;",
    "expected": "三个门店值和三个日期值均与 SQL 一致；合计6000。",
    "exercise": "制作按门店毛利对比柱状图并与销售额图核对。",
    "answer": "SELECT store_name,SUM(gross_profit) profit FROM v_daily_store_sales GROUP BY store_id,store_name ORDER BY profit DESC; 结果1200、800、400。",
    "quiz": [
      "展示三天销售变化优先用哪种图？",
      [
        "折线图",
        "饼图",
        "单一文本"
      ],
      0,
      "折线图便于看连续时间趋势。"
    ],
    "trouble": "图表无数据：检查分类、系列字段与数据集预览；金额被重复汇总：检查源数据粒度与图表聚合配置。",
    "refs": [
      "https://help.fanruan.com/finereport/"
    ]
  },
  {
    "id": "D02",
    "group": "D · 可视化与驾驶舱",
    "title": "FVS 可视化看板、KPI 与组件联动（11.5.17）",
    "time": 90,
    "goal": "在具备 FineVis 插件与许可的 11.5.17 中创建 FVS 经营驾驶舱，绑定指标、图表、表格并配置点击联动；无许可时完成 CPT 替代方案。",
    "concept": "11.5.17 已不提供新建 FRM 的入口；旧决策报表仅继续编辑或访问。新建组件式看板使用 FineVis 数据可视化（FVS）。FineReport 11.5.17 发布说明涉及 FVS V4.16.0，但设计器版本不等于插件版本，应在插件管理中实际核对。画布、数据源、组件列表、图层、配置栏和保存/预览是 FVS 的主要工作区；组件点击事件可向指定对象传参。",
    "steps": [
      "在 11.5.17 设计器检查 FineVis 数据可视化插件是否安装、启用，并确认工程许可允许使用 FVS（插件版本另行记录）。官方 11.5.17 更新日志涉及 FVS V4.16.0，不自动假定已安装该版本。若入口缺失，先核对插件兼容性与注册授权，不尝试新建 FRM、不绕过许可。",
      "有条件时点击「文件 → 新建可视化看板」，选择创建空白可视化看板，名称 D02_dashboard，尺寸 1920×1080（也可用1280×720），选默认主题并创建模板。认识数据源、组件列表、画布、组件图层、右侧配置栏、保存预览区。标题置于顶部，KPI 在上，图表居中，明细在底部。",
      "在数据源中新增模板数据集 ds_kpi（第一条 SQL），再使用 D01 的 ds_store_chart、ds_trend（若为模板数据集则在本看板重新定义；服务器数据集可复用）。创建 ds_detail（第二条 SQL，参数 store 默认 S001）。分别预览 SQL：KPI 一行、排名三行、趋势三行、明细三行。",
      "从组件列表添加表格组件作为 KPI 区；选中它点击右侧「编辑组件」或右上角编辑按钮，按普通报表单元格方式绑定 sales、target、rate，设置 #,##0.00 和 0.00%，将数据格设为不扩展（数据集仅一行）。点击「返回可视化看板」。可选用基础指标卡图表代替，但若其类型受扩展图表许可限制，继续用表格。",
      "在组件列表选择基础柱形图和折线图，选中后在右侧内容/数据设置绑定 ds_store_chart、ds_trend：门店名称或日期作为分类，sales 作为值；设置标题、单位与排序。另加表格组件 detail_block，编辑表格：A1 写 日期、B1 写 销售，A2/B2 绑定 ds_detail 的 d/net_amount，按 B02 列表扩展。回到画布并在图层中确认组件名。",
      "为演示精确联动，新增源柱形图 store_selector：新建数据集 ds_selector（第三条 SQL），分类取 store_id（S001、S002、S003），值 sales。选中柱形图，在右侧交互配置添加点击事件，执行动作选择「组件联动」，范围选指定对象、联动对象选 detail_block，参数名 store，参数值在事件的可选字段/公式编辑器中选当前点击的分类值（门店编码，不能用固定字符串或销售金额）。若不同插件版本字段名称有差异，按官方 FVS 点击联动示例和实际截图选择。",
      "保存看板 D02_dashboard.fvs，点击右上角预览。点击 S002 后 detail_block 应显示 600/900/500；再点击 S003 应显示 400/600/0。顶部 KPI 和其他总览图仍固定为全店 6000/6400/93.75%；本次仅指定对象联动，不称为全局筛选。调整画布自适应并测试浏览器缩放。",
      "无 FineVis 插件或许可时执行替代方案：新建普通报表 D02_dashboard.cpt，将 KPI、排名与趋势图排在同一 CPT；另做门店明细 CPT，按 C01 设置 store 下拉框和查询按钮，或按 C03 以网络报表超级链接钻取。记录为 CPT 替代交付，不把它称为 FVS 或假定已完成 FVS 联动。"
    ],
    "sql": "-- ds_kpi\nSELECT SUM(net_amount) sales,SUM(target_amount) target,SUM(net_amount)/NULLIF(SUM(target_amount),0) rate FROM v_daily_store_sales;\n-- ds_detail（FineReport 参数，DBeaver 验证时替换为 S001 等具体值）\nSELECT d,store_id,net_amount FROM v_daily_store_sales WHERE store_id='${store}' ORDER BY d;\n-- ds_selector\nSELECT store_id,SUM(net_amount) sales FROM v_daily_store_sales GROUP BY store_id ORDER BY store_id;",
    "expected": "有 FineVis 条件：FVS 看板 KPI=6000/6400/93.75%，S002 明细600/900/500，S003明细400/600/0；固定总览不变。无条件：CPT KPI、图表与参数查询/钻取正确，明确未验证 FVS。",
    "exercise": "为所有指标、趋势、排名与明细增加统一的日期查询；若有 FVS 使用查询面板和参数绑定，否则使用 CPT 参数面板。验证 10月2日全局销售2300、目标2300。",
    "answer": "在每个需要受日期影响的数据集中增加 start_date、end_date 与日期过滤条件；FVS 通过查询面板控件绑定同名参数并触发查询，CPT 通过参数面板实现。预览核对 10月2日销售2300、目标2300。指定门店点击仅更新明细，测试时不要误把固定总览当全局联动。",
    "quiz": [
      "FineReport 11.5.17 中从零制作组件式经营驾驶舱，应优先选择什么？",
      [
        "文件 → 新建决策报表 FRM",
        "安装并授权兼容 FineVis 后新建可视化看板 FVS",
        "将所有数据库表合并"
      ],
      1,
      "11.5.1 起取消 FRM 新建入口；11.5.17 的新看板路线是 FVS，已有 FRM 仍可编辑和访问。"
    ],
    "trouble": "没有新建决策报表：正常版本变化；没有新建可视化看板：检查 FineVis 安装、版本兼容和许可；点击联动不生效：核对触发事件、指定目标、store 参数和当前点击分类字段；表格错位：核对数据列扩展；若 FVS 插件实际版本不同，以对应官方说明和截图为准。",
    "refs": [
      "https://help.fanruan.com/finereport/doc-view-5608.html",
      "https://help.fanruan.com/finereport/doc-view-5530.html",
      "https://help.fanruan.com/finereport/doc-view-4733.html",
      "https://help.fanruan.com/finereport/doc-view-4337.html",
      "https://help.fanruan.com/finereport/doc-view-4339.html",
      "https://help.fanruan.com/finereport/edition-view-60905-18.html",
      "https://help.fanruan.com/finereport/doc-view-658.html"
    ]
  },
  {
    "id": "E01",
    "group": "E · 企业交付",
    "title": "填报、控件校验与安全写入",
    "time": 75,
    "goal": "在专用测试表中完成新增、修改和回查，不污染销售数据。",
    "concept": "查询只读，填报会写数据库。主键用于识别记录；字段绑定、提交类型、校验和权限必须明确。本章仅写 lab_feedback，绝不写订单事实表。",
    "steps": [
      "确认 sql/01_init.sql 已建 lab_feedback。请管理员给独立本地账号仅 SELECT/INSERT/UPDATE lab_feedback 所需权限，定义 training_write 连接；不要为只读账号开启全库写权限。",
      "新建 E01_feedback.cpt，建 ds_feedback，使用下方 SQL 查询。A2:D2 写 编号、门店编码、评分、备注，A3:D3 拖字段，A3 列表纵向扩展。",
      "选 A3 在右侧 控件设置 加文本控件；B3 下拉框，字典 ds_stores（编码为实际值）；C3 数字控件限制1~5；D3 文本控件限长200。",
      "模板 → 报表填报属性 → 提交 → 新增内置SQL，选择 training_write、表 lab_feedback，绑定 feedback_id=A3、store_id=B3、score=C3、note=D3，标记 feedback_id 为主键，使用按主键新增/更新的模式（名称依版本）；禁止删除。",
      "数据校验设置中添加必填、评分区间、编号格式及备注长度条件；数据库也有外键、CHECK 和长度约束。填报预览，确认工具栏有提交/插入记录；若缺失，检查模板 Web 属性中的填报工具栏。",
      "先修改 F001 评分为4、备注为 已回访，再插入 F002/S002/5/测试。点击提交后在 DBeaver 执行查询核验；测试评分6应拒绝。记录测试数据和恢复方法（管理员在本地将 F001 恢复，删除本次 F002；不要在生产执行）。"
    ],
    "sql": "SELECT feedback_id,store_id,score,note FROM lab_feedback ORDER BY feedback_id;",
    "expected": "初始 F001；提交后 F001=4，F002=5；非法评分不写入。其他销售表仍16单。",
    "exercise": "说明为何不能用门店名称作填报主键，并测试重复编号行为。",
    "answer": "名称可重复/变化；编号唯一且稳定。同编号按所选提交模式应更新或拒绝，绝不能生成重复记录；核对数据库主键与提交模式。",
    "quiz": [
      "填报应使用哪种数据库权限？",
      [
        "全库管理员",
        "只授予指定测试表必要写权限",
        "公开共享密码"
      ],
      1,
      "最小权限能限制误写范围，数据库约束仍不可缺少。"
    ],
    "trouble": "提交失败：检查提交连接权限、主键/字段映射、控件值及数据库约束；不应通过关闭校验解决。",
    "refs": [
      "https://help.fanruan.com/finereport/doc-view-184.html",
      "https://help.fanruan.com/finereport/doc-view-322.html"
    ]
  },
  {
    "id": "E02",
    "group": "E · 企业交付",
    "title": "发布、目录挂载、角色与数据权限",
    "time": 80,
    "goal": "把模板交付到授权测试平台，区分报表访问权限与行级数据权限。",
    "concept": "本地模板不等于已上线。生产部署需同版本、同名连接/服务器数据集、授权和回滚。目录权限控制能否访问入口；数据权限控制能看哪些行，前端下拉框不是安全边界。",
    "steps": [
      "在本地记录模板相对路径、FineReport 版本、连接名称、数据集名称、参数默认值及依赖。导出或备份 CPT/FVS（旧 FRM 仅维护）；不要将生产连接配置和密码提交公开仓库。",
      "仅连接获得批准的测试报表服务器。由管理员在测试环境建立同名 training_mysql、所需服务器数据集，确认 DB 可达、JAR/插件/许可一致。",
      "通过管理员批准的模板上传方式或设计器远程工作目录连接，把 training 模板部署到测试工程 reportlets 路径；远程设计修改可能即时生效，禁止直接试改正式环境。",
      "登录数据决策平台 → 管理系统 → 目录管理 → 管理目录，创建 测试经营报表 文件夹，添加模板节点，选择 training/C01_filter.cpt；保存后管理员先预览。",
      "在用户/角色管理建立测试角色并授予该目录查看权限；用普通用户账号验证可访问授权节点、不可访问未授权节点（包括直接 URL）。",
      "生产中根据可信登录身份与用户-门店授权表在服务端做行级过滤，拒绝篡改参数的跨店访问；配合数据库最小权限与 SQL 防注入。记录权限验证结果，出错回滚到备份模板及配置。",
      "发布 FVS 看板时同时确认测试服务器 FineReport 11.5.17、FineVis 插件及许可兼容；挂载后检查关联模板、查询参数、组件联动与权限。旧 FRM 维护需保留原文件，迁移 FVS 应先备份并逐项回归，不承诺自动转换完全等价。"
    ],
    "expected": "测试角色能打开授权目录；未授权账号和直接URL均不能访问受保护资源；跨店访问测试必须由实际安全配置验证。",
    "exercise": "写出从本地 C02 报表到测试平台的上线清单，至少含备份、连接、目录、权限、回滚。",
    "answer": "版本/依赖核对→备份→测试连接和数据集→部署模板→目录挂载→角色授权与负向权限测试→数据对账→登记上线与回滚路径。",
    "quiz": [
      "仅隐藏未授权门店的下拉选项是否足够？",
      [
        "足够",
        "不够，必须服务端校验",
        "只要页面漂亮就够"
      ],
      1,
      "客户端参数可被修改，必须由可信服务端权限控制。"
    ],
    "trouble": "平台能打开但报表报错：先检查服务器数据集和连接是否存在于目标工程；本地正常远程失败常见于路径、版本、网络或权限差异。",
    "refs": [
      "https://help.fanruan.com/finereport/doc-view-678.html",
      "https://help.fanruan.com/finereport/doc-view-711.html",
      "https://help.fanruan.com/finereport/doc-view-2219.html",
      "https://help.fanruan.com/finereport/doc-view-5608.html",
      "https://help.fanruan.com/finereport/doc-view-658.html"
    ]
  },
  {
    "id": "E03",
    "group": "E · 企业交付",
    "title": "定时调度、性能排查与日常运维",
    "time": 70,
    "goal": "能设计日报自动任务、定位慢查询并准备运维交接。",
    "concept": "性能问题可能在数据库、报表引擎、网络或浏览器。先测 SQL 再测预览；避免 SELECT *、无日期边界和一次加载过量数据。定时任务需要明确时区、参数、失败告警和输出权限。",
    "steps": [
      "在测试平台（有许可和管理权限时）打开 管理系统 → 定时调度，新增任务 经营日报_测试，选 C01_filter.cpt 或已适配动态日期的模板。",
      "先设置固定测试日期 2026-10-01 至 2026-10-03、store=S001，配置生成 Excel 到受控测试目录；先手动运行一次，核对三日销售合计3000。",
      "再按实际业务配置每日指定时刻、服务器时区与上一业务日的参数表达式，表达式用界面提供的公式编辑器并验证实际传值；练习库只有三天，动态当天可能无数据，属预期。",
      "配置任务失败通知给测试接收者，避免发送至真实客户；检查执行记录、输出文件与数据。停用测试任务，防止长期产生垃圾文件。",
      "在 DBeaver 执行 EXPLAIN 下方查询，查看 type、key、rows。订单表已有 (order_date,store_id) 索引；小表优化器选全表扫描不一定是问题。数据量大时先测再调整索引。",
      "在同参数下分别记录 SQL 耗时、报表预览耗时与导出耗时；检查重复数据集调用、大量扩展单元格、图表聚合与网络。日志需脱敏；不要随意提高内存或改生产索引。",
      "11.5.17 平台继承了 11.5.13 引入的定时调度运行检测；具备权限时结合运行检测和执行记录进行任务预检及事后排查，不批量删除或清空任务。安全检查功能已在 11.5.10 内置，勿为排查关闭安全设置。"
    ],
    "sql": "EXPLAIN SELECT order_id,store_id,net_amount FROM fact_order WHERE order_date >= '2026-10-01' AND order_date < '2026-10-04' AND store_id='S001';",
    "expected": "能手动运行固定参数任务并得到3000（若无许可则写配置与验证计划）；能解释 EXPLAIN 基本列。",
    "exercise": "报表耗时30秒而 SQL 仅0.1秒，列出三项排查对象。",
    "answer": "检查报表扩展/公式计算、重复数据集或组件请求、浏览器渲染及网络传输；逐项记录耗时。",
    "quiz": [
      "报表慢时第一步通常是什么？",
      [
        "直接给服务器加内存",
        "分层测量 SQL 和报表耗时",
        "删除索引"
      ],
      1,
      "定位瓶颈后才能有针对性优化。"
    ],
    "trouble": "任务空报表：检查日期、时区和参数默认值；任务失败：看调度记录和服务器日志、连接、权限、磁盘。",
    "refs": [
      "https://help.fanruan.com/finereport/edition-view-34930-45.html",
      "https://help.fanruan.com/finereport/doc-view-4699.html"
    ]
  },
  {
    "id": "F01",
    "group": "F · 独立项目实战",
    "title": "从需求到上线：经营分析完整项目",
    "time": 120,
    "goal": "不依赖逐步照抄，独立完成门店业绩查询、汇总、钻取、看板和交付。",
    "concept": "接需求先定义用户、粒度、指标、维度、筛选、权限、交付形式和验收样例，再设计 SQL、表头与组件。先对账后美化，最后测试上线。",
    "steps": [
      "写需求：营运主管按日期、城市、多门店查询销售/目标/达成/订单数/毛利，支持明细钻取、导出和经营总览。仅用模拟库，不接生产。",
      "先画表头：A1:H1 标题；A2:H2 日期、城市、门店、销售、目标、达成、订单、毛利；A3:H3 数据行；另做按店月报与总计。定义达成率=销售/目标，毛利=销售-成本。",
      "在 DBeaver 独立编写日报、月报、订单、趋势、KPI 查询；核验9行、16单、6000/6400、93.75%、2400。每条 SQL 注释粒度与参数。",
      "在设计器建或复用服务器数据集；参数化查询可使用模板数据集。完成 F01_daily.cpt、F01_month.cpt、F01_orders.cpt、F01_dashboard.fvs（具备 FineVis 条件时；否则 F01_dashboard.cpt），参照前章配置联动与格式，但先自行尝试。",
      "测试日期单日、多选、空选、零目标、无数据、错序、钻取、Excel/PDF、页面缩放；若有测试平台，做权限与调度验证。将截图与真实结果写入验收记录，不伪造成功。",
      "交付：保存模板、查询 SQL、指标字典、测试用例、版本/依赖说明、部署回滚说明；将本地训练文件与生产配置隔离。向 Agent 提交你的 SQL 和截图，让其按下方标准评审。",
      "进阶独立实战：从 database/README.md 安装 biz_report_lab，按 database/05_verify.sql 验收；在 DBeaver 使用 database/06_practice_queries.sql 探索日报、月度损益、品类、支付和库存；在 FineReport 创建独立 lab_mysql JDBC 连接和服务器数据集，制作10月经营日报（372行）、门店多选（郑州S001/S002共62行）、月度损益（12行）、库存预警与驾驶舱。该库 store_id 为整数，store_code 才是 S001；本章前述基础库验收数字不适用于 lab。",
      "企业项目以新建 CPT 与 FVS 为主，FVS 受插件及许可条件约束；如果不可用，交付 CPT 经营分析页与明细钻取，并在验收中单列 FVS 未验证。不得要求从 11.5.17 新建旧 FRM。"
    ],
    "expected": "能交付四类模板及测试记录；总计、分组、日期与钻取一致，未授权访问必须由测试验证。",
    "exercise": "不看前章，完成一张指定日期范围、指定多门店的经营日报，并以门店达成率降序排列；提供真实预览截图和 SQL。",
    "answer": "先以 v_daily_store_sales 按日期/门店过滤，再按 store_id、store_name 汇总；用 SUM(net_amount)/NULLIF(SUM(target_amount),0) rate，ORDER BY rate DESC,store_id；若要求逐日明细，不能把门店汇总与明细混为同一粒度。全区间 S001/S003=100%，S002=83.33%。",
    "quiz": [
      "独立交付时哪项应最先确认？",
      [
        "标题颜色",
        "业务口径、粒度与验收标准",
        "是否有动画"
      ],
      1,
      "口径决定取数和验收，视觉设计应服务业务。"
    ],
    "trouble": "最终结果不一致：按 SQL→数据集→单元格扩展→参数→导出逐层定位；缺许可的功能如实记录并给替代交付。",
    "refs": [
      "https://help.fanruan.com/finereport/"
    ]
  },
  {
    "id": "F02",
    "group": "F · 独立项目实战",
    "title": "毕业考核、常见工单与能力自评",
    "time": 90,
    "goal": "验证独立工作能力，形成可持续排错与学习方法。",
    "concept": "完成阅读不等于会做。以真实模板、查询结果和负向测试作为证据。学习新功能时先查官方版本对应帮助、复现最小例子、验证后再迁移。",
    "steps": [
      "闭卷60分钟：从空白 CPT 做一个指定门店及日期范围的查询报表，含数字/百分比格式、总计和导出。提交 SQL、模板和截图。",
      "工单1：同一门店销售被重复计算。先在 DBeaver 比较 JOIN 前后行数，再检查目标表粒度和报表父格。说明修复方式及对账结果。",
      "工单2：多选控制件只查出第一项。检查控件返回值、分隔符、字典实际值、参数名及主 SQL，分别测试单选和双选。",
      "工单3：本地报表正常、发布后打不开。检查部署路径、目标工程连接/数据集、版本/许可、角色权限和服务器日志，记录每次排查证据。",
      "按100分评估：需求与口径15，SQL及核验25，CPT布局及扩展15，参数/多选/钻取20，图表/交付10，权限/测试/说明15。缺关键证据不计对应项；80分且无重大数据/权限缺陷为课程建议合格线。",
      "把失败项记录到学习笔记，回到对应章节重做。Agent 只根据你提供的可核验证据评分，不能声称已经替你操作过本地设计器。",
      "结业记录须注明 FineReport 11.5.17、实际 FineVis 插件版本、授权限制及实际交付模板类型（CPT/FVS）；无 FineVis 时按 CPT 替代方案评估指标与图表，FVS 操作能力记为未验证。"
    ],
    "expected": "至少能解释并修复三类工单；独立交付的证据完整，可复现。",
    "exercise": "向 Agent 发送「毕业考核」，要求它给出新需求、不透露完整答案、按证据评分并针对错项补课。",
    "answer": "应提交需求理解、SQL、数据集预览、模板预览、边界测试和说明；先得分后看参考解法。",
    "quiz": [
      "怎样证明自己会用 FineReport？",
      [
        "点击所有章节完成",
        "独立完成模板并提供可复现验收证据",
        "背诵软件名称"
      ],
      1,
      "阅读进度与实际操作能力应分开评价。"
    ],
    "trouble": "无法执行本地操作时，提供界面截图、SQL与报错文字；不得把模拟练习当作已真实操作。",
    "refs": [
      "https://help.fanruan.com/finereport/"
    ]
  },
  {
    "id": "G01",
    "group": "G · 企业开发工作台",
    "title": "数据库认知：数据资产卡与业务口径",
    "time": 65,
    "goal": "独立接手陌生 MySQL 数据库，建立字段、粒度、关联键和指标定义清单，不盲写报表 SQL。",
    "concept": "数据库探查先元数据后统计。information_schema.table_rows 对 InnoDB 通常是估算值，COUNT(*) 才是查询时的实际计数；生产大表不能随意全表扫描。字段类型、主键、外键和业务粒度决定能否安全 JOIN。",
    "steps": [
      "确认本地 biz_report_lab 已通过 database/05_verify.sql。DBeaver 打开本地连接，切换活动库，运行 SELECT DATABASE()。企业陌生库只能使用授权只读账号，先获得真实结构，不复制客户数据。",
      "打开 workbench/sql/01_inspect.sql。先执行表/视图清单，再执行字段、索引、外键查询；理解 table_rows 为估算，视图行数可能为空。DBeaver 双击 fact_order_item，查看 Columns、Constraints、Foreign Keys。",
      "填写 assets/data-asset-card.md：fact_order 一单一行，fact_order_item 一单多行，fact_daily_target 日期×门店，fact_monthly_expense 月份×门店；记录时间列、度量、主键和关联键。不要把 store_code 与 store_id 混用。",
      "在练习库运行订单、明细和门店数量核验；用下方 SQL 对比 JOIN 前后行数：21895 与43790，差异不是丢单而是粒度变化。若把每日目标直接关联订单明细，会重复目标。",
      "填写 assets/metric-contract.md：净销售是否包含折扣、退款/税费规则（本模拟库没有退款税费字段）、目标为0如何显示、客单价分母、日期边界、权限、空选择。未知口径标为待确认，不自行发明。",
      "根据资产卡先选 v_daily_store_sales 制作日报；订单钻取使用 v_order_summary（订单级）或 v_order_detail（商品行级），明确输出粒度。提交资产卡与口径确认单给 Agent 审核后再开始开发。"
    ],
    "sql": "USE biz_report_lab;\nSELECT table_name,table_type,table_rows FROM information_schema.tables WHERE table_schema=DATABASE() ORDER BY table_name;\nSELECT COUNT(*) AS order_rows FROM fact_order;\nSELECT COUNT(*) AS joined_rows,COUNT(DISTINCT o.order_id) AS distinct_orders FROM fact_order o JOIN fact_order_item i ON i.order_id=o.order_id;",
    "expected": "14 张表、7 个视图；21895单、43790明细；至少完成四张资产卡和六项口径定义。",
    "exercise": "说明如何同时统计订单数、销售额与每日目标而不放大金额；找出两个库的 store_id 差异。",
    "answer": "先在订单明细按订单聚合，再按日期与门店聚合；按日期×门店连接目标，或直接用已经对账的 v_daily_store_sales。基础库 store_id 是 S001 字符串，lab 的 store_id 为整数而 store_code 为 S001。",
    "quiz": [
      "InnoDB information_schema.tables.table_rows 可以直接作为精确验收行数吗？",
      [
        "可以",
        "不可以，通常为估算",
        "仅在有外键时可以"
      ],
      1,
      "元数据统计可能近似；练习库可以用精确 COUNT(*) 核对，生产大表要评估扫描成本。"
    ],
    "trouble": "库名或字段不匹配：先确认活动库；JOIN 行数放大：检查关联双方的粒度、唯一键和实际基数；权限不足：联系管理员获取只读权限，不提权。",
    "refs": [
      "https://help.fanruan.com/finereport/"
    ]
  },
  {
    "id": "G02",
    "group": "G · 企业开发工作台",
    "title": "高级 SQL：CTE、窗口函数、环比、TopN",
    "time": 90,
    "goal": "能编写可验收的月度排名、环比、分类贡献和零销售日期报表。",
    "concept": "CTE 把复杂 SQL 分段；窗口函数保留明细行但进行分组排序或前值读取；ROW_NUMBER 确保固定数量，DENSE_RANK 保留并列名次。比率不是可加指标，2026 年单年数据无法计算真正同比，缺少上年数据应显示为空。",
    "steps": [
      "使用 lab_mysql 对应数据库 biz_report_lab；在 DBeaver 打开 workbench/sql/02_analytics.sql，先验证原始月报有144行（12店×12月）。了解 ym 的 CHAR(7) 格式在固定 YYYY-MM 下可按时间排序。",
      "运行本章第一条 WITH 查询：monthly 先把月度数据分店，LAG(net_amount) 取同一门店上月销售；外层计算环比 (本月-上月)/NULLIF(上月,0)，2026-01 应为空。不要先筛10月再 LAG，否则没有9月。",
      "运行第二条查询：ROW_NUMBER 按月份分区，销售降序、store_id 作同分稳定排序，每月前三名。预期全年36行；改 DENSE_RANK 观察并列是否可能超过3行。",
      "运行第三条查询，GROUP BY 分类、SUM 销售，窗口 SUM(SUM(...)) OVER() 求全量分母。百分比保持小数，FineReport 用 0.00% 显示。",
      "将每个验证过的 SELECT/CTE 单独建为 FineReport 模板数据集，依次绑定月份、门店、销售、环比；先用无参数 SQL 预览，再加日期或月份过滤。若引擎包装 CTE 后失败，可由管理员创建只读视图或改写派生表；不要断言所有 11.5.17 数据集都支持相同包装。",
      "运行 node scripts/check-sql.js <你的数据集SQL文件>（可选 Node）。静态扫描不等于 SQL 语法或业务正确，仍须在 DBeaver 执行 EXPLAIN、数据集预览与浏览器对账。"
    ],
    "sql": "-- 月环比：先计算窗口，再筛月份\nWITH m AS (SELECT ym,store_id,store_name,net_amount,LAG(net_amount) OVER(PARTITION BY store_id ORDER BY ym) prev_sales FROM v_monthly_store_pnl)\nSELECT ym,store_id,store_name,net_amount,prev_sales,(net_amount-prev_sales)/NULLIF(prev_sales,0) AS mom_rate FROM m ORDER BY ym,store_id;\n-- 每月前三\nWITH ranked AS (SELECT ym,store_id,store_name,net_amount,ROW_NUMBER() OVER(PARTITION BY ym ORDER BY net_amount DESC,store_id) rn FROM v_monthly_store_pnl)\nSELECT ym,store_id,store_name,net_amount,rn FROM ranked WHERE rn<=3 ORDER BY ym,rn;\n-- 10月品类贡献\nSELECT category_name,SUM(line_amount) AS sales,SUM(line_amount)/NULLIF(SUM(SUM(line_amount)) OVER(),0) AS share FROM v_order_detail WHERE order_date>='2026-10-01' AND order_date<'2026-11-01' GROUP BY category_name ORDER BY category_name;",
    "expected": "环比144行，1月12个环比为空；Top3 36行；分类贡献之和约100%。",
    "exercise": "仅显示10月门店环比，保留9月作为计算依据；制作按环比排序的月报。",
    "answer": "在 CTE 内保留全年或至少9–10月，外层 WHERE ym='2026-10'；12行结果，排序可用派生表计算列，数据库与设计器分别验证。",
    "quiz": [
      "计算10月环比时，应该在哪一步筛选10月？",
      [
        "先筛10月再 LAG",
        "计算 LAG 后再筛10月",
        "不需要9月数据"
      ],
      1,
      "先筛会丢掉前月记录。"
    ],
    "trouble": "CTE 客户端成功但数据集失败：检查引擎最终 SQL、数据库方言及包装方式，尝试派生表或已授权视图；环比为空：先查前月及分母；排序异常：检查数值类型和稳定排序。",
    "refs": [
      "https://help.fanruan.com/finereport/",
      "https://dev.mysql.com/doc/refman/8.0/en/window-functions.html"
    ]
  },
  {
    "id": "G03",
    "group": "G · 企业开发工作台",
    "title": "JavaScript 控件事件与浏览器调试",
    "time": 85,
    "goal": "区分公式、SQL 和 JavaScript，能为 CPT 参数控件配置编辑后事件并用 F12 验证实际返回值。",
    "concept": "SQL 在数据库执行，公式在报表引擎计算，JS 控件事件在浏览器执行。CPT 事件与 FVS 事件 API 不一定相同；优先原生数据字典联动，只有原生功能不足才加 JS。不能把 FR.* 或 this.getValue() 放进 SQL 或公式栏。",
    "steps": [
      "使用基础库 biz_report_training，复制 C01_filter.cpt 为 G03_event.cpt，确认 store 下拉框实际值为 S001、显示值为门店名称；先不写 JS，确保查询成功。",
      "选中参数面板的 store 下拉框，在控件属性的事件设置中新增「编辑后」。实际事件选项以当前控件为准；不要在单元格公式编辑器里粘贴。",
      "打开 assets/control-event.js，将其中事件函数体复制到编辑后事件的 JavaScript 编辑区（不包含外层函数）。它使用官方获取当前控件的 this.getValue()，只在控制台输出当前模拟门店编码，不改数据库、不调用外部网络。",
      "分页预览，打开浏览器 F12 → Console，切换 S001 到 S002；确认日志显示实际值 S002，点击查询后报表显示600/900/500。若没触发，确认事件位置、控件名、预览模式和是否真的发生编辑。",
      "用 C02 下拉复选框重复实验，观察其返回值（字符串或数组取决于配置）；不假定返回格式，按实际值调整 SQL，空选必须遵循无数据约定。",
      "使用 node --check assets/control-event.js 及 node scripts/check-js.js assets/control-event.js 做静态检查；脚本仅验证 JS 语法/风险关键词，不能模拟 FineReport 运行时。生产去掉调试日志，禁记凭据和客户数据；FVS 使用对应插件官方 JS 接口，不直接移植 CPT 片段。"
    ],
    "expected": "切换 CPT 下拉框后控制台出现 S002，查询数据正确；能解释 SQL、公式、JS 各运行在哪里。",
    "exercise": "将编辑后事件改为仅当值为空时记录提示，保持原查询逻辑不变，测试空值和非空值。",
    "answer": "读取 var value=this.getValue(); 若 value===null 或 value===undefined 或 value===''，则 console.log('练习：未选择门店');。事件应先在本地预览验证；不在日志记录真实个人数据。",
    "quiz": [
      "this.getValue() 应粘贴在哪里？",
      [
        "SQL 查询编辑器",
        "单元格公式栏",
        "当前控件的 JS 事件编辑区"
      ],
      2,
      "事件上下文的 this 指当前控件；公式与 SQL 运行环境不同。"
    ],
    "trouble": "FR is not defined：核对是否浏览器预览及当前模板类型；this.getValue is not a function：确认事件绑定对象；无日志：检查 Console 过滤、触发类型；先撤销 JS，确认原生联动正常。",
    "refs": [
      "https://help.fanruan.com/finereport/doc-view-1176.html",
      "https://help.fanruan.com/finereport/doc-view-1677.html",
      "https://help.fanruan.com/finereport/doc-view-4327"
    ]
  },
  {
    "id": "G04",
    "group": "G · 企业开发工作台",
    "title": "完整经营分析需求：日报、损益、库存与支付",
    "time": 120,
    "goal": "以 biz_report_lab 独立完成四类业务报表，使用统一指标口径和可复现的验收记录。",
    "concept": "企业报表开发从需求和指标口径开始，不从拖字段开始。数据层、展示层、交互层、权限层分开；统一日期窗口、维度键和数据粒度。",
    "steps": [
      "阅读 projects/retail-operations.md，填写 assets/metric-contract.md。定义10月1日至31日、12门店、净销售/目标/达成/订单数/毛利及经营利润、库存快照日期、支付类型。",
      "先画报表表头：日报 A1:I1 标题；A2:I2 日期、城市、门店、销售、目标、达成率、订单数、毛利、客单价；A3:I3 绑定字段，日期×门店粒度。使用 database/06_practice_queries.sql 与 workbench/sql/03_october_acceptance.sql 对账。",
      "在 FineReport 11.5.17 建 lab_mysql 连接，创建 ds_lab_daily、ds_lab_pnl、ds_lab_inventory、ds_lab_payment；每个数据集一条 SELECT，先 DBeaver 校验再复制。日报默认10月372行。",
      "创建城市单选与门店下拉复选框，门店字典实际值 store_code；按 C02 设置分隔符，郑州 S001/S002 应有62行。空选0行，日期颠倒0行；跨城市不匹配不能查询。",
      "月损益表：使用 v_monthly_store_pnl，ym='2026-10'，12行；库存表使用 v_inventory_alert，snapshot_date='2026-10-31' 且 alert_status='预警'；支付图表按 payment_method 汇总并与日报销售对账。",
      "完成经营驾驶舱 FVS（有许可）或 CPT 替代页，并通过 C03 钻取到 v_order_summary 的订单级记录。保存项目目录、SQL、模板及脱敏截图；按验收脚本与 assets/test-cases.md 逐项打勾。"
    ],
    "expected": "日报372行；郑州双选62行；月报12行；10月支付和销售相等；四类报表及驾驶舱/替代交付都有真实预览证据。",
    "exercise": "为开封城市制作10月日报并加入库存预警钻取，验证日/月粒度和门店字典。",
    "answer": "开封4店×31天=124行；库存快照仅10月31日，按店编码（或明确转换后的整数 store_id）过滤；库存与销售不可直接按日期×门店连接后重复求和。",
    "quiz": [
      "将月度费用与商品订单明细直接 JOIN 后 SUM 月费，会发生什么？",
      [
        "费用可能被重复累加",
        "费用一定自动去重",
        "没有影响"
      ],
      0,
      "费用的粒度是月份×门店，需先把销售聚合到同一粒度。"
    ],
    "trouble": "日报与支付对不上：检查订单粒度、日期范围、支付金额；库存数异常：确认只选同一快照日；FVS 入口缺失：按 D02 CPT 替代路线。",
    "refs": [
      "https://help.fanruan.com/finereport/"
    ]
  },
  {
    "id": "G05",
    "group": "G · 企业开发工作台",
    "title": "开放平台接口与系统集成入门",
    "time": 65,
    "goal": "理解 REST、HTTP 请求、鉴权、会话与接口权限，能制定授权测试接口的验证计划。",
    "concept": "浏览器能打开 FineReport 决策平台，不代表存在可任意调用的 REST API。开放平台接口可能依赖插件及版本配置；认证方式、请求路径和参数来自目标系统官方文档与管理员批准的配置。HTTP 200 也不一定业务成功。",
    "steps": [
      "先确认是个人本地测试平台或经管理员授权的测试环境；无许可或授权时只学习接口结构，不发送真实请求。记录 FineReport 11.5.17、插件版本、接口用途与最小权限。",
      "从官方开放平台文档确认目标接口是否需要开放平台插件/子插件、应用认证、调用权限。只使用文档提供或管理员确认的测试接口，不猜测 token 登录路径、不过度申请管理员权限。",
      "打开浏览器 F12 → Network，在自己授权的测试页面执行一次普通查询或导出，观察 Method、状态码、耗时、响应类型；只记脱敏信息，不复制 Cookie、Authorization、完整请求头或客户数据。内部网络请求不自动等于受支持的公开 API。",
      "使用 workbench/sql/03_october_acceptance.sql 建立基线，若有管理员配置的公开测试接口，可使用其官方工具或客户端调用，限制日期和数据范围，核对状态码、业务响应、行数、金额。",
      "编写接口测试矩阵：成功、参数缺失、授权失败、无数据、超时、导出失败。401 通常与认证有关，403 通常与权限有关，404 先查路径/部署/资源；不能通过关安全机制、绕过 CORS 或伪造身份解决。",
      "交付接口使用说明、权限边界、脱敏样例、失败处理、超时及回滚。未实际发送请求时记录「仅方案验证」，不能称为接口已打通。"
    ],
    "expected": "能独立说明 HTTP 请求与业务结果的区别；有授权时交付实际接口测试记录，否则交付可执行测试计划并标明未验证。",
    "exercise": "设计一个只读取指定月份、指定门店销售额的接口验证方案，不提供真实凭据。",
    "answer": "明确公开接口文档、读权限、日期和门店校验、请求响应结构、与 MySQL 对账、无权限的负向测试、超时及脱敏记录。真实路径待管理员和官方版本确认。",
    "quiz": [
      "在 F12 中看到内部接口后，是否可以直接将 Cookie 复制到自动化程序长期使用？",
      [
        "可以",
        "不可以，应使用受支持的授权接口和认证机制",
        "只要是 GET 就可以"
      ],
      1,
      "内部会话不是长期接口凭据，须遵循管理员授权、官方认证和最小权限。"
    ],
    "trouble": "401/403：核对认证与授权，停止重复失败请求；404：核对部署上下文和正式文档路径；接口不可用：记录许可/插件条件，用报表导出替代，不伪造调用。",
    "refs": [
      "https://help.fanruan.com/finereport/edition-view-54443-65.html",
      "https://help.fanruan.com/finereport/doc-view-4934.html",
      "https://help.fanruan.com/finereport/edition-view-57323-0.html"
    ]
  },
  {
    "id": "G06",
    "group": "G · 企业开发工作台",
    "title": "排错工作台：11300001、重复数据、联动失效",
    "time": 75,
    "goal": "用证据链定位数据库、数据集、模板、浏览器、部署五层问题，能独立写故障复盘。",
    "concept": "错误码只是现象，不足以推断唯一根因。每次只改变一个变量，先复现、找最小示例、记录对照结果，再修复和回归。",
    "steps": [
      "复制一张已正常预览的 CPT 为 G06_debug_v1.cpt，保留原文件。记录版本、模板类型、具体报错、时间、参数与前一次正常行为（不含密码）。",
      "数据集报错（含11300001）：在 DBeaver 用具体值执行最终 SQL，核对连接、字段、权限、函数和时间范围；再在 FineReport 新建最小 SELECT 数据集逐步增加 JOIN、参数和排序，确认哪个片段导致失败。",
      "数据重复：运行 workbench/sql/01_inspect.sql 与 G01 JOIN 对比，确认 SQL 粒度；若数据集正确，检查列表/分组、横纵扩展、左右父格与上父格，不靠隐藏行解决。",
      "联动失败：先检查参数名、默认值、实际/显示值与事件触发；在 FVS 检查指定对象、组件名称和点击字段，CPT 检查参数面板与超链接。用固定 S002 确认目标本身能查，再恢复动态值。",
      "导出或发布失败：检查目标平台连接、版本、FineVis 插件、目录和导出权限，核对浏览器 Network、控制台与经授权的服务器日志；避免把401、403、404一概归为网络问题。",
      "填写 assets/incident-report.md；写根因证据、修复动作、回归用例及回退方案。若未复现，结论写待确认而非已修复。不得自动改写 CPT/FVS/旧 FRM 序列化文件。"
    ],
    "expected": "至少完成三个故障工单：参数不匹配、数据重复、联动失败。每个有复现、定位、修复及回归证据。",
    "exercise": "人为把本地测试报表的 store 参数名改成 store_wrong，找出问题并恢复。",
    "answer": "DBeaver 固定编码 SQL 正常；FineReport 数据集默认值/参数匹配失败或提示输入；恢复 store 同名并预览两家门店，记录真实报错和修复结果。",
    "quiz": [
      "发现11300001后第一步应该做什么？",
      [
        "删除报表重建",
        "直接认定为数据库索引问题",
        "保留错误证据并验证最小数据集及真实 SQL"
      ],
      2,
      "错误码不是唯一根因，逐层验证能降低误修风险。"
    ],
    "trouble": "无法复现：保留截图和步骤，检查时间、环境和数据变化；日志含敏感数据时先脱敏；无法打开旧 FRM 时保留备份，使用官方兼容维护流程。",
    "refs": [
      "https://help.fanruan.com/finereport/",
      "https://help.fanruan.com/finereport/doc-view-4327"
    ]
  },
  {
    "id": "G07",
    "group": "G · 企业开发工作台",
    "title": "交付门禁、回归测试与独立项目评审",
    "time": 80,
    "goal": "形成专业交付物：需求、资产卡、口径、SQL、模板、权限测试、证据和回滚说明。",
    "concept": "静态检查只能发现部分风险；真实数据库执行、FineReport 预览、权限负向测试和业务验收不能由静态 PASS 替代。代码与模板交付必须可回退，数据库写入限于本地专用练习表。",
    "steps": [
      "打开 assets/delivery-checklist.md 与 assets/test-cases.md，建立本地项目目录：sql/、templates/、evidence/、docs/；不要把真实凭据、公司截图或客户数据放公开仓库。",
      "对所有数据集 SQL 使用 node scripts/check-sql.js <文件>，对自写事件使用 node scripts/check-js.js <文件>。修复 FAIL；记录 WARN 及为何接受。没有 Node 时可在 DBeaver 与设计器人工核对，不谎称跑过脚本。",
      "在 DBeaver 执行 database/05_verify.sql 和 workbench/sql/03_october_acceptance.sql（前者适用于初始未修改的数据）；记录实际结果，核对每个数据集的行数和数值。",
      "FineReport 逐一预览正常、空值、零目标、日期颠倒、多选、钻取、图表、Excel/PDF。填报只用 lab_feedback；权限测试在授权环境执行，使用普通账号验证未授权资源不能访问。",
      "发布到批准的测试平台前备份旧模板，记录版本、连接名、依赖数据集、插件及授权。发布后执行同样测试；失败时由授权人员按备份回滚，不能覆盖唯一副本。",
      "独立完成 G04 项目，提交 assets/delivery-checklist.md 以及真实证据。建议评分100：口径与资产15、SQL及核验25、报表与交互25、项目测试20、交付与安全15；80分且无严重数据/权限问题才建议通过。缺证据按未验证计。"
    ],
    "expected": "完整交付包；静态检查结果、数据库执行结果与真实设计器预览分开记录；安全或关键金额错误未修复不得交付。",
    "exercise": "向 Agent 发送「R7 项目验收」，提交你自己制作的报表、SQL 和脱敏截图，要求仅按证据评分。",
    "answer": "Agent 检查资料、执行能力和实际结果，分别写通过/失败/未验证，输出改动范围、风险、证据、复测及回滚建议。",
    "quiz": [
      "静态 SQL 检查通过，是否意味着报表可以直接上线？",
      [
        "是",
        "否，仍须真实执行、预览、权限与业务验收",
        "只要有图表就行"
      ],
      1,
      "静态扫描不验证数据库执行计划、业务数据、FineReport 引擎或权限。"
    ],
    "trouble": "测试缺权限或插件：注明未验证并提供替代方案；发现真实公司数据：停止公开上传并改用模拟样本；测试失败：修复后重跑相关及回归用例。",
    "refs": [
      "https://help.fanruan.com/finereport/"
    ]
  }
];
