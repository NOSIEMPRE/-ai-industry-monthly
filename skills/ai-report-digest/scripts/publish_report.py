#!/usr/bin/env python3
"""
ai-report-digest publishing & formatting CLI.

Usage:
  # 1. Generate a standalone Swiss-editorial HTML page (single shareable file):
  python3 publish_report.py report.json --standalone out/report.html [--embed-images]

  # 2. Publish/update directly into the merged monthly HTML + public search index:
  python3 publish_report.py report.json \
    --html external-2026-11/index.html \
    --index external-2026-11/reports-index.json

  # 3. Also sync into main monthly report trends.js:
  python3 publish_report.py report.json \
    --trends data/2026-11/part-b/trends.js [--prepend]
"""

import argparse
import base64
import html
import json
import mimetypes
import os
import re
import sys
from pathlib import Path

FORBIDDEN_PATTERNS = [
    (r"——", "发现破折号「——」，请改用逗号、冒号或括号"),
    (r"未另作核实|按原文转述|原帖在说什么|路演网站开篇写明|Factsheet\s*写明", "发现过程文字或免责套话"),
    (r"作者写道|作者认为|信中给出|报告指出[：:]", "发现第三人称转述套壳，请直接忠实还原原文视角"),
    (r"图注[：:]\s*原题", "发现 OCR 机械图注段落，请删除"),
    (r"并非.{1,24}而是|不是.{1,24}而是", "发现「并非/不是……而是……」AI 味句式"),
    (r"定价锚(?!点)", "术语请用「定价锚点」而非「定价锚」"),
    (r"更靠近患者(?!端)", "术语请用「更靠近患者端」而非「更靠近患者」"),
]


def esc(text: str) -> str:
    return html.escape(str(text or ""), quote=True)


def render_inline(text: str) -> str:
    """Convert **...** to warm-yellow .kw-hl mark; escape everything else safely."""
    safe = esc(text)
    return re.sub(r"\*\*(.+?)\*\*", r'<mark class="kw-hl">\1</mark>', safe)


def strip_md(text: str) -> str:
    return re.sub(r"\*\*(.+?)\*\*", r"\1", str(text or ""))


def resolve_img_src(src: str, base_dir: Path, embed: bool) -> str:
    if not embed or not src or src.startswith(("http://", "https://", "data:")):
        return src
    cand = (base_dir / src).resolve()
    if not cand.exists():
        # Try relative to CWD
        cand = Path(src).resolve()
    if not cand.exists():
        print(f"[WARN] 图片未找到，保留原路径: {src}", file=sys.stderr)
        return src
    mime, _ = mimetypes.guess_type(str(cand))
    mime = mime or "image/png"
    b64 = base64.b64encode(cand.read_bytes()).decode("ascii")
    return f"data:{mime};base64,{b64}"


def lint_report(data: dict) -> list:
    warnings = []
    texts = [
        ("title", data.get("title", "")),
        ("core", data.get("core", "")),
        ("previewHighlight", data.get("previewHighlight", "")),
    ]
    for i, b in enumerate(data.get("summaryBullets") or []):
        texts.append((f"summaryBullets[{i}]", b))
    for i, sec in enumerate(data.get("sections") or []):
        texts.append((f"sections[{i}].heading", sec.get("heading", "")))
        for j, p in enumerate(sec.get("paragraphs") or []):
            texts.append((f"sections[{i}].paragraphs[{j}]", p))
        for j, f in enumerate(sec.get("figures") or []):
            cap = f.get("caption", "")
            texts.append((f"sections[{i}].figures[{j}].caption", cap))
            if re.search(r"\bFigure\s+\d+", cap, re.I):
                warnings.append(f"sections[{i}].figures[{j}]: 图注请统一使用「图 X：」而非 Figure X")
    for i, ep in enumerate(data.get("episodes") or []):
        if not ep.get("intro"):
            warnings.append(f"episodes[{i}]: 缺少开头嘉宾与议题导语 (intro)")
        texts.append((f"episodes[{i}].intro", ep.get("intro", "")))
        texts.append((f"episodes[{i}].core", ep.get("core", "")))
        for j, b in enumerate(ep.get("bullets") or []):
            texts.append((f"episodes[{i}].bullets[{j}]", b))
        ep_secs = ep.get("sections") or []
        if ep_secs:
            first_h = ep_secs[0].get("heading", "").strip()
            if re.match(r"^[2-9]\.", first_h):
                warnings.append(f"episodes[{i}]: 章节编号断号，首节为「{first_h}」，应从「1.」开始")
        for j, sec in enumerate(ep_secs):
            texts.append((f"episodes[{i}].sections[{j}].heading", sec.get("heading", "")))
            for k, p in enumerate(sec.get("paragraphs") or []):
                texts.append((f"episodes[{i}].sections[{j}].paragraphs[{k}]", p))
                if re.search(r"约\s*\d{1,2}:\d{2}", p):
                    warnings.append(f"episodes[{i}].sections[{j}].paragraphs[{k}]: 发现时间轴残留")
    cc = data.get("chinaContext") or {}
    for i, pt in enumerate(cc.get("points") or []):
        texts.append((f"chinaContext.points[{i}]", pt))

    pf = data.get("previewFigure") or {}
    if pf.get("caption") and re.search(r"\bFigure\s+\d+", pf["caption"], re.I):
        warnings.append("previewFigure.caption: 图注请统一使用「图 X：」而非 Figure X")

    for loc, txt in texts:
        if not txt:
            continue
        for pat, msg in FORBIDDEN_PATTERNS:
            if re.search(pat, txt):
                warnings.append(f"{loc}: {msg}")
    return warnings


