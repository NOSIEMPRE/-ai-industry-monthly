#!/usr/bin/env python3
"""
ai-reports-search CLI (Python 3.8+ stdlib only, zero external dependencies).
Fetches curated AI institutional reports (viewpoints + original figure URLs + verbatim translations)
from GitHub Pages JSON index.
"""
import argparse
import json
import os
import sys
import urllib.request

DEFAULT_INDEX_URL = os.environ.get(
    "AI_REPORTS_INDEX_URL",
    "https://nosiempre.github.io/-ai-industry-monthly/external-2026-11/reports-index.json",
)


def load_index(source=None):
    src = source or DEFAULT_INDEX_URL
    if os.path.exists(src):
        with open(src, "r", encoding="utf-8") as f:
            return json.load(f)
    req = urllib.request.Request(src, headers={"User-Agent": "ai-reports-search/1.0"})
    with urllib.request.urlopen(req, timeout=30) as r:
        return json.loads(r.read().decode("utf-8"))


def iter_report_texts(rep):
    """Yield (section_heading, text, fig_indices) tuples across sections & podcast episodes."""
    for s in rep.get("sections", []):
        hd = s.get("heading", "")
        for blk in s.get("blocks", []):
            bt = blk.get("type")
            if bt in ("p", "bullet", "subhead", "quote") and blk.get("text"):
                yield (hd, blk["text"], [])
            elif bt == "table":
                rows = [" | ".join(str(c) for c in r) for r in blk.get("rows", [])]
                yield (hd, " / ".join(rows), [])
    for ep in rep.get("episodes", []):
        ep_hd = f"{ep.get('show', '')} · {ep.get('title', '')}"
        if ep.get("quote"):
            yield (ep_hd, ep["quote"], [])
        for tk in ep.get("takeaways", []):
            yield (ep_hd, str(tk), [])
        for s in ep.get("sections", []):
            for blk in s.get("blocks", []):
                if blk.get("text"):
                    yield (f"{ep_hd} / {s.get('heading', '')}", blk["text"], [])


def cmd_list(args, data):
    reps = data.get("reports", [])
    if args.json:
        out = [
            {
                "code": r["code"],
                "org": r["org"],
                "cluster": r["cluster"],
                "publishDate": r["publishDate"],
                "title": r["title"],
                "figuresCount": len(r.get("figures", [])),
                "reportUrl": r.get("reportUrl", ""),
                "webUrl": r.get("webUrl", ""),
            }
            for r in reps
        ]
        print(json.dumps(out, ensure_ascii=False, indent=2))
        return
    print(f"# 已收录机构报告（共 {len(reps)} 篇 · 更新于 {data.get('updatedAt', '')}）")
    print(f"# 在线阅读：{data.get('siteUrl', '')}\n")
    for r in reps:
        print(f"{r['code']:<4} | {r['publishDate']:<10} | {r['org']:<28} | 图:{len(r.get('figures', [])):<2} | {r['title']}")


def cmd_search(args, data):
    terms = [t.lower() for t in (args.query or "").split() if t.strip()]
    results = []
    for r in data.get("reports", []):
        if args.org and args.org.lower() not in r.get("org", "").lower():
            continue
        if args.cluster and args.cluster.lower() not in r.get("cluster", "").lower():
            continue
        matched_paras = []
        matched_figs = []

        # Check header/quote
        head_blob = f"{r.get('title','')} {r.get('org','')} {r.get('quote','')}".lower()
        head_hit = all(t in head_blob for t in terms) if terms else True

        for hd, txt, _ in iter_report_texts(r):
            low = f"{hd} {txt}".lower()
            if terms and all(t in low for t in terms):
                matched_paras.append({"heading": hd, "text": txt[:260] + ("…" if len(txt) > 260 else "")})

        for fg in r.get("figures", []):
            cap = fg.get("caption", "")
            if terms and all(t in cap.lower() for t in terms):
                matched_figs.append(fg)

        if head_hit or matched_paras or matched_figs:
            results.append({
                "code": r["code"],
                "org": r["org"],
                "title": r["title"],
                "quote": r.get("quote", ""),
                "reportUrl": r.get("reportUrl", ""),
                "webUrl": r.get("webUrl", ""),
                "matchedParas": matched_paras[:5],
                "matchedFigures": matched_figs[:6],
            })

    if args.json:
        print(json.dumps(results, ensure_ascii=False, indent=2))
        return
    print(f"# 检索词: {args.query!r} | 命中 {len(results)} 篇报告\n")
    for res in results:
        print(f"## [{res['code']}] {res['title']}（{res['org']}）")
        print(f"核心研判：{res['quote']}")
        if res["matchedParas"]:
            print("命中原文段落：")
            for p in res["matchedParas"]:
                print(f"  - [{p['heading']}] {p['text']}")
        if res["matchedFigures"]:
            print("命中原图：")
            for fg in res["matchedFigures"]:
                print(f"  - {fg['caption']} -> {fg['url']}")
        if res["reportUrl"]:
            print(f"原文链接：{res['reportUrl']}")
        print(f"在线站点：{res['webUrl']}\n")


