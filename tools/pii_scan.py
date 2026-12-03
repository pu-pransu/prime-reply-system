#!/usr/bin/env python3
"""Fail if files contain likely customer PII. Run before every knowledge PR.

    python3 tools/pii_scan.py knowledge/ [more paths] [--names private/names.txt]

--names points to an optional private, uncommitted list of customer names (one per line)
to search for as whole words. Exit code 1 if anything is found.
"""
import re
import sys
from pathlib import Path

PATTERNS = {
    "email": re.compile(r"[\w.+-]+@(?!powerup\.money)[\w-]+\.[\w.]+"),
    "phone": re.compile(r"(?<![\d.,])(\+?91[\s-]?)?[6-9]\d{4}[\s-]?\d{5}(?![\d.,])"),
    "PAN": re.compile(r"\b[A-Z]{5}\d{4}[A-Z]\b"),
    "uuid": re.compile(r"\b[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\b", re.I),
    "long number": re.compile(r"(?<![\d.,])\d{9,}(?![\d.,])"),
    "masked token": re.compile(r"\[(Customer|phone|email|PAN|number)\]"),
    "thread key": re.compile(r"\bT[0-9a-f]{10}(-\d+)?\b"),
}


def main(argv):
    names = []
    if "--names" in argv:
        i = argv.index("--names")
        names = [n.strip() for n in Path(argv[i + 1]).read_text().splitlines() if len(n.strip()) >= 3]
        argv = argv[:i] + argv[i + 2:]
    hits = 0
    for root in argv or ["knowledge"]:
        for f in [Path(root)] if Path(root).is_file() else sorted(Path(root).rglob("*")):
            if not f.is_file() or f.suffix not in {".md", ".json", ".jsonl", ".txt"}:
                continue
            for n, line in enumerate(f.read_text(errors="replace").splitlines(), 1):
                for label, rx in PATTERNS.items():
                    if rx.search(line):
                        hits += 1
                        print(f"{f}:{n}: {label}")
                for name in names:
                    if re.search(rf"\b{re.escape(name)}\b", line, re.I):
                        hits += 1
                        print(f"{f}:{n}: customer name")
    print(f"{hits} possible PII hit(s)")
    return 1 if hits else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
