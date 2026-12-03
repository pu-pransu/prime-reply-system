#!/usr/bin/env python3
"""Turn a Google Takeout .mbox of Elite Prime threads into anonymised Q/A pairs.

Run it where the raw export lives (never commit the output's private files):

    python3 mbox_to_pairs.py EXPORT.mbox OUT_DIR [--test-size 20]

Writes to OUT_DIR:
    pairs.jsonl        anonymised question/reply pairs (one per customer turn
                       that got a reply from the team), all threads except test
    test_set.jsonl     the same for the N most recent answered threads
    private_map.json   thread IDs, real dates and test-set membership.
                       PRIVATE: keep next to the raw export, never in Git.
    stats.json         counts only

Only the Python standard library is used.
"""
import argparse
import email
import email.policy
import hashlib
import html
import json
import mailbox
import re
import sys
from datetime import timezone
from email.utils import getaddresses, parsedate_to_datetime
from pathlib import Path

TEAM_DOMAINS = ("powerup.money",)

# ---------- text cleaning ----------

QUOTE_HEADERS = [
    re.compile(r"^On .{5,200}wrote:\s*$", re.M | re.S),
    re.compile(r"^-{2,}\s*Original Message\s*-{2,}", re.M | re.I),
    re.compile(r"^-{2,}\s*Forwarded message\s*-{2,}", re.M | re.I),
    re.compile(r"^From: .+\n(Sent|Date): .+", re.M),
]
SIGNOFF = re.compile(
    r"\n(--\s*\n|Sent from my (iPhone|Android|iPad|mobile)|Get Outlook for)", re.I
)
DISCLAIMER = re.compile(r"\n(DISCLAIMER|Disclaimer:|This e-?mail and any attachments).*", re.S)


def html_to_text(s: str) -> str:
    s = re.sub(r"(?is)<(script|style).*?</\1>", "", s)
    s = re.sub(r"(?is)<div class=\"gmail_quote.*", "", s)  # drop quoted history
    s = re.sub(r"(?is)<blockquote.*?</blockquote>", "", s)
    s = re.sub(r"(?i)<br\s*/?>|</p>|</div>|</li>|</tr>", "\n", s)
    s = re.sub(r"(?i)<li[^>]*>", "- ", s)
    s = re.sub(r"<[^>]+>", "", s)
    return html.unescape(s)


def body_text(msg) -> str:
    plain, rich = None, None
    for part in msg.walk() if msg.is_multipart() else [msg]:
        if part.get_content_maintype() == "multipart":
            continue
        if part.get_filename():
            continue
        ctype = part.get_content_type()
        try:
            content = part.get_content()
        except Exception:
            payload = part.get_payload(decode=True) or b""
            content = payload.decode(part.get_content_charset() or "utf-8", "replace")
        if ctype == "text/plain" and plain is None:
            plain = content
        elif ctype == "text/html" and rich is None:
            rich = content
    text = plain if plain and plain.strip() else html_to_text(rich or "")
    return clean(text)


def clean(text: str) -> str:
    text = text.replace("\r\n", "\n").replace("\xa0", " ")
    cut = len(text)
    for rx in QUOTE_HEADERS:
        m = rx.search(text)
        if m:
            cut = min(cut, m.start())
    text = text[:cut]
    text = "\n".join(l for l in text.split("\n") if not l.lstrip().startswith(">"))
    m = SIGNOFF.search(text)
    if m:
        text = text[: m.start()]
    text = DISCLAIMER.sub("", text)
    text = re.sub(r"\n{3,}", "\n\n", text)
    return text.strip()


# ---------- anonymisation ----------

RX_EMAIL = re.compile(r"[\w.+-]+@[\w-]+(\.[\w-]+)+")
RX_PHONE = re.compile(r"(?<!\d)(\+?91[\s-]?)?[6-9]\d{4}[\s-]?\d{5}(?!\d)")
RX_PAN = re.compile(r"\b[A-Z]{5}\d{4}[A-Z]\b")
RX_UUID = re.compile(r"\b[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\b", re.I)
RX_FOLIO = re.compile(r"(?i)(folio|account|a/c|acct|user ?id|client ?id)\s*(no\.?|number|#)?\s*[:\-]?\s*[\w/]{5,}")
RX_LONGNUM = re.compile(r"(?<![\d.,])\d{9,}(?![\d.,])")
RX_URL_TOKEN = re.compile(r"https?://\S*(token|uid|user|id)=\S+", re.I)
RX_GREETING = re.compile(r"^(\s*(hi|hello|hey|dear)\s+)([A-Z][\w.'-]*(\s+[A-Z][\w.'-]*){0,2})", re.I | re.M)


def name_tokens(display_names):
    toks = set()
    for n in display_names:
        for t in re.split(r"[\s,]+", n or ""):
            t = t.strip("\"'()<>.")
            if len(t) >= 3 and t[0].isalpha():
                toks.add(t)
    return toks


