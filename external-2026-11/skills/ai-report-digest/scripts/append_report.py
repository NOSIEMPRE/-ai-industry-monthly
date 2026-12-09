#!/usr/bin/env python3
"""
Append a structured AI report JSON into Section 08 (机构深度观点) of index.html.
Usage:
  python3 skills/ai-report-digest/scripts/append_report.py <report.json> [index.html]
"""
import html as html_lib
import json
import re
import sys
from urllib.parse import urlparse
from bs4 import BeautifulSoup


def render_inline(text):
    s = html_lib.escape(str(text or ""))
    s = re.sub(r'\*\*([^*]+?)\*\*', r'<mark class="kw-hl">\1</mark>', s)
    s = re.sub(r'\[([^\]]+)\]\((https?://[^\s)]+)\)', r'<a class="src" href="\2" target="_blank" rel="noopener noreferrer">\1</a>', s)
    s = re.sub(r'`([^`]+?)`', r'<code>\1</code>', s)
    return s


def render_blocks(blocks, figs):
    out, in_ul = [], False
    for blk in blocks:
        bt = blk.get("type")
        if bt == "bullet" and blk.get("text"):
            if not in_ul:
                out.append("<ul>")
                in_ul = True
            out.append(f"<li>{render_inline(blk['text'])}</li>")
            continue
        if in_ul:
            out.append("</ul>")
            in_ul = False
        if bt == "p" and blk.get("text"):
            out.append(f"<p>{render_inline(blk['text'])}</p>")
        elif bt == "subhead" and blk.get("text"):
            out.append(f'<div class="dr-subh">{render_inline(blk["text"])}</div>')
        elif bt == "quote" and blk.get("text"):
            out.append(f"<blockquote>{render_inline(blk['text'])}</blockquote>")
        elif bt == "table":
            ths = "".join(f"<th>{render_inline(h)}</th>" for h in blk.get("headers", []))
            trs = "".join("<tr>" + "".join(f"<td>{render_inline(c)}</td>" for c in r) + "</tr>" for r in blk.get("rows", []))
            out.append(f"<table><thead><tr>{ths}</tr></thead><tbody>{trs}</tbody></table>")
        elif bt == "figure":
            fi = blk.get("figIndex")
            if isinstance(fi, int) and 0 <= fi < len(figs):
                fg = figs[fi]
                cap = html_lib.escape(fg.get("caption", ""))
                out.append(f'<div class="figs"><div class="fig"><img src="{html_lib.escape(fg["src"], quote=True)}" alt="{cap}" loading="lazy"/><div class="figcap">{cap}</div></div></div>')
    if in_ul:
        out.append("</ul>")
    return "".join(out)


