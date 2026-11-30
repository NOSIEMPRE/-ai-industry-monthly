# Schema v2 数据契约说明（`data/YYYY-MM/*.js`）

本文件定义 **AI 产业月度研讨** 渲染引擎（`assets/app.js`）支持的 **Schema v2** 数据结构，供「月报」内容端与「Antigravity」前端工程端解耦协作使用。

> **核心原则**
> 1. **完全向后兼容**：现有 v1 字段（`2026-11` 当前所有数据）无需改动即可正常渲染；v2 字段均为**可选渐进增强**，写入即自动生效。
> 2. **零占位符公开原则**：默认公开模式（GitHub Pages `main`）下，未填写的 v2 字段自动静默降级，**不显示任何「待补」字样**；同时强制屏蔽 `example: true` 与 `confidential: true` / `visibility: "internal"` 内容。
> 3. **机构原图优先原则**：机构报告原图、架构图、地图、GIF 动图、表格截图统一走 `figures[]` 嵌入原图，**不重绘为 SVG**；仅自有统计数据使用 `assets/charts.js`。
> 4. **事实来源与评论来源分离**：`factSources` / `sources` 渲染为深墨色「事实来源」，`viewSources` / `commentaries[]` 渲染为克莱因蓝「评论来源」。

---

## 一、运行模式与隐私/保密开关

引擎在运行时自动读取 URL 查询参数或全局变量：

| 模式 | 触发方式 | 行为 |
| :--- | :--- | :--- |
| **公开默认模式（生产）** | 默认打开 `index.html` 或 GitHub Pages | 屏蔽所有 `confidential: true` / `visibility: "internal"` 内容（如 SALP Letter 5）；屏蔽 `example: true` 示例条目；不显示任何「待补」槽位 |
| **协作预览模式** | URL 加 `?preview=1` 或 `window.MONTHLY_PREVIEW_MODE = true` | 放开 `example: true` 示例条目，并为未填写正文/公司背景的卡片显示虚线「正文待补 / 背景待补」提示 |
| **本地内部分享模式** | URL 加 `?internal=1` 或 `window.MONTHLY_INTERNAL_MODE = true` | 放开 `confidential: true` / `visibility: "internal"` 内容（并在界面顶部显著标示「内部研讨 · 请勿外传」），供内部研讨会本机打开 |

> ⚠️ 公开仓库的 `main` 分支及 GitHub Pages 上，**严禁将 SALP Letter 5 等保密文件设为公开可读**；即便写入本地分支，也务必标记 `confidential: true, visibility: "internal"`，并避免将保密 PDF/截图直接提交至公开仓库。

---

## 二、章节结构与模块排序

封面与正文章节现统一采用 **5 大板块**（宏观环境已合并至 Part C 尾部，确保开篇直接进入技术与商业化核心现场）：

1. **封面** + **`01 本月核心研判`**（`meta.js`）
2. **Part A · 本月重点新闻**（`news.js`，支持按 `firstDate` 自动时间升序）
3. **Part B · 机构观点与核心趋势**（`trends.js`，支持主题聚类筛选、原图画廊与全屏深度阅读器）
4. **Part C · 投融资水温与宏观环境**（`funding.js` 的 `C1–C3` + `macro.js` 的 `M1–M2`）
5. **Part D · 产业图谱**（`maps.js`，含具身智能、算力全图谱及可选 `extraMaps[]`）
6. **Part E · 重点议题**（`topics.js`）

---

## 三、原图资源存放约定（`figures[]`）

Part A / Part B / Part D 均可直接挂载 `figures[]` 数组。机构报告原图统一存放在：

```text
assets/YYYY-MM/reports/<slug>/<filename>.(png|jpg|jpeg|webp|gif)
```

例如：
- `assets/2026-11/reports/menlo-enterprise-ai/fig-01-enterprise-spend.png`
- `assets/2026-11/reports/a16z-win-bots/bot-02-workflow.gif`