def anonymise(text: str, customer_names: set, keep_names: set) -> str:
    text = RX_URL_TOKEN.sub("[link]", text)
    text = RX_EMAIL.sub("[email]", text)
    text = RX_UUID.sub("[id]", text)
    text = RX_PAN.sub("[PAN]", text)
    text = RX_FOLIO.sub(lambda m: m.group(1) + " [number]", text)
    text = RX_PHONE.sub("[phone]", text)
    text = RX_LONGNUM.sub("[number]", text)

    def greet(m):
        who = m.group(3)
        if who.split()[0].lower() in {"team", "sir", "madam", "all", "there", "prateek", "powerup"}:
            return m.group(0)
        return m.group(1) + "[Customer]"

    text = RX_GREETING.sub(greet, text)
    for tok in sorted(customer_names - keep_names, key=len, reverse=True):
        text = re.sub(rf"\b{re.escape(tok)}\b", "[Customer]", text, flags=re.I)
    return text


# ---------- main ----------

def is_team(addr: str) -> bool:
    return addr.lower().split("@")[-1] in TEAM_DOMAINS


def parse_date(msg):
    try:
        d = parsedate_to_datetime(msg["Date"])
        return d if d.tzinfo else d.replace(tzinfo=timezone.utc)
    except Exception:
        return None


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("mbox")
    ap.add_argument("out_dir")
    ap.add_argument("--test-size", type=int, default=20)
    a = ap.parse_args()
    out = Path(a.out_dir)
    out.mkdir(parents=True, exist_ok=True)

    threads = {}
    box = mailbox.mbox(a.mbox, factory=lambda f: email.message_from_binary_file(f, policy=email.policy.default))
    skipped = 0
    for msg in box:
        if msg is None:
            skipped += 1
            continue
        labels = [l.strip() for l in (msg.get("X-Gmail-Labels") or "").split(",")]
        if "Chat" in labels or "Drafts" in labels or "Draft" in labels:
            continue
        tid = msg.get("X-GM-THRID") or msg.get("Thread-Index") or msg.get("Message-ID")
        d = parse_date(msg)
        if d is None:
            skipped += 1
            continue
        frm = getaddresses([msg.get("From", "")])
        to = getaddresses(msg.get_all("To", []) + msg.get_all("Cc", []))
        from_addr = frm[0][1] if frm else ""
        threads.setdefault(tid, []).append({
            "date": d,
            "role": "team" if is_team(from_addr) else "customer",
            "from_name": frm[0][0] if frm else "",
            "to_names": [n for n, ad in to if not is_team(ad)],
            "subject": str(msg.get("Subject", "")),
            "unread": "Unread" in labels,
            "text": body_text(msg),
        })

    # staff first names we keep (the voice), everything else from customer headers is scrubbed
    keep = {"Prateek", "Jindal", "PowerUp", "Prime", "Elite", "Team"}

    records, private = [], {}
    for tid, msgs in threads.items():
        msgs.sort(key=lambda m: m["date"])
        cust_names = name_tokens([m["from_name"] for m in msgs if m["role"] == "customer"] +
                                 [n for m in msgs if m["role"] == "team" for n in m["to_names"]])
        turns = []
        for m in msgs:
            if not m["text"]:
                continue
            if turns and turns[-1]["role"] == m["role"]:
                turns[-1]["text"] += "\n\n" + m["text"]  # merge consecutive same-side messages
                turns[-1]["date"] = m["date"]
            else:
                turns.append({"role": m["role"], "date": m["date"], "text": m["text"]})
        pairs = []
        for i, t in enumerate(turns):
            if t["role"] == "customer" and i + 1 < len(turns) and turns[i + 1]["role"] == "team":
                pairs.append({
                    "turn": len(pairs) + 1,
                    "question": anonymise(t["text"], cust_names, keep),
                    "reply": anonymise(turns[i + 1]["text"], cust_names, keep),
                    "reply_month": turns[i + 1]["date"].strftime("%Y-%m"),
                })
        if not pairs:
            continue
        key = "T" + hashlib.sha256(tid.encode()).hexdigest()[:10]
        last = max(m["date"] for m in msgs)
        subj = re.sub(r"^((re|fwd?):\s*)+", "", msgs[0]["subject"], flags=re.I)
        records.append({
            "key": key,
            "subject": anonymise(subj, cust_names, keep),
            "last_reply_month": last.strftime("%Y-%m"),
            "has_unread": any(m["unread"] for m in msgs),
            "pairs": pairs,
            "_last": last,
        })
        private[key] = {"gmail_thread_id": tid, "last_message": last.isoformat(), "messages": len(msgs)}

    records.sort(key=lambda r: r["_last"], reverse=True)
    test = records[: a.test_size]
    train = records[a.test_size:]
    for r in test:
        private[r["key"]]["test_set"] = True
    for name, rows in (("test_set.jsonl", test), ("pairs.jsonl", train)):
        with open(out / name, "w") as f:
            for r in rows:
                r = {k: v for k, v in r.items() if not k.startswith("_")}
                f.write(json.dumps(r, ensure_ascii=False) + "\n")
    (out / "private_map.json").write_text(json.dumps(private, indent=1))
    stats = {
        "threads_in_export": len(threads),
        "threads_with_qa": len(records),
        "qa_pairs": sum(len(r["pairs"]) for r in records),
        "test_threads": len(test),
        "skipped_messages": skipped,
        "date_range": [records[-1]["_last"].date().isoformat(), records[0]["_last"].date().isoformat()] if records else None,
    }
    (out / "stats.json").write_text(json.dumps(stats, indent=1))
    print(json.dumps(stats, indent=1))


if __name__ == "__main__":
    sys.exit(main())