def count_figures(data: dict) -> int:
    seen = set()
    for sec in data.get("sections") or []:
        for fig in sec.get("figures") or []:
            if fig.get("src"):
                seen.add(fig["src"])
    if not seen and (data.get("previewFigure") or {}).get("src"):
        seen.add(data["previewFigure"]["src"])
    return len(seen)


def render_figure_html(fig: dict, base_dir: Path, embed: bool) -> str:
    src = resolve_img_src(fig.get("src", ""), base_dir, embed)
    cap = esc(fig.get("caption", ""))
    return (
        '<figure class="dr-fig">'
        f'<img src="{esc(src)}" alt="{cap}" loading="lazy" onclick="openLightbox(this.src, this.alt)">'
        f'<figcaption>{cap}</figcaption>'
        "</figure>"
    )


def render_body_html(data: dict, base_dir: Path, embed: bool = False, foldable: bool = True) -> str:
    parts = []
    # 1. Core judgment callout
    if data.get("core"):
        parts.append(f'<div class="dr-core">{render_inline(data["core"])}</div>')

    # 2. Preview figure (if any and not duplicated right away)
    pf = data.get("previewFigure")
    if pf and pf.get("src"):
        parts.append(render_figure_html(pf, base_dir, embed))

    # 3. Summary bullets (optional)
    bullets = data.get("summaryBullets") or []
    if bullets:
        li_html = "".join(f"<li>{render_inline(b)}</li>" for b in bullets)
        parts.append(f'<ul class="dr-bullets">{li_html}</ul>')

    # 4. Full compilation (sections OR podcast episodes)
    episodes = data.get("episodes") or []
    sections = data.get("sections") or []

    if episodes:
        for ep in episodes:
            ep_title = esc(ep.get("title", ""))
            ep_inner = []
            if ep.get("intro"):
                ep_inner.append(f'<p class="dr-ep-intro">{render_inline(ep["intro"])}</p>')
            if ep.get("core"):
                ep_inner.append(f'<div class="dr-core">{render_inline(ep["core"])}</div>')
            if ep.get("bullets"):
                bli = "".join(f"<li>{render_inline(b)}</li>" for b in ep["bullets"])
                ep_inner.append(f'<ul class="dr-bullets">{bli}</ul>')
            for sec in ep.get("sections") or []:
                if sec.get("heading"):
                    ep_inner.append(f'<h4>{esc(sec["heading"])}</h4>')
                for p in sec.get("paragraphs") or []:
                    ep_inner.append(f"<p>{render_inline(p)}</p>")
            body_inner = "".join(ep_inner)
            parts.append(
                '<details class="dr-fold">'
                f'<summary><span>{ep_title}</span><span class="dr-fold-tip">展开详情</span></summary>'
                f'<div class="dr-fold-body">{body_inner}</div>'
                "</details>"
            )
    elif sections:
        sec_blocks = []
        for sec in sections:
            if sec.get("heading"):
                sec_blocks.append(f'<h4>{esc(sec["heading"])}</h4>')
            figs_by_idx = {}
            tail_figs = []
            for fig in sec.get("figures") or []:
                ap = fig.get("afterParagraph")
                if isinstance(ap, int) and ap >= 0:
                    figs_by_idx.setdefault(ap, []).append(fig)
                else:
                    tail_figs.append(fig)
            paras = sec.get("paragraphs") or []
            for idx, p in enumerate(paras):
                sec_blocks.append(f"<p>{render_inline(p)}</p>")
                for fig in figs_by_idx.get(idx, []):
                    sec_blocks.append(render_figure_html(fig, base_dir, embed))
            for idx, flist in sorted(figs_by_idx.items()):
                if idx >= len(paras):
                    for fig in flist:
                        sec_blocks.append(render_figure_html(fig, base_dir, embed))
            for fig in tail_figs:
                sec_blocks.append(render_figure_html(fig, base_dir, embed))
        sec_html = "".join(sec_blocks)
        if foldable:
            fig_cnt = count_figures(data)
            label = f"展开完整编译（含 {fig_cnt} 张原图）" if fig_cnt else "展开完整编译"
            parts.append(
                '<details class="dr-fold" open>'
                f'<summary><span>{label}</span><span class="dr-fold-tip">收起 / 展开</span></summary>'
                f'<div class="dr-fold-body">{sec_html}</div>'
                "</details>"
            )
        else:
            parts.append(f'<div class="dr-fold-body">{sec_html}</div>')

    # 5. China context ALWAYS AFTER full compilation
    cc = data.get("chinaContext") or {}
    cc_pts = cc.get("points") or []
    if cc_pts:
        cc_title = esc(cc.get("title") or "对国内相关领域的启示")
        cc_li = "".join(f"<li>{render_inline(pt)}</li>" for pt in cc_pts)
        parts.append(
            '<div class="dr-cc-box">'
            f'<div class="dr-cc-title">{cc_title}</div>'
            f"<ul>{cc_li}</ul>"
            "</div>"
        )

    return "\n".join(parts)