单张图片对象结构：

```js
{
  src: "assets/2026-11/reports/menlo-enterprise-ai/fig-01.png", // 相对 index.html 的路径，支持 PNG / JPG / WebP / GIF（保留动效）
  caption: "图 1：2026 年企业级 AI 支出结构拆分（原图摘自 Menlo Ventures）", // 建议保留编号与中文图注
  sourceUrl: "https://menlovc.com/...", // 可选，渲染为卡片右上角「原图出处 ↗」及灯箱内跳转链接
  page: "P.12"                          // 可选，页码/图号角标
}
```

渲染保证：**零裁剪**（`width: 100%; height: auto`）、**懒加载**（`loading="lazy"`）、**GIF 原生播放**、**点击进入统一放大灯箱**（支持缩放与原图出处跳转）。

---

## 四、各数据文件 Schema v2 字段详解

### 1. `meta.js` —— 跨报告「核心判断 / Fund Thesis」

保留所有 v1 字段（`issue`, `title`, `subtitle`, `parts`, `execJudgments`），新增可选 `fundThesis` 字段，渲染于 `01 本月核心研判` 底部：

```js
meta.fundThesis = {
  title: "跨报告与跨事件核心判断", // 可选，默认「核心判断 · Fund Thesis」
  layers: [
    {
      label: "第一层 · 公开研判",
      visibility: "public",          // "public" | "internal"（后者仅 ?internal=1 可见）
      statement: "一句话总判断……",
      points: [
        "分论点 1……",
        "分论点 2……"
      ],
      reportRefs: [
        { id: "b1", label: "B1 · Menlo 企业报告" }, // 点击直接打开对应 Part B 完整阅读器（若无正文则滚至该页）
        { id: "b2", label: "B2 · a16z B2A" }
      ]
    },
    {
      label: "第二层 · 内部深水区判断",
      visibility: "internal",        // 默认公开页自动隐藏
      statement: "结合内部纪要与保密研报的深层判断……",
      points: ["……"]
    }
  ]
};
```

---

### 2. `news.js` —— Part A 时间排序、原图、交锋链与实名评述

保留所有 v1 字段（`id`, `code`, `tags`, `date`, `title`, `verdict`, `background`, `timeline`, `factSources`, `views`, `viewSources`, `chartType`, `chartCaption`），新增以下可选 v2 字段：

```js
{
  id: "a1",
  code: "A1",
  firstDate: "2026-11-04", // 可选，ISO 日期；引擎按 firstDate 升序自动排列 Part A（未填则保持数组原顺序）
  example: false,          // 可选，true 表示仅 ?preview=1 可见的示例卡片
  // ... v1 字段 ...

  // 新增 1：新闻原图（可选；优先或并列于 chartType）
  figures: [
    { src: "assets/2026-11/news/...", caption: "……", sourceUrl: "https://...", page: "Fig 1" }
  ],

  // 新增 2：原观点 → 质疑 → 回应 交锋链（可选，渲染在展开区顶部）
  debateChain: {
    title: "市场核心交锋链", // 可选
    steps: [
      { role: "原观点", speaker: "SemiAnalysis", text: "……", url: "https://..." },
      { role: "质疑",   speaker: "……",           text: "……", url: "https://..." },
      { role: "回应",   speaker: "……",           text: "……", url: "https://..." }
    ]
  },

  // 新增 3：实名多渠道市场评述（可选；存在时替代旧版匿名 bull/bear 两栏，旧版仍完整兼容）
  commentaries: [
    {
      type: "report",      // 渠道枚举：report（研报）| x（X/Twitter）| blog（博客/Substack）| youtube（YouTube）| podcast（播客）| media（媒体）| memo（会议/访谈纪要）
      author: "Dylan Patel / SemiAnalysis",
      handle: "@dylan522p", // 可选
      date: "2026-11-18",   // 可选
      title: "原文标题或主题", // 可选
      url: "https://...",   // 强烈建议提供可点击链接
      stance: "偏空 / 提示风险", // 可选立场标签
      points: [
        "具体判断逻辑 1……",
        "具体判断逻辑 2……"
      ],
      quote: "可选的一手原文金句摘录"
    }
  ]
}
```

