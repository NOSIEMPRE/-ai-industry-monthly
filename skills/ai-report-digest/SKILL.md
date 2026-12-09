---
name: ai-report-digest
description: Turn any AI institutional report (PDF or web article) or podcast interview into a polished Swiss-editorial Chinese web digest — with extracted original figures, faithful compilation, warm-yellow key highlights (data / conclusions / future predictions), collapsible full text, and domestic insights placed after the compilation. Outputs either a standalone shareable HTML page or publishes directly into the AI Industry Monthly website (`08 机构深度观点`). Also includes a lightweight search CLI for querying already-published reports.
---

# AI 机构观点精编与网页生成 Skill (`ai-report-digest`)

将任意 **AI 机构深度报告（PDF / 网页长文）** 或 **一线播客访谈（Shownotes / 逐字稿）**，快速加工为符合战略中心编辑规范与**瑞士编辑风网页版式**的成品：

- **模式 A（单篇独立网页）**：直接输出单个自包含 `.html` 文件，发给同事或在浏览器中即点即看，自带原图灯箱放大、暖黄荧光笔高亮与折叠完整编译。
- **模式 B（写入月报网站）**：直接将新报告追加到对外融合版月报（`external-2026-11/index.html` 的「08 机构深度观点」对应分组），并可同步写入主站 `trends.js` 与 `reports-index.json`。
- **模式 C（检索已发布报告库）**：用 `scripts/search.py` 快速检索往期已收录的机构观点、核心判断与原图链接。

---

## 一、标准工作流（收到新报告 / 播客时）

### Step 1：获取原文与提取原图
1. **PDF 报告**：提取全文文本，并将有信息增量的图表页或矢量图导出为高分辨率 PNG（优先裁剪掉多余白边），存入 `assets/<slug>/01-*.png` 等清晰命名路径。
   - macOS 无额外依赖可用 `swift` + `PDFKit` 逐页抽取文字并渲染指定图表页；若有 `pymupdf`（`fitz`）可直接按页提取图片。
2. **网页文章**：用 `curl -sL --compressed` 抓取正文与原始图表（PNG/JPG/WEBP/SVG），下载到本地 `assets/<slug>/`，严禁盗链易失效外链或用文字脑补图表。
3. **播客 / 访谈**：获取完整 Shownotes（如 `shownotes.ru`）或逐字稿。

### Step 2：按编辑红线撰写结构化 JSON
对照 [`references/report-schema.json`](references/report-schema.json) 产出 `<slug>.json`，并**严格遵守以下 7 条编辑与版式红线**：

1. **标题保留原味，禁止擅自意译**：
   - 标志性英文报告保留原题（如 `Situational Awareness LP Letter 5`、`How AI Applications Earn Their Premium`、`Welcome to the B2A Economy`、`What comes after AGI?`），**不要**在标题中强加括号中文翻译。
   - 仅当中文翻译极其自然准确时才使用中文标题（如 `2026 年企业 AI 现状`、`2026 年医疗健康 AI 现状`）。
2. **忠实还原，彻底清除过程文字与 AI 味**：
   - 正文直接以原文视角流畅阐述，**严禁**出现第三人称转述套壳（`作者写道：`、`作者认为，`、`信中给出……`、`路演网站开篇写明：`、`Factsheet 写明：`、`XX 原帖在说什么`）。
   - **严禁**出现任何元说明或免责套话（`数字与经过均按原文转述，未另作核实`、`本板块精选……`）。
   - **严禁**出现 OCR 机械图注段落（`图注：原题……浅柱为……来源：报告第 X 页`）。
   - **严禁**使用破折号 `——`（改用逗号、冒号或括号）。
   - **严禁**使用 `不是……而是……` / `并非……而是……` 等 AI 味句式；中文术语规范：`定价锚点`（非 `定价锚`）、`基础模型`（非 `基座`）、`更靠近患者端`（非 `更靠近患者`）。
3. **图文严格对应，统一使用 `图 X：`**：
   - 所有图注统一以 `图 1：`、`图 2：` 开头，**禁止**混用 `Figure 1:`。
   - 每张图必须紧跟在解释该图论点的段落之后穿插呈现，**禁止**把多张图堆在一起形成无文字说明的“图片墙”。
4. **暖黄荧光笔高亮（`**...**`）严格限定 3 类内容**：
   - 只高亮：**① 关键定量数据**、**② 核心结论**、**③ 对未来的预测**。
   - **禁止**高亮举例说明（`例如……`）、过渡句或修辞性比喻。
   - 每 1–2 个段落控制在 1 处精准高亮，避免整段全黄或通篇无高亮。
5. **固定阅读顺序（先原文，后启示）**：
   - 网页渲染顺序固定为：`核心判断 Callout` → `预览图 / 摘要要点` → `完整编译（可折叠，或纯文本直出）` → `对国内相关领域的启示`（**永远放在完整编译之后**）。
6. **播客 / 访谈专属规范（去对话腔 + 清晰分段）**：
   - 每期开头必须加 **1 句简短导语**（`intro`），交代嘉宾身份、当前职务及本期核心议题。
   - **删除**全部时间轴（如 `约 05:03，6 分钟`）、寒暄开场与主持人口水词；去掉 `XX 问：`、`YY 回答：`、`XX 认为/说`。若保留问答结构，直接将问题单列为小标题，下方直接写回答。
   - 删掉寒暄章节后，正文小标题必须从 `1.` 开始连续编号（严禁出现跳过 `1.` 直接从 `2.` 开始的断号）。
   - 严禁把一整节压成一大段密密麻麻的文字；每段控制在 2–3 句（约 80–140 字），逻辑清晰分段。
7. **MECE 分类分组（写入月报 08 板块时）**：
   - `b-模型前沿与长期演进`
   - `b-中国大模型格局`
   - `b-企业应用与商业化`
   - `b-一线深度访谈`

### Step 3：运行脚本生成网页或写入网站

脚本内置**编辑红线自动质检**（自动拦截或警告 `——`、`Figure X:`、`未另作核实`、`并非……而是` 等残留）。

#### 场景 1：生成单篇可分享独立网页（最常用）
```bash
python3 scripts/publish_report.py my-report.json --standalone out/my-report.html
```
生成单个自包含 HTML 文件（可选加 `--embed-images` 将本地 PNG 转 base64 内嵌，发给别人单文件即可离线看图）。

#### 场景 2：写入对外融合版月报网站（`08 机构深度观点`）
```bash
python3 scripts/publish_report.py my-report.json \
  --html external-2026-11/index.html \
  --index external-2026-11/reports-index.json
```
- 自动按 `group` 插入瑞士编辑风横向卡片（图文报告为「左文右图」，纯文本/播客为「左蓝线全宽白卡」），并更新 `<script id="reportData">` 抽屉数据与 `reports-index.json`。
- 如需同步写入主月报 `data/2026-11/part-b/trends.js`，追加 `--trends data/2026-11/part-b/trends.js`（加 `--prepend` 可置顶）。

---

## 二、检索已发布报告库（辅助功能）

当需要查找往期月报中已收录的机构报告、核心判断或原图链接时，直接运行：

```bash
# 列出已收录的机构报告
python3 scripts/search.py list

# 按关键词全文检索（支持中文/英文）
python3 scripts/search.py search "推理"

# 按编号查看某篇报告的完整章节与核心判断
python3 scripts/search.py report B8

# 列出某篇报告的全部原图 URL 与图注
python3 scripts/search.py figures B8
```
默认拉取线上静态索引 `https://nosiempre.github.io/-ai-industry-monthly/external-2026-11/reports-index.json`，也可用 `--source <本地json路径>` 离线查询。