STANDALONE_CSS = """
:root{
  --paper:#FAFAF8;--surface:#FFFFFF;--ink:#14161B;--ink-2:#3C4250;--muted:#6E7687;
  --hair:#E5E7EB;--cobalt:#1D4ED8;--cobalt-soft:rgba(29,78,216,.07);
}
*{box-sizing:border-box}
body{
  margin:0;background:var(--paper);color:var(--ink);
  font-family:"Noto Sans SC","PingFang SC",-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;
  line-height:1.82;-webkit-font-smoothing:antialiased;
}
.wrap{max-width:860px;margin:0 auto;padding:48px 24px 88px}
.top-meta{display:flex;flex-wrap:wrap;align-items:center;gap:10px;font-size:13px;color:var(--muted);margin-bottom:14px}
.tag{display:inline-block;padding:3px 10px;border-radius:4px;background:var(--cobalt-soft);color:var(--cobalt);font-weight:600;font-size:12px}
.mono{font-family:ui-monospace,"SFMono-Regular",Menlo,monospace}
h1{
  font-family:"Noto Serif SC","Songti SC",Georgia,serif;
  font-size:32px;line-height:1.28;margin:0 0 18px;letter-spacing:-.01em;color:var(--ink);
}
.src-link{font-size:13px;color:var(--cobalt);text-decoration:none;border-bottom:1px solid rgba(29,78,216,.3)}
.src-link:hover{border-bottom-color:var(--cobalt)}
.card{
  background:var(--surface);border:1px solid var(--hair);border-radius:12px;
  padding:32px 36px;margin-top:24px;box-shadow:0 2px 12px rgba(20,22,27,.03);
}
.dr-core{
  border-left:3.5px solid var(--cobalt);background:#F5F8FF;
  padding:16px 20px;border-radius:0 8px 8px 0;font-size:15.5px;color:var(--ink);margin:0 0 24px;
}
.dr-ep-intro{font-size:14.5px;color:var(--ink-2);background:#F7F8FA;padding:12px 16px;border-radius:8px;margin:0 0 18px}
.dr-bullets{margin:0 0 24px;padding-left:20px;color:var(--ink-2)}
.dr-bullets li{margin:8px 0}
.dr-rich mark.kw-hl, .kw-hl{
  background:linear-gradient(180deg,transparent 46%,rgba(250,204,21,.38) 46%,rgba(250,204,21,.38) 94%,transparent 94%) !important;
  color:#14161B;font-weight:700;padding:0 3px;border-radius:2px;
  -webkit-box-decoration-break:clone;box-decoration-break:clone;
}
.dr-fig{margin:22px 0;text-align:center}
.dr-fig img{
  max-width:100%;height:auto;border:1px solid var(--hair);border-radius:8px;
  cursor:zoom-in;background:#fff;box-shadow:0 2px 8px rgba(0,0,0,.04);
}
.dr-fig figcaption{margin-top:8px;font-size:12.5px;color:var(--muted);line-height:1.5}
.dr-fold{border:1px solid var(--hair);border-radius:10px;margin:20px 0;background:#fff;overflow:hidden}
.dr-fold summary{
  list-style:none;cursor:pointer;padding:14px 18px;background:#F8FAFC;
  display:flex;justify-content:space-between;align-items:center;
  font-weight:600;color:var(--ink);font-size:15px;border-bottom:1px solid transparent;
}
.dr-fold[open] summary{border-bottom-color:var(--hair)}
.dr-fold summary::-webkit-details-marker{display:none}
.dr-fold-tip{font-size:12px;color:var(--cobalt);font-weight:500}
.dr-fold-body{padding:20px 24px}
.dr-fold-body h4{font-size:17px;margin:26px 0 12px;color:var(--ink);font-weight:700}
.dr-fold-body h4:first-child{margin-top:4px}
.dr-fold-body p{margin:0 0 15px;font-size:15px;color:var(--ink-2)}
.dr-cc-box{
  margin-top:28px;padding:20px 24px;border-radius:10px;
  background:#F8FAFF;border:1px solid rgba(29,78,216,.18);
}
.dr-cc-title{font-size:15px;font-weight:700;color:var(--cobalt);margin-bottom:10px}
.dr-cc-box ul{margin:0;padding-left:20px;color:var(--ink-2);font-size:14.5px}
.dr-cc-box li{margin:8px 0}
.lb{
  position:fixed;inset:0;background:rgba(15,18,24,.88);display:none;
  align-items:center;justify-content:center;flex-direction:column;padding:24px;z-index:999;cursor:zoom-out;
}
.lb.open{display:flex}
.lb img{max-width:94vw;max-height:84vh;border-radius:8px;background:#fff}
.lb p{color:#E5E7EB;font-size:13px;margin-top:12px;max-width:80vw;text-align:center}
@media(max-width:640px){.wrap{padding:24px 14px 64px}.card{padding:20px 18px}h1{font-size:24px}}
"""


