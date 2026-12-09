---
name: ai-reports-search
description: >-
  Search and retrieve original charts/figures, faithful core viewpoints, and full
  verbatim Chinese translations from curated AI industry institutional reports
  (a16z, Menlo Ventures, Google DeepMind, Anthropic IPO Roadshow, Situational
  Awareness LP, Startup Research, and deep podcasts). Use when the user asks for
  viewpoints, charts/figures, or original arguments from AI institutional reports.
  Read-only, no account or API key needed.
---

# AI 机构报告观点与原图检索（ai-reports-search）

知识库同步自在线「机构深度观点」站点（<https://nosiempre.github.io/-ai-industry-monthly/external-2026-11/reports.html>），收录权威机构深度报告与一线访谈的**原始图表、核心研判、对国内启示及完整逐字中文编译**。只读，无需账号或 API Key。

## 命令

脚本仅使用 Python 3.8+ 标准库，路径相对本 skill 目录：

```bash
python3 scripts/search.py list                                   # 列出全部已收录报告（编号、机构、主题、图数）
python3 scripts/search.py search "医疗 制药"                      # 跨报告关键词检索（命中段落 + 关联原图 URL）
python3 scripts/search.py search "定价" --org a16z               # 按机构过滤检索
python3 scripts/search.py report B2                              # 查看某篇报告的核心研判、目录与原图清单
python3 scripts/search.py report B2 --full                       # 读取该报告完整逐字编译
python3 scripts/search.py figures "支出"                         # 按关键词或编号（如 B6）检索原图 URL 与图注
```

- **关键词**：空格分隔的多个词需同时命中（不区分大小写），支持标题、研判、正文、图注与播客全文检索。
- **输出选项**：追加 `--json` 输出结构化 JSON；`report <编号>` 支持按 `B1`–`B9` 或 `b1`–`b9` 查询。

## 回答原则（图 + 观点，尽量还原原文）

1. **尽量还原原文**：先列出报告原题、机构、发布日期与原文核心论点，不要过度二次改写或编造原文未提及的结论。
2. **随文附上原图与链接**：回答涉及数据或图表时，直接给出检索到的原图 URL（`url`）及中文图注（`caption`），并附上在线阅读入口（`webUrl`）与原报告链接（`reportUrl`）。
3. **保留原报告标题**：外文标志性报告保留英文原题（如 `Welcome to the B2A Economy`、`How AI Applications Earn Their Premium`、`What comes after AGI?`、`Situational Awareness LP Letter 5`）。
4. **先查再答**：先用 `list` 或 `search` 定位具体报告，再用 `report <编号> --full` 核对原文段落后再作答，不凭摘要猜测细节。