def main():
    if len(sys.argv) < 2:
        print("Usage: append_report.py <report.json> [index.html]")
        sys.exit(1)
    rep = json.load(open(sys.argv[1], encoding="utf-8"))
    html_path = sys.argv[2] if len(sys.argv) > 2 else "index.html"
    soup = BeautifulSoup(open(html_path, encoding="utf-8").read(), "html.parser")

    eid = f"ev-partb-{rep['id']}"
    figs = rep.get("figures", [])
    title = rep["title"]
    org = rep.get("org", "")
    cluster = rep.get("cluster", "机构观点")
    pub = rep.get("publishDate", "")
    url = rep.get("reportUrl", "")

    # Build drawer rich_html
    parts = [f"<h3>{html_lib.escape(title)}</h3>", '<div class="txt">']
    if rep.get("quote"):
        parts.append(f'<div class="dr-verdict-box">{render_inline(rep["quote"])}</div>')
    if figs:
        f0 = figs[0]
        cap = html_lib.escape(f0.get("caption", ""))
        parts.append(f'<div class="figs"><div class="fig"><img src="{html_lib.escape(f0["src"], quote=True)}" alt="{cap}" loading="lazy"/><div class="figcap">{cap}</div></div></div>')
    if rep.get("chinaContext"):
        cc_lis = []
        for it in rep["chinaContext"]:
            lbl = html_lib.escape(str(it.get("label", "")))
            pts = "<br/>".join(render_inline(p) for p in it.get("points", []))
            cc_lis.append(f"<li><strong>{lbl}：</strong>{pts}</li>")
        parts.append(f'<div class="dr-cc-box"><div class="dr-cc-title">对国内相关领域的启示</div><ul class="dr-cc-list">{"".join(cc_lis)}</ul></div>')
    fold_parts = []
    for s in rep.get("sections", []):
        if s.get("heading"):
            fold_parts.append(f"<h4>{html_lib.escape(s['heading'])}</h4>")
        fold_parts.append(render_blocks(s.get("blocks", []), figs))
    if fold_parts:
        parts.append(f'<details class="dr-fold"><summary>完整逐字编译</summary><div class="dr-fold-body">{"".join(fold_parts)}</div></details>')
    parts.append("</div>")

    # Build card HTML
    if rep.get("useImageCover") and figs:
        cover_html = f'<div class="b-cover-img"><img src="{html_lib.escape(figs[0]["src"], quote=True)}" alt="{html_lib.escape(title, quote=True)}" loading="lazy"/></div>'
    else:
        mc = rep.get("meshCover", {})
        cover_html = f'<div class="cg-cover is-mesh {mc.get("style","mesh-us-1")}"><span class="mesh-kicker mono">{html_lib.escape(mc.get("kicker", org))}</span><div class="mesh-main"><span class="mesh-headline serif">{html_lib.escape(mc.get("headline", title))}</span><span class="mesh-sub">{html_lib.escape(mc.get("sub", cluster))}</span></div></div>'

    foot_left = f"含 {len(figs)} 图 · 完整编译" if figs else "完整编译"
    verdict_html = rep.get("verdictHtml") or f"<mark>{html_lib.escape(rep.get('quote', '')[:90])}</mark>"
    card_html = f"""
    <div class="b-card tl-card rv" data-eid="{eid}" data-search="{html_lib.escape(title + ' ' + org + ' ' + rep.get('quote',''), quote=True)}" role="button" tabindex="0">
      {cover_html}
      <div class="b-body">
        <div class="b-meta"><span class="b-tag">{html_lib.escape(cluster)}</span><span class="mono">{html_lib.escape(org)}</span></div>
        <h4 class="b-title serif">{html_lib.escape(title)}</h4>
        <p class="b-verdict">{verdict_html}</p>
        <div class="b-foot"><span class="cg-img-cnt">{foot_left}</span><span class="tl-open mono">详情 ↗</span></div>
      </div>
    </div>
    """

    # Insert into target group grid
    group_id = rep.get("group", "b-企业应用与商业化")
    sub_head = soup.find("div", id=group_id)
    if not sub_head:
        raise ValueError(f"Group id not found: {group_id}")
    grid = sub_head.parent.select_one(".b-grid")
    # Remove existing card with same eid if updating
    old = grid.select_one(f'[data-eid="{eid}"]')
    if old:
        old.decompose()
    grid.append(BeautifulSoup(card_html, "html.parser").find("div"))

    # Update reportData JSON
    rd_tag = soup.find("script", id="reportData")
    rd = [d for d in json.loads(rd_tag.string) if d["eid"] != eid]
    sources = []
    if url:
        host = urlparse(url).netloc.replace("www.", "") or "原文链接"
        sources.append({"label": f"原文报告 · {host}", "url": url, "type": "orig"})
    rd.append({
        "eid": eid,
        "date": pub,
        "title": f"{title}（{org}）",
        "summary": rep.get("quote", ""),
        "section": "08 · 机构深度观点",
        "region": cluster,
        "regionKey": "global",
        "topic": f"{rep.get('code','')} · {org}",
        "articles": [{"id": eid, "date": pub, "title": title, "section": cluster, "url": url, "body": rep.get("quote",""), "rich_html": "".join(parts), "sources": [url] if url else []}],
        "sources": sources,
    })
    rd_tag.string = json.dumps(rd, ensure_ascii=False)

    with open(html_path, "w", encoding="utf-8") as f:
        f.write(str(soup))
    print(f"Added/updated {eid} in {html_path} (total {len(rd)} entries).")


if __name__ == "__main__":
    main()