def write_standalone(data: dict, out_path: Path, base_dir: Path, embed: bool) -> None:
    body = render_body_html(data, base_dir, embed=embed, foldable=True)
    title = esc(data.get("title", "AI 机构观点精编"))
    tag = esc(data.get("tag", "机构观点"))
    org = esc(data.get("org", ""))
    date_label = esc(data.get("dateLabel") or data.get("date", ""))
    src_url = data.get("sourceUrl", "")
    src_html = f'<a class="src-link" href="{esc(src_url)}" target="_blank" rel="noopener">查看原文 ↗</a>' if src_url else ""

    html_doc = f"""<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{title} · AI 机构观点精编</title>
<style>{STANDALONE_CSS}</style>
</head>
<body>
<main class="wrap">
  <div class="top-meta">
    <span class="tag">{tag}</span>
    <span class="mono">{org} · {date_label}</span>
    {src_html}
  </div>
  <h1>{title}</h1>
  <article class="card dr-rich">
    {body}
  </article>
</main>
<div class="lb" id="lb" onclick="this.classList.remove('open')">
  <img id="lb-img" src="" alt="">
  <p id="lb-cap"></p>
</div>
<script>
function openLightbox(src, alt){{
  document.getElementById('lb-img').src = src;
  document.getElementById('lb-cap').textContent = alt || '';
  document.getElementById('lb').classList.add('open');
}}
</script>
</body>
</html>
"""
    out_path.parent.mkdir(parents=True, exist_ok=True)
    out_path.write_text(html_doc, encoding="utf-8")
    print(f"[OK] 已生成独立精编网页: {out_path}")