- 当某条新闻挂载了 ≥ 2 种不同 `type` 的 `commentaries` 时，引擎会自动在评述区顶部生成**渠道筛选器**（`全部 / 研报 / X / 博客 / YouTube / 播客 / 媒体 / 纪要`）。

---

### 3. `trends.js` —— Part B 主题聚类、原图画廊与完整阅读器

保留所有 v1 字段（`id`, `code`, `org`, `tags`, `title`, `reportTitle`, `quote`, `metrics`, `points`, `chartType`, `chartCaption`, `chinaItems`, `sources`），新增以下可选 v2 字段：

```js
{
  id: "b1",
  code: "B1",
  org: "Menlo Ventures",
  cluster: "企业级与商业化",      // 可选主题聚类标签（Part B 顶部自动生成筛选栏；别名 topicCluster）
  publishDate: "2026-11-12",     // 可选发布日期
  reportUrl: "https://...",      // 可选原报告直达链接（完整阅读器顶栏显示「原报告链接 ↗」）
  contentType: "report",         // 可选："report"（默认，研报）| "memo"（无图纪要）| "podcast-index"（播客索引）
  confidential: false,           // 可选：true 或 visibility: "internal" 时公开页完全不渲染
  visibility: "public",          // 可选："public" | "internal"
  example: false,                // 可选：true 仅在 ?preview=1 显示

  // 新增 1：完整原图数组（第一公民！主滑块自动精选前 2 张作为预览，完整阅读器内按章节或画廊全量展示）
  figures: [
    { src: "assets/2026-11/reports/menlo-enterprise-ai/fig-01.png", caption: "图 1：……", sourceUrl: "https://...", page: "P.4" }
  ],

  // 新增 2：完整编译章节（填写后主滑块自动出现 [ ⤢ 进入完整阅读 ] 按钮，打开全屏沉浸阅读器）
  editorNote: "可选的极短编辑点评（1-2 句）",
  sections: [
    {
      heading: "一、企业 AI 预算从试点转入核心生产预算",
      paragraphs: [
        "完整中文编译段落 1……",
        "完整中文编译段落 2……"
      ],
      bullets: ["要点 A……", "要点 B……"], // 可选
      callout: "可选的关键数据或原报告核心摘录", // 可选
      figureRefs: [0, 1],                // 可选：引用上面 figures[] 的下标，就近插图；未被引用的图会自动收入文末完整图表画廊
      figures: []                        // 可选：也可以直接在章节内嵌独立图对象
    }
  ],

  // 新增 3：读后外部讨论/评述（渲染在完整阅读器文末）
  postCommentaries: [
    // 同 news.js 的 commentaries[] 结构
  ],

  // 新增 4：仅 contentType: "podcast-index" 时使用（本月高价值播客索引）
  episodes: [
    {
      show: "BG2 Pod",
      date: "2026-11-15",
      title: "单期标题",
      guests: "Brad Gerstner, Bill Gurley",
      duration: "78 min",
      url: "https://...",
      takeaways: ["核心观点 1……", "核心观点 2……"]
    }
  ]
}
```

> **主页面与阅读器分层规则**
> - **PPT 主页面**保持简洁：顶部核心观点 + 关键指标 + 核心摘要 + 精选原图（最多 2 张，点击放大）+ 国内对照 + 底部 `[ ⤢ 进入完整阅读 ]` 入口。
> - **全屏完整阅读器（`#reportReaderModal`）**：承载完整章节编译（`sections[]`）、全部原图（含 GIF 动图）、播客索引与读后评述，不撑破主报告节奏。

