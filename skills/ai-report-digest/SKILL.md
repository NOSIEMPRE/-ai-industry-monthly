---
name: ai-report-digest
description: Compile any AI institutional report (PDF or web article) or podcast interview into a high-signal Chinese digest following strict editorial standards — faithful first-person compilation, interleaved original figures (`图 X：`), strict highlights (key data / conclusions / future predictions only), zero AI-jargon/process notes/em-dashes, and domestic insights placed after the full compilation. Outputs clean Markdown (for Feishu/DingTalk/Notion/WeChat/memos), a standalone shareable Swiss-editorial HTML page, or publishes directly into the AI Industry Monthly website (`08 机构深度观点`). Also includes a lightweight search CLI for querying already-published reports.
---

# AI 机构观点与播客精编 Skill (`ai-report-digest`)

将任意 **AI 机构深度报告（PDF / 网页长文）** 或 **一线播客访谈（Shownotes / 逐字稿）**，按战略中心统一编辑规范快速编译为高质量成品。**不限于做网页**，按场景灵活输出三种形态：

- **形态 A（Markdown / 文档版，默认通用）**：输出干净标准的 `.md` 文档（或直接在对话中输出），可直接粘贴至钉钉文档、飞书、Notion、Word 或公众号排版。
- **形态 B（单篇独立网页）**：通过 `scripts/publish_report.py --standalone` 一键输出单个自包含瑞士编辑风 `.html`（可选 `--embed-images` 内嵌图片），发群里直接浏览器点开，自带暖黄高亮、折叠完整编译与原图灯箱放大。
- **形态 C（写入月报网站）**：通过 `scripts/publish_report.py --html` 直接写入对外融合版月报的「08 机构深度观点」对应分组并同步检索索引。
- **辅助能力（检索往期报告库）**：通过 `scripts/search.py` 检索已发布的机构报告、核心判断与原图链接。

---

## 一、核心编辑规范（7 条红线，所有输出形态通用）

无论输出 Markdown 文档、单篇网页还是月报网站，都必须严格遵守以下标准：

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
   - 从原 PDF（macOS `PDFKit` / `pymupdf`）或原网页（`curl -sL --compressed`）提取真实高清原图，禁止脑补或盗链易失效外链。
   - 所有图注统一以 `图 1：`、`图 2：` 开头，**禁止**混用 `Figure 1:`。
   - 每张图必须紧跟在解释该图论点的段落之后穿插呈现，**禁止**把多张图堆在一起形成无文字说明的“图片墙”。
4. **重点高亮（`**...**`）严格限定 3 类内容**：
   - 只标注：**① 关键定量数据**、**② 核心结论**、**③ 对未来的预测**（Markdown 中为加粗，网页版自动渲染为暖黄荧光笔高亮）。
   - **禁止**高亮举例说明（`例如……`）、过渡句或修辞性比喻。
   - 每 1–2 个段落控制在 1 处精准标注，避免整段全黄或通篇无重点。
5. **固定阅读顺序（先原文，后启示）**：
   - 结构顺序固定为：`核心判断` → `关键要点 / 代表性原图` → `完整编译（图文穿插）` → `对国内相关领域的启示`（**永远放在完整编译之后**）。
6. **播客 / 访谈专属规范（去对话腔 + 清晰分段）**：
   - 每期开头必须加 **1 句简短导语**，交代嘉宾身份、当前职务及本期核心议题。
   - **删除**全部时间轴（如 `约 05:03，6 分钟`）、寒暄开场与主持人口水词；去掉 `XX 问：`、`YY 回答：`、`XX 认为/说`。若保留问答结构，直接将问题单列为小标题，下方直接写回答。
   - 删掉寒暄章节后，正文小标题必须从 `1.` 开始连续编号（严禁出现跳过 `1.` 直接从 `2.` 开始的断号）。
   - 严禁把一整节压成一大段密密麻麻的文字；每段控制在 2–3 句（约 80–140 字），逻辑清晰分段。
7. **MECE 分类分组（收录进月报 08 板块时）**：
   - `b-模型前沿与长期演进` / `b-中国大模型格局` / `b-企业应用与商业化` / `b-一线深度访谈`。

---

## 二、标准工作流

1. **提取原文与原图**：读取用户提供的 PDF / 网页链接 / 播客 Shownotes（如 `shownotes.ru`），导出关键图表至本地 `assets/<slug>/`。
2. **直接产出或生成结构化 JSON**：
   - 若用户只需要**直接看编译稿 / 贴文档**：按上方 7 条规范直接输出 Markdown，或先生成符合 [`references/report-schema.json`](references/report-schema.json) 的 JSON 再用脚本质检并导出。
   - 若需要**一键生成网页或写入月报**：先产出 `<slug>.json`，再运行 `scripts/publish_report.py`（内置 7 条红线自动质检）。

### 常用命令

```bash
# 1. 质检并导出干净的 Markdown 文档版（贴钉钉/飞书/Notion/公众号）
python3 scripts/publish_report.py my-report.json --markdown out/my-report.md

# 2. 质检并生成单篇自包含网页（--embed-images 可把图片内嵌为单文件）
python3 scripts/publish_report.py my-report.json --standalone out/my-report.html --embed-images

# 3. 写入对外融合版月报「08 机构深度观点」并同步检索索引
python3 scripts/publish_report.py my-report.json \
  --html external-2026-11/index.html \
  --index external-2026-11/reports-index.json
```

---

## 三、检索已发布报告库（辅助功能）

```bash
python3 scripts/search.py list
python3 scripts/search.py search "推理"
python3 scripts/search.py report B8
python3 scripts/search.py figures B8
```
默认拉取线上静态索引 `https://nosiempre.github.io/-ai-industry-monthly/external-2026-11/reports-index.json`，也可用 `--source <本地json路径>` 离线查询。