def cmd_report(args, data):
    target = args.code.strip().lower()
    rep = next((r for r in data.get("reports", []) if r["code"].lower() == target or r["id"].lower() == target), None)
    if not rep:
        print(f"Report not found: {args.code}", file=sys.stderr)
        sys.exit(1)
    if args.json:
        print(json.dumps(rep, ensure_ascii=False, indent=2))
        return

    print(f"# [{rep['code']}] {rep['title']}")
    print(f"机构：{rep['org']} | 主题：{rep['cluster']} | 日期：{rep['publishDate']}")
    if rep.get("reportUrl"):
        print(f"原文：{rep['reportUrl']}")
    print(f"站点：{rep.get('webUrl', '')}\n")
    print(f"## 核心研判\n{rep.get('quote', '')}\n")

    if rep.get("chinaContext"):
        print("## 对国内相关领域的启示")
        for it in rep["chinaContext"]:
            pts = "；".join(str(p) for p in it.get("points", []))
            print(f"- {it.get('label', '')}：{pts}")
        print()

    figs = rep.get("figures", [])
    if figs:
        print(f"## 原图清单（共 {len(figs)} 张）")
        for fg in figs:
            print(f"- [{fg['index']}] {fg['caption']} -> {fg['url']}")
        print()

    if args.full:
        print("## 完整逐字编译")
        for s in rep.get("sections", []):
            if s.get("heading"):
                print(f"\n### {s['heading']}")
            for blk in s.get("blocks", []):
                bt = blk.get("type")
                if bt in ("p", "subhead", "quote") and blk.get("text"):
                    print(blk["text"])
                elif bt == "bullet" and blk.get("text"):
                    print(f"- {blk['text']}")
                elif bt == "figure":
                    fi = blk.get("figIndex")
                    if isinstance(fi, int) and 0 <= fi < len(figs):
                        print(f"[图 {fi}] {figs[fi]['caption']} ({figs[fi]['url']})")
        for ep in rep.get("episodes", []):
            print(f"\n### {ep.get('show','')} · {ep.get('title','')}（{ep.get('date','')}）")
            if ep.get("quote"):
                print(ep["quote"])
            for tk in ep.get("takeaways", []):
                print(f"- {tk}")
    else:
        secs = [s.get("heading") for s in rep.get("sections", []) if s.get("heading")]
        if secs:
            print("## 章节目录（加 --full 查看完整逐字编译）")
            for h in secs:
                print(f"- {h}")


def cmd_figures(args, data):
    q = (args.query or "").strip().lower()
    out = []
    for r in data.get("reports", []):
        is_code = (r["code"].lower() == q or r["id"].lower() == q)
        for fg in r.get("figures", []):
            if not q or is_code or q in fg.get("caption", "").lower() or q in r["title"].lower():
                out.append({
                    "code": r["code"],
                    "title": r["title"],
                    "org": r["org"],
                    "caption": fg["caption"],
                    "url": fg["url"],
                })
    if args.json:
        print(json.dumps(out, ensure_ascii=False, indent=2))
        return
    print(f"# 匹配原图（共 {len(out)} 张）\n")
    for item in out:
        print(f"[{item['code']}] {item['caption']}\n  图源：{item['url']}\n  报告：{item['title']}（{item['org']}）")


def main():
    p = argparse.ArgumentParser(description="Search AI institutional reports (charts + viewpoints + translations)")
    p.add_argument("--source", help="Optional local JSON path or custom URL")
    sub = p.add_subparsers(dest="cmd", required=True)

    p_list = sub.add_parser("list", help="List all curated reports")
    p_list.add_argument("--json", action="store_true")
    p_list.set_defaults(fn=cmd_list)

    p_search = sub.add_parser("search", help="Search reports by keyword")
    p_search.add_argument("query", nargs="?", default="")
    p_search.add_argument("--org", default="")
    p_search.add_argument("--cluster", default="")
    p_search.add_argument("--json", action="store_true")
    p_search.set_defaults(fn=cmd_search)

    p_rep = sub.add_parser("report", help="Get a specific report by code (e.g. B2)")
    p_rep.add_argument("code")
    p_rep.add_argument("--full", action="store_true")
    p_rep.add_argument("--json", action="store_true")
    p_rep.set_defaults(fn=cmd_report)

    p_fig = sub.add_parser("figures", help="List/search original report charts & URLs")
    p_fig.add_argument("query", nargs="?", default="")
    p_fig.add_argument("--json", action="store_true")
    p_fig.set_defaults(fn=cmd_figures)

    args = p.parse_args()
    data = load_index(args.source)
    args.fn(args, data)


if __name__ == "__main__":
    main()
