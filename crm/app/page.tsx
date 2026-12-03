"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useStore } from "@/lib/store";
import { CRM_TAGS, TEAM } from "@/lib/mock/threads";
import { age, meta, when } from "@/lib/format";
import { STATUS_LABEL, type Status, type Thread } from "@/lib/types";
import { StatusPill, TagChip } from "@/components/StatusPill";

const ALL_LABEL = "Elite Prime Investor";
const STATUSES = Object.keys(STATUS_LABEL) as Status[];
const nameOf = (id: string | null) => (id ? TEAM.find((p) => p.id === id)?.name ?? id : "—");

type View = "all" | "me" | "unread" | "today" | "pending" | "old" | `tag:${string}`;

export default function Inbox() {
  const { threads, activity, me } = useStore();
  const [view, setView] = useState<View>("all");
  const [label, setLabel] = useState(ALL_LABEL);
  const [status, setStatus] = useState<Status | "all">("all");
  const [q, setQ] = useState("");
  const now = useMemo(() => new Date(), [threads]); // eslint-disable-line react-hooks/exhaustive-deps

  const rows = useMemo(() => threads.map((t) => ({ t, m: meta(t, now) })), [threads, now]);

  const forMe = (t: Thread) =>
    t.assignee === me || activity.some((a) => a.threadId === t.id && a.mentions.includes(me));

  const labels = useMemo(() => {
    const set = new Set<string>([ALL_LABEL]);
    threads.forEach((t) => t.labels.forEach((l) => set.add(l)));
    return [...set];
  }, [threads]);

  const inView = (r: (typeof rows)[number]) => {
    const { t, m } = r;
    if (label !== ALL_LABEL && !t.labels.includes(label)) return false;
    if (view === "me" && !forMe(t)) return false;
    if (view === "unread" && !m.unread) return false;
    if (view === "today" && !m.newToday) return false;
    if (view === "pending" && !m.pending) return false;
    if (view === "old" && !m.old) return false;
    if (view.startsWith("tag:") && !t.crmTags.includes(view.slice(4))) return false;
    if (q) {
      const s = q.toLowerCase();
      const hay = [t.subject, t.member.name, t.member.email, t.member.userId ?? ""].join(" ").toLowerCase();
      if (!hay.includes(s)) return false;
    }
    return true;
  };

  const base = rows.filter(inView);
  const shown = base
    .filter((r) => status === "all" || r.t.status === status)
    .sort((a, b) => +new Date(b.m.last.sentAt) - +new Date(a.m.last.sentAt));
  const oldest = rows.filter((r) => r.m.old).sort((a, b) => +new Date(a.m.waitingSince) - +new Date(b.m.waitingSince));

  const count = (f: (r: (typeof rows)[number]) => boolean) => rows.filter(f).length;
  const tiles: { id: View; k: string; v: number; s: string; warn?: boolean }[] = [
    { id: "today", k: "New today", v: count((r) => r.m.newToday), s: "First message since midnight IST" },
    { id: "pending", k: "Pending", v: count((r) => r.m.pending), s: "Not yet replied" },
    { id: "old", k: "Older than a day", v: count((r) => r.m.old), s: "Waiting over 24 hours", warn: true },
    { id: "all", k: "Needs info", v: count((r) => r.t.status === "needs_info"), s: "AI waiting on a person" },
    { id: "all", k: "Replied today", v: count((r) => r.m.repliedToday), s: "Sent from Gmail" },
  ];

  const heading =
    ({ me: "For me", unread: "Unread", today: "New today", pending: "Pending", old: "Older than a day" } as Record<string, string>)[view] ??
    (view.startsWith("tag:") ? view.slice(4) : label);

  return (
    <div className="layout">
      <nav className="side" aria-label="Views and labels">
        <div>
          <div className="navh">Views</div>
          {(
            [
              ["all", "All threads", rows.length],
              ["me", "For me", count((r) => forMe(r.t))],
              ["unread", "Unread", count((r) => r.m.unread)],
            ] as [View, string, number][]
          ).map(([id, name, n]) => (
            <button key={id} type="button" className="navb" aria-pressed={view === id} onClick={() => setView(id)}>
              <span>{name}</span>
              <span className="n">{n}</span>
            </button>
          ))}
        </div>
        <div>
          <div className="navh">Gmail labels · unread</div>
          {labels.map((l) => {
            const n = count((r) => r.m.unread && (l === ALL_LABEL || r.t.labels.includes(l)));
            return (
              <button key={l} type="button" className="navb" aria-pressed={label === l} onClick={() => setLabel(l)}>
                <span>{l}</span>
                {n > 0 && <span className="badge">{n}</span>}
              </button>
            );
          })}
        </div>
        <div>
          <div className="navh">Our tags · CRM only</div>
          {CRM_TAGS.map((tag) => (
            <button
              key={tag}
              type="button"
              className="navb"
              aria-pressed={view === `tag:${tag}`}
              onClick={() => setView(view === `tag:${tag}` ? "all" : `tag:${tag}`)}
            >
              <span>{tag}</span>
              <span className="n">{count((r) => r.t.crmTags.includes(tag))}</span>
            </button>
          ))}
        </div>
        <p className="hint">Our tags live in the CRM, not in Gmail. Unread counts come from Gmail; opening a thread here never marks it read.</p>
      </nav>

      <main className="main">
        <section className="tiles" aria-label="Overview">
          {tiles.map((t) => (
            <button
              key={t.k}
              type="button"
              className={`tile${t.warn ? " warn" : ""}`}
              aria-pressed={t.id !== "all" && view === t.id}
              onClick={() => {
                if (t.k === "Needs info") {
                  setView("all");
                  setStatus("needs_info");
                } else {
                  setView(view === t.id ? "all" : t.id);
                  setStatus("all");
                }
              }}
            >
              <span className="k">{t.k}</span>
              <span className="v">{t.v}</span>
              <span className="s">{t.s}</span>
            </button>
          ))}
        </section>

        {oldest.length > 0 && view !== "old" && (
          <section className="alert" aria-label="Waiting longest">
            <strong>Older than a day, not yet replied</strong>
            {oldest.map(({ t, m }) => (
              <Link key={t.id} href={`/thread/${t.id}/`} className="oldrow">
                <span className="age">{age(m.waitingSince, now)}</span>
                <span style={{ fontWeight: 600 }}>{t.member.name}</span>
                <span className="ell" style={{ color: "var(--ink2)", flex: "1 1 200px" }}>{t.subject}</span>
                <span className="sub">
                  {STATUS_LABEL[t.status]} · {nameOf(t.assignee)}
                </span>
              </Link>
            ))}
          </section>
        )}

        <div className="row" style={{ justifyContent: "space-between" }}>
          <div className="row">
            <h1>{heading}</h1>
            <span className="sub">{shown.length} threads</span>
          </div>
          <label htmlFor="q" className="sr">Search threads</label>
          <input
            id="q"
            className="search"
            placeholder="Search name, email, User ID or subject"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
        </div>

        <div className="chips" role="group" aria-label="Status">
          {(["all", ...STATUSES] as const).map((s) => (
            <button key={s} type="button" className="chip" aria-pressed={status === s} onClick={() => setStatus(s)}>
              {s === "all" ? "All" : STATUS_LABEL[s]}{" "}
              <span style={{ opacity: 0.75 }}>{base.filter((r) => s === "all" || r.t.status === s).length}</span>
            </button>
          ))}
        </div>

        <div className="card scroll">
          <div className="grid-inbox thead">
            <span />
            <span>Member</span>
            <span>Subject · latest</span>
            <span>Status</span>
            <span>With</span>
            <span style={{ textAlign: "right" }}>Last</span>
          </div>
          {shown.length === 0 && <div className="empty">No threads here.</div>}
          {shown.map(({ t, m }) => (
            <Link key={t.id} href={`/thread/${t.id}/`} className="grid-inbox trow">
              <span className={`dot${m.unread ? " on" : ""}`} aria-label={m.unread ? "Unread in Gmail" : "Read"} />
              <span style={{ display: "flex", flexDirection: "column", minWidth: 0 }}>
                <span className="ell" style={{ fontWeight: m.unread ? 700 : 500 }}>{t.member.name}</span>
                <span className="sub">{t.member.userId ?? "User ID unclear"}</span>
              </span>
              <span style={{ display: "flex", flexDirection: "column", gap: 3, minWidth: 0 }}>
                <span className="ell" style={{ fontWeight: m.unread ? 700 : 500 }}>
                  {t.subject} <span className="sub">· {t.messages.length}</span>
                </span>
                <span className="ell" style={{ color: "var(--muted)", fontSize: 13 }}>{m.last.body.replace(/\s+/g, " ")}</span>
                {t.crmTags.length > 0 && (
                  <span className="row" style={{ gap: 6 }}>
                    {t.crmTags.map((g) => (
                      <TagChip key={g} tag={g} />
                    ))}
                  </span>
                )}
              </span>
              <StatusPill status={t.status} />
              <span style={{ fontSize: 13 }}>{nameOf(t.assignee)}</span>
              <span className="sub" style={{ textAlign: "right" }}>{when(m.last.sentAt, now)}</span>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}
