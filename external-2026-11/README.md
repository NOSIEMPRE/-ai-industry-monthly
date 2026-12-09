# AI 与前沿科技月报 · 对外融合版 & 机构观点 Skill

本仓库包含：
1. **在线静态网站**（GitHub Pages 直接托管）：
   - 完整月报入口：`index.html`（涵盖 01 本月要点 ～ 07 资本格局、08 机构深度观点、09 产业图谱与专题对照）
   - **机构深度观点直达入口**：`reports.html`（或 `index.html#reports`、`index.html?section=reports`），适配钉钉/微信直接点击跳转至「08 机构深度观点」。
2. **团队可复用 Skill**：[`skills/ai-report-digest/`](skills/ai-report-digest/SKILL.md)
   - 将任意新 AI 机构报告（PDF 或网页）按统一规范提取「原图 + 忠实还原核心观点 + 折叠完整编译」，通过 `scripts/append_report.py` 一键写入网站。

## 如何复用 Skill

将 `skills/ai-report-digest/` 复制到你本地工作区的 `.agents/skills/` 目录即可自动加载：

```bash
cp -r skills/ai-report-digest /path/to/your-workspace/.agents/skills/
```

随后直接把新报告链接或 PDF 发给 Agent，说明「用 `ai-report-digest` 收录这篇报告」即可自动产出原图、忠实编译并写入 `index.html`。