def build_card_html(data: dict) -> str:
    rid = str(data.get("id", "B99")).lower()
    eid = f"ev-partb-{rid}"
    title = esc(data.get("title", ""))
    org = esc(data.get("org", ""))
    date_label = esc(data.get("dateLabel") or data.get("date", ""))
    tag = esc(data.get("tag", "机构观点"))
    summary_plain = esc(strip_md(data.get("core", "")))
    verdict_raw = data.get("previewHighlight") or render_inline(data.get("core", ""))
    if "<mark" not in verdict_raw:
        verdict_html = render_inline(verdict_raw)
    else:
        verdict_html = verdict_raw

    pf = data.get("previewFigure")
    fig_cnt = count_figures(data)
    ep_cnt = len(data.get("episodes") or [])

    if pf and pf.get("src"):
        foot_badge = f"含 {fig_cnt} 张原图 · 完整编译" if fig_cnt else "完整编译"
        cap = esc(pf.get("caption", ""))
        src = esc(pf["src"])
        return (
            f'<div class="b-row tl-card rv" data-eid="{eid}" '
            f'data-search="{title} {org} {date_label} {tag} {summary_plain}" role="button" tabindex="0">\n'
            '<div class="b-row-main">\n'
            '<div>\n'
            f'<div class="b-meta"><span class="b-tag">{tag}</span><span class="mono">{org} · {date_label}</span></div>\n'
            f'<h4 class="b-title serif" style="margin-top:8px">{title}</h4>\n'
            '</div>\n'
            f'<p class="b-verdict">{verdict_html}</p>\n'
            '<div class="b-foot">\n'
            f'<span class="cg-img-cnt">{foot_badge}</span>\n'
            '<span class="tl-open mono">阅读详情 ↗</span>\n'
            '</div>\n'
            '</div>\n'
            f'<div class="b-row-fig"><img alt="{cap}" loading="lazy" src="{src}"/><span class="b-row-cap">{cap}</span></div>\n'
            '</div>'
        )
    else:
        foot_badge = f"精选 {ep_cnt} 期访谈 · 完整编译" if ep_cnt else "全文深度编译"
        return (
            f'<div class="b-row is-text tl-card rv" data-eid="{eid}" '
            f'data-search="{title} {org} {date_label} {tag} {summary_plain}" role="button" tabindex="0">\n'
            '<div class="b-row-main">\n'
            '<div>\n'
            f'<div class="b-meta"><span class="b-tag">{tag}</span><span class="mono">{org} · {date_label}</span></div>\n'
            f'<h4 class="b-title serif" style="margin-top:8px">{title}</h4>\n'
            '</div>\n'
            f'<p class="b-verdict">{verdict_html}</p>\n'
            '<div class="b-foot">\n'
            f'<span class="cg-img-cnt">{foot_badge}</span>\n'
            '<span class="tl-open mono">阅读详情 ↗</span>\n'
            '</div>\n'
            '</div>\n'
            '</div>'
        )


def publish_to_merged_html(data: dict, html_path: Path, base_dir: Path, prepend: bool = False) -> None:
    try:
        from bs4 import BeautifulSoup
    except ImportError:
        sys.exit("[ERROR] 写入合并版 HTML 需要安装 beautifulsoup4 (pip install beautifulsoup4)")

    raw = html_path.read_text(encoding="utf-8")
    soup = BeautifulSoup(raw, "html.parser")

    rid = str(data.get("id", "B99"))
    eid = f"ev-partb-{rid.lower()}"
    group_id = data.get("group", "b-模型前沿与长期演进")

    # 1. Update or insert card in matching sublayer-block
    existing_card = soup.find("div", attrs={"data-eid": eid})
    new_card = BeautifulSoup(build_card_html(data), "html.parser").find("div")
    if existing_card:
        existing_card.replace_with(new_card)
        action = "更新"
    else:
        head = soup.find("div", id=group_id)
        if not head:
            sys.exit(f"[ERROR] 未在 {html_path} 中找到分组 id={group_id}")
        stack = head.find_next_sibling("div", class_="b-stack")
        if not stack:
            sys.exit(f"[ERROR] 分组 {group_id} 下未找到 .b-stack 容器")
        if prepend and stack.contents:
            stack.insert(0, new_card)
        else:
            stack.append(new_card)
        action = "新增"

    # 2. Update <script id="reportData" type="application/json">
    script_tag = soup.find("script", id="reportData")
    if not script_tag or not script_tag.string:
        sys.exit(f"[ERROR] 未找到 <script id=\"reportData\">")
    events = json.loads(script_tag.string)

    rich_html = f'<div class="dr-rich">{render_body_html(data, base_dir, embed=False, foldable=True)}</div>'
    ev_obj = {
        "eid": eid,
        "date": data.get("date", ""),
        "title": f'{data.get("title", "")}（{data.get("org", "")} · {data.get("dateLabel") or data.get("date", "")}）',
        "summary": strip_md(data.get("core", "")),
        "layer": "全球",
        "region": "global",
        "topic": f'{rid} · {data.get("org", "")} · {data.get("dateLabel") or data.get("date", "")}',
        "richHtml": rich_html,
        "articles": [
            {
                "id": eid,
                "date": data.get("date", ""),
                "title": data.get("title", ""),
                "section": data.get("tag", "机构观点"),
                "url": data.get("sourceUrl", ""),
                "body": strip_md(data.get("core", "")),
            }
        ],
    }

    replaced = False
    for i, ev in enumerate(events):
        if ev.get("eid") == eid:
            events[i] = ev_obj
            replaced = True
            break
    if not replaced:
        events.append(ev_obj)

    script_tag.string = json.dumps(events, ensure_ascii=False)
    html_path.write_text(str(soup), encoding="utf-8")
    print(f"[OK] 已{action}卡片与抽屉数据 ({eid}) -> {html_path}")


