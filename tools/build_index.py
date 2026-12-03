#!/usr/bin/env python3
"""Build knowledge/bank/index.json and knowledge/bank/README.md from the topic files.

    python3 tools/build_index.py

Each topic file in knowledge/bank/ has YAML-style frontmatter and entries headed
`## <ID> · <question>` with bullet fields (Customers also ask, Keywords, Answer,
Verify before quoting, Status, Evidence, History). Only the standard library is used.
"""
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
BANK = ROOT / "knowledge" / "bank"
ENTRY = re.compile(r"^## ([A-Z]{2,3}-\d{2,3}) · (.+)$", re.M)
FIELD = re.compile(r"^- \*\*(.+?):\*\* ?(.*)$")


def frontmatter(text):
    m = re.match(r"---\n(.*?)\n---\n", text, re.S)
    meta = {}
    if not m:
        return meta, text
    for line in m.group(1).splitlines():
        if ":" not in line:
            continue
        k, v = line.split(":", 1)
        v = v.strip()
        if v.startswith("[") and v.endswith("]"):
            v = [x.strip().strip("\"'") for x in v[1:-1].split(",") if x.strip()]
        else:
            v = v.strip("\"'")
        meta[k.strip()] = v
    return meta, text[m.end():]


def entries(body):
    out = []
    marks = list(ENTRY.finditer(body))
    for i, m in enumerate(marks):
        chunk = body[m.end(): marks[i + 1].start() if i + 1 < len(marks) else len(body)]
        chunk = chunk.split("\n## ", 1)[0]
        fields, cur = {}, None
        for line in chunk.splitlines():
            f = FIELD.match(line)
            if f:
                cur = f.group(1).lower()
                fields[cur] = f.group(2).strip()
            elif cur and line.strip():
                fields[cur] += " " + line.strip()
        out.append({
            "id": m.group(1),
            "question": m.group(2).strip(),
            "variants": [v.strip().strip('"“”') for v in re.split(r'";\s*"|”;\s*“', fields.get("customers also ask", "")) if v.strip()],
            "keywords": [k.strip() for k in fields.get("keywords", "").split(",") if k.strip()],
            "status": fields.get("status", ""),
            "verify": fields.get("verify before quoting", ""),
            "evidence": fields.get("evidence", ""),
            "changed": bool(fields.get("history")),
        })
    return out


def main():
    topics, flat = [], []
    for f in sorted(BANK.glob("*.md")):
        if f.name == "README.md":
            continue
        meta, body = frontmatter(f.read_text())
        es = entries(body)
        rel = f.relative_to(ROOT).as_posix()
        topics.append({
            "id": meta.get("id", f.stem), "title": meta.get("title", f.stem),
            "summary": meta.get("summary", ""), "agents": meta.get("agents", []),
            "keywords": meta.get("keywords", []), "file": rel,
            "entries": len(es), "email_pairs": meta.get("email_pairs"), "months": meta.get("months"),
        })
        for e in es:
            e.update({"topic": meta.get("id", f.stem), "file": rel,
                      "anchor": f"{rel}#{e['id'].lower()}"})
            flat.append(e)
    (BANK / "index.json").write_text(json.dumps({"topics": topics, "entries": flat}, indent=1, ensure_ascii=False) + "\n")

    lines = ["# Knowledge bank", "",
             "The master answer bank for Elite Prime replies. Built from 886 sent replies (Dec 2025 – Dec 2026) merged with the earlier knowledge bank.",
             "Rules: an email reply beats the older knowledge bank, and the newest email beats older ones. Check **Verify before quoting** for anything time-sensitive.",
             "",
             "**How to search:** match the customer's words against `keywords` and `variants` in `index.json`, open the topic file, and read only the matching entries.",
             "",
             "| Topic | File | Entries | What it answers |", "| --- | --- | --- | --- |"]
    for t in topics:
        lines.append(f"| {t['title']} | `{t['file']}` | {t['entries']} | {t['summary']} |")
    flagged = [e for e in flat if "owner" in e["status"].lower()]
    lines += ["", f"Total entries: {len(flat)}. Time-sensitive: {sum('time' in e['status'].lower() for e in flat)}. "
              f"Needing an owner decision: {len(flagged)}.", ""]
    if flagged:
        lines += ["## Needs an owner decision", ""] + [f"- `{e['id']}` {e['question']}" for e in flagged]
    (BANK / "README.md").write_text("\n".join(lines) + "\n")
    print(f"{len(topics)} topics, {len(flat)} entries, {len(flagged)} need an owner decision")


if __name__ == "__main__":
    main()
