#!/usr/bin/env python3
"""
Lightweight CLI to search published AI institutional report digests.

Usage:
  python3 search.py list
  python3 search.py search "推理"
  python3 search.py report B8
  python3 search.py figures B8
"""

import argparse
import json
import sys
import urllib.request
from pathlib import Path

DEFAULT_URL = "https://nosiempre.github.io/-ai-industry-monthly/external-2026-11/reports-index.json"


def load_index(source: str) -> dict:
    if source.startswith(("http://", "https://")):
        req = urllib.request.Request(source, headers={"User-Agent": "ai-report-digest/1.0"})
        with urllib.request.urlopen(req, timeout=20) as resp:
            return json.loads(resp.read().decode("utf-8"))
    return json.loads(Path(source).read_text(encoding="utf-8"))


def cmd_list(data: dict) -> None:
    for r in data.get("reports", []):
        code = r.get("code") or str(r.get("id", "")).upper()
        figs = len(r.get("figures") or [])
        org = r.get("org", "")
        quote = r.get("quote") or r.get("core") or ""
        print(f'[{code}] {r.get("title")} ({org}) | 图:{figs}')
        if quote:
            print(f'    核心判断: {quote[:120]}')


def cmd_search(data: dict, query: str) -> None:
    q = query.lower()
    hits = 0
    for r in data.get("reports", []):
        code = r.get("code") or str(r.get("id", "")).upper()
        quote = r.get("quote") or r.get("core") or ""
        sec_blobs = [
            (s.get("heading", "") + " " + (s.get("text") or " ".join(s.get("paragraphs") or [])))
            for s in (r.get("sections") or [])
        ]
        blob = " ".join([
            r.get("title", ""),
            r.get("org", ""),
            quote,
            " ".join(sec_blobs),
            " ".join(r.get("chinaContext") or []),
        ])
        if q in blob.lower():
            hits += 1
            print(f'=== [{code}] {r.get("title")} ({r.get("org")}) ===')
            print(f'核心判断: {quote}')
            for s in r.get("sections") or []:
                st = s.get("text") or " ".join(s.get("paragraphs") or [])
                if q in (s.get("heading", "") + st).lower():
                    pos = st.lower().find(q)
                    snippet = st[max(0, pos - 40):pos + 120].replace("\n", " ") if pos >= 0 else st[:140]
                    print(f'  · {s.get("heading", "")}: ...{snippet}...')
            print()
    if not hits:
        print(f"未找到包含「{query}」的已发布机构观点。")


def _match_id(r: dict, rid: str) -> bool:
    t = rid.lower()
    return str(r.get("id", "")).lower() == t or str(r.get("code", "")).lower() == t


def cmd_report(data: dict, rid: str) -> None:
    for r in data.get("reports", []):
        if _match_id(r, rid):
            code = r.get("code") or str(r.get("id", "")).upper()
            url = r.get("reportUrl") or r.get("sourceUrl") or ""
            quote = r.get("quote") or r.get("core") or ""
            print(f'# [{code}] {r.get("title")}')
            print(f'机构: {r.get("org")} | 原文: {url}\n')
            print(f'核心判断:\n{quote}\n')
            for s in r.get("sections") or []:
                st = s.get("text") or "\n".join(s.get("paragraphs") or [])
                print(f'## {s.get("heading", "")}')
                print(st[:600] + ("\n..." if len(st) > 600 else ""))
                print()
            if r.get("chinaContext"):
                print("## 对国内相关领域的启示")
                for pt in r["chinaContext"]:
                    print(f"- {pt}")
            return
    sys.exit(f"未找到编号为 {rid} 的报告。")


def cmd_figures(data: dict, rid: str) -> None:
    for r in data.get("reports", []):
        if _match_id(r, rid):
            code = r.get("code") or str(r.get("id", "")).upper()
            figs = r.get("figures") or []
            print(f'[{code}] {r.get("title")} — 共 {len(figs)} 张原图:')
            for i, f in enumerate(figs, 1):
                url = f.get("url") or f.get("src") or ""
                print(f'  {i:02d}. {f.get("caption", "")}\n      {url}')
            return
    sys.exit(f"未找到编号为 {rid} 的报告。")


def main() -> None:
    ap = argparse.ArgumentParser(description="检索已发布的 AI 机构观点与原图索引")
    ap.add_argument("--source", default=DEFAULT_URL, help="reports-index.json 的 URL 或本地路径")
    sub = ap.add_subparsers(dest="cmd", required=True)
    sub.add_parser("list", help="列出全部已发布报告")
    sp_s = sub.add_parser("search", help="按关键词全文检索")
    sp_s.add_argument("query")
    sp_r = sub.add_parser("report", help="查看指定编号报告摘要与章节")
    sp_r.add_argument("id")
    sp_f = sub.add_parser("figures", help="查看指定编号报告的全部原图")
    sp_f.add_argument("id")

    args = ap.parse_args()
    data = load_index(args.source)
    if args.cmd == "list":
        cmd_list(data)
    elif args.cmd == "search":
        cmd_search(data, args.query)
    elif args.cmd == "report":
        cmd_report(data, args.id)
    elif args.cmd == "figures":
        cmd_figures(data, args.id)


if __name__ == "__main__":
    main()