def publish_to_index(data: dict, index_path: Path) -> None:
    if index_path.exists():
        idx = json.loads(index_path.read_text(encoding="utf-8"))
    else:
        idx = {"issue": "2026-11", "reports": []}

    rid = str(data.get("id", "B99"))
    figs = []
    for sec in data.get("sections") or []:
        for f in sec.get("figures") or []:
            figs.append({"src": f.get("src", ""), "caption": f.get("caption", "")})

    org_label = f'{data.get("org", "")} · {data.get("dateLabel") or data.get("date", "")}'.strip(" ·")
    entry = {
        "id": rid.lower(),
        "code": rid.upper(),
        "cluster": data.get("group", ""),
        "org": org_label,
        "publishDate": data.get("date", ""),
        "title": data.get("title", ""),
        "reportUrl": data.get("sourceUrl", ""),
        "quote": strip_md(data.get("core", "")),
        "figures": figs,
        "sections": [
            {
                "heading": s.get("heading", ""),
                "text": "\n".join(strip_md(p) for p in (s.get("paragraphs") or [])),
            }
            for s in (data.get("sections") or [])
        ],
        "chinaContext": [strip_md(p) for p in ((data.get("chinaContext") or {}).get("points") or [])],
    }

    reports = idx.setdefault("reports", [])
    for i, r in enumerate(reports):
        if str(r.get("id", "")).lower() == rid.lower() or str(r.get("code", "")).lower() == rid.lower():
            reports[i] = entry
            break
    else:
        reports.append(entry)
    idx["count"] = len(reports)

    index_path.parent.mkdir(parents=True, exist_ok=True)
    index_path.write_text(json.dumps(idx, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"[OK] 已同步索引 ({rid}) -> {index_path}")


def write_markdown(data: dict, out_path: Path) -> None:
    lines = []
    title = data.get("title", "AI 机构观点精编")
    org = data.get("org", "")
    date_label = data.get("dateLabel") or data.get("date", "")
    tag = data.get("tag", "")
    src_url = data.get("sourceUrl", "")

    lines.append(f"# {title}\n")
    meta = " · ".join(x for x in [tag, org, date_label] if x)
    if src_url:
        meta = f"{meta} | [原文链接]({src_url})" if meta else f"[原文链接]({src_url})"
    if meta:
        lines.append(f"> {meta}\n")

    if data.get("core"):
        lines.append("## 核心判断\n")
        lines.append(f"{data['core']}\n")

    pf = data.get("previewFigure")
    if pf and pf.get("src"):
        cap = pf.get("caption", "")
        lines.append(f"![{cap}]({pf['src']})")
        if cap:
            lines.append(f"*{cap}*\n")

    bullets = data.get("summaryBullets") or []
    if bullets:
        lines.append("## 核心要点\n")
        for b in bullets:
            lines.append(f"- {b}")
        lines.append("")

    episodes = data.get("episodes") or []
    sections = data.get("sections") or []
    if episodes:
        lines.append("## 完整编译\n")
        for ep in episodes:
            if ep.get("title"):
                lines.append(f"### {ep['title']}\n")
            if ep.get("intro"):
                lines.append(f"*{ep['intro']}*\n")
            if ep.get("core"):
                lines.append(f"> {ep['core']}\n")
            for b in ep.get("bullets") or []:
                lines.append(f"- {b}")
            if ep.get("bullets"):
                lines.append("")
            for sec in ep.get("sections") or []:
                if sec.get("heading"):
                    lines.append(f"#### {sec['heading']}\n")
                for p in sec.get("paragraphs") or []:
                    lines.append(f"{p}\n")
    elif sections:
        lines.append("## 完整编译\n")
        for sec in sections:
            if sec.get("heading"):
                lines.append(f"### {sec['heading']}\n")
            figs_by_idx = {}
            tail_figs = []
            for fig in sec.get("figures") or []:
                ap = fig.get("afterParagraph")
                if isinstance(ap, int) and ap >= 0:
                    figs_by_idx.setdefault(ap, []).append(fig)
                else:
                    tail_figs.append(fig)
            paras = sec.get("paragraphs") or []
            for idx, p in enumerate(paras):
                lines.append(f"{p}\n")
                for fig in figs_by_idx.get(idx, []):
                    cap = fig.get("caption", "")
                    lines.append(f"![{cap}]({fig.get('src', '')})")
                    if cap:
                        lines.append(f"*{cap}*\n")
            for idx, flist in sorted(figs_by_idx.items()):
                if idx >= len(paras):
                    for fig in flist:
                        cap = fig.get("caption", "")
                        lines.append(f"![{cap}]({fig.get('src', '')})")
                        if cap:
                            lines.append(f"*{cap}*\n")
            for fig in tail_figs:
                cap = fig.get("caption", "")
                lines.append(f"![{cap}]({fig.get('src', '')})")
                if cap:
                    lines.append(f"*{cap}*\n")

    cc = data.get("chinaContext") or {}
    cc_pts = cc.get("points") or []
    if cc_pts:
        lines.append(f"## {cc.get('title') or '对国内相关领域的启示'}\n")
        for pt in cc_pts:
            lines.append(f"- {pt}")
        lines.append("")

    out_path.parent.mkdir(parents=True, exist_ok=True)
    out_path.write_text("\n".join(lines).strip() + "\n", encoding="utf-8")
    print(f"[OK] 已生成 Markdown 精编文档: {out_path}")


def main() -> None:
    ap = argparse.ArgumentParser(description="将结构化 AI 机构报告 JSON 质检并导出为 Markdown、独立网页或写入月报站点")
    ap.add_argument("input_json", help="报告 JSON 文件路径（参考 references/report-schema.json）")
    ap.add_argument("--markdown", help="输出标准 Markdown 精编文档路径（适配钉钉/飞书/Notion/公众号）")
    ap.add_argument("--standalone", help="输出单篇自包含 HTML 路径")
    ap.add_argument("--embed-images", action="store_true", help="将本地图片转 base64 内嵌进独立 HTML")
    ap.add_argument("--html", help="写入对外融合版月报 HTML（如 external-2026-11/index.html）")
    ap.add_argument("--index", help="同步写入 reports-index.json")
    ap.add_argument("--prepend", action="store_true", help="插入分组最前面")
    ap.add_argument("--strict", action="store_true", help="若命中编辑红线警告则中止退出")
    args = ap.parse_args()

    in_path = Path(args.input_json).resolve()
    data = json.loads(in_path.read_text(encoding="utf-8"))

    warnings = lint_report(data)
    if warnings:
        print(f"[LINT] 检测到 {len(warnings)} 条编辑规范提示:", file=sys.stderr)
        for w in warnings:
            print(f"  - {w}", file=sys.stderr)
        if args.strict:
            sys.exit(2)
    else:
        print("[LINT] 编辑红线质检通过（0 警告）")

    if not any([args.markdown, args.standalone, args.html, args.index]):
        ap.print_help()
        sys.exit(1)

    if args.markdown:
        write_markdown(data, Path(args.markdown))
    if args.standalone:
        write_standalone(data, Path(args.standalone), in_path.parent, embed=args.embed_images)
    if args.html:
        publish_to_merged_html(data, Path(args.html), in_path.parent, prepend=args.prepend)
    if args.index:
        publish_to_index(data, Path(args.index))


if __name__ == "__main__":
    main()
