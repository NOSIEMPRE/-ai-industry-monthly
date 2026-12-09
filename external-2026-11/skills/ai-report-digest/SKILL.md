---
name: ai-report-digest
description: >-
  Extract original charts/figures, faithful core viewpoints, and full verbatim Chinese
  translations from any AI industry report (PDF, URL, or blog post), and publish them
  directly into the 「08 机构深度观点」 section of the static web report. Use when the
  user shares a new AI report link or PDF and wants to add its "charts + viewpoints +
  faithful translation" to the website.
---

# AI 机构报告观点与原图入库 Skill（ai-report-digest）

本 Skill 将「新 AI 报告（PDF / 网页）→ 原图提取 + 忠实还原原文观点 + 折叠完整编译 → 自动写入静态网站」固化为标准流程，方便团队成员直接复用。

---

## 一、核心内容原则（务必遵守）

1. **标题还原原文**：直接使用原报告标题（外文标志性报告直接保留英文原题，如 `Welcome to the B2A Economy`、`How AI Applications Earn Their Premium`；仅当中文直译准确自然时使用中文，如 `2026 年企业 AI 现状`）。禁止在标题中加括号夹注或自造抽象标题。
2. **图 + 观点尽量还原原文**：
   - **原图优先**：优先提取原报告最具数据价值的图表（柱状图、折线图、结构表），保存到 `assets/reports/<slug>/` 目录，严禁重绘或编造数据。
   - **忠实编译**：完整译文严格按原文结构与段落顺序逐段编译，图表就近插在对应段落之间，并保留原始数据口径与引用来源。
3. **去 AI 味 Wording 规范**：
   - 禁用「不是……而是……」「并非……而是……」等防御句式，直接正面陈述事实与判断；
   - 禁用生硬压缩词（如「定价锚」应写「定价锚点」，「基座」应写「基础模型」）；
   - 关键短语可用 `**核心短语**` 标注（脚本会自动渲染为浅蓝底深墨加粗 `.kw-hl`，每段仅高亮 1–2 处）。
4. **版式克制与封面选图**：
   - 卡片预览封面仅对**高对比度大数据柱状图/折线图**使用原图封面（`useImageCover: true`）；
   - 文字密集表格或竖版截图改用瑞士蓝渐变排版封面（`useImageCover: false`），所有原图完整保留在点击展开的右侧抽屉及折叠全文中。

---

## 二、标准执行流程

1. **读取输入报告**：解析用户提供的 PDF 或网页 URL，提取元信息（机构名、发布日期、原报告标题、原文链接）。
2. **提取原图**：将高价值图表保存至 `assets/reports/<slug>/01-xxx.png`（单文件清晰命名，配 10–35 字正式中文图注）。
3. **生成结构化 JSON**：按下方 Schema 写入临时 JSON 文件（如 `new_report.json`）：
   ```json
   {
     "id": "b10",
     "code": "B10",
     "group": "b-企业应用与商业化",
     "cluster": "企业级与商业化",
     "org": "机构名 · 2026.12",
     "publishDate": "2026-12-09",
     "title": "原报告标题",
     "reportUrl": "https://...",
     "verdictHtml": "一句核心研判，<mark>高亮最关键结论</mark>。",
     "quote": "完整 2–3 句核心研判（用于抽屉顶部引述框）。",
     "useImageCover": true,
     "meshCover": {
       "style": "mesh-us-1",
       "kicker": "ORG · 分类",
       "headline": "原报告标题",
       "sub": "3 个关键词要点"
     },
     "figures": [
       { "src": "assets/reports/<slug>/01-chart.png", "caption": "中文图题" }
     ],
     "chinaContext": [
       { "label": "启示维度", "points": ["具体要点 1", "具体要点 2"] }
     ],
     "sections": [
       {
         "heading": "原文章节标题",
         "blocks": [
           { "type": "p", "text": "正文段落，可用 **加粗高亮**。" },
           { "type": "bullet", "text": "要点条目。" },
           { "type": "figure", "figIndex": 0 }
         ]
       }
     ]
   }
   ```
   - `group` 可选值：`b-企业应用与商业化` / `b-前沿路径与中国格局` / `b-资本路演与深度播客`。
4. **一键写入静态网站**：
   ```bash
   python3 skills/ai-report-digest/scripts/append_report.py new_report.json index.html
   ```
5. **发布上线**：提交并推送至 GitHub Pages 仓库，分享直达链接：`https://<user>.github.io/<repo>/reports.html`。