---

### 4. `funding.js` —— Part C 水温模块与公司深度背景卡片

保留所有 v1 字段，新增以下可选 v2 字段：

```js
// 1) funding.overview 新增可选字段
data.funding.overview.waterTemp = [
  { sector: "基座模型", delta: "环比升温 +35%", note: "资金向头部极度集中，二线估值承压" },
  { sector: "AI 应用",  delta: "环比平稳",     note: "垂直医疗与代码工具领跑" }
];
data.funding.overview.marketWind = {
  us: "美国市场风向总结……",
  china: "中国市场风向总结……"
};

// 2) funding.us.deals[] / funding.china.deals[] 单笔交易新增可选 profile 对象
// 写入 profile 后，表格中的公司名自动变为可点击按钮，弹出「公司深度背景卡片」
{
  date: "11-18",
  company: "Example AI",
  sector: "推理服务",
  round: "Series B",
  amount: "$120M",
  valuation: "$1.2B",
  investors: "……",
  sourceLabel: "Bloomberg",
  sourceUrl: "https://...",
  tierCode: "t1",

  profile: {
    stageType: "existing", // "existing"（已有融资公司）或 "zero-to-one"（从 0 到 1 新公司）

    // --- 当 stageType === "existing" 时渲染以下字段 ---
    summary: "公司定位与核心产品",
    priorMetrics: "融资前成绩（ARR / 客户数 / 关键里程碑）",
    latestProgress: "最新进展与成果",
    useOfFunds: "本轮资金用途",
    competition: "竞争环境变化",
    investorFocus: "投资方与背书逻辑（省略则回退显示 investors）",
    commentary: "外部评述",

    // --- 当 stageType === "zero-to-one" 时渲染以下字段 ---
    // summary: "业务本质（干什么）",
    // businessModel: "商业模式与创新点",
    // techRoute: "技术路线与故事",
    // founders: "创始团队背景",
    // investorFocus: "领投方与关注点",
    // commentary: "相关评述"
  }
}
```

---

### 5. `maps.js` —— Part D 收录口径与扩展赛道图谱

1. `data.maps.embodied` 与 `data.maps.compute` 均支持新增可选字符串字段 `inclusionRule`（渲染为顶部紧凑「收录口径」条）。
2. `data.maps.extraMaps`（可选数组）支持在不改动引擎代码的前提下直接新增赛道图谱页（例如 `a16z Consumer Agent Maps`、`AI 医疗图谱`、`光互联图谱` 等）：

```js
data.maps.extraMaps = [
  {
    id: "d4",
    code: "D4",
    title: "新赛道产业图谱标题",
    tags: ["赛道图谱"],
    verdict: "一句话核心判断",
    inclusionRule: "收录口径说明（如：仅收录 2025-2026 年具备真实商业收入或头部机构领投的项目）",
    figures: [
      { src: "assets/2026-11/reports/a16z-consumer-maps/map-01.png", caption: "……", sourceUrl: "https://..." }
    ],
    categories: [
      {
        name: "细分环节名称",
        sub: "可选补充说明",
        companies: [
          { name: "公司 A", note: "一句话标签", isNewThisMonth: true, url: "https://..." },
          { name: "公司 B", isNewThisMonth: false }
        ]
      }
    ],
    sources: [{ label: "来源名称", url: "https://..." }]
  }
];
```

---

## 五、三方 GitHub 协作建议

- `main` 分支：仅存放可对外发布的定稿（自动同步至 GitHub Pages）。
- 引擎/样式升级：由 Antigravity 在 `feat/*` 分支开发并提交 PR。
- 数据回填/原图入库：由「月报」或作者在 `data/2026-11-*` 分支向 `data/2026-11/*.js` 与 `assets/2026-11/reports/<slug>/` 提交 PR，核验无误后合入 `main`。
