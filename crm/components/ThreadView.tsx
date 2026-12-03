"use client";

import Link from "next/link";
import { useState } from "react";
import { useStore } from "@/lib/store";
import { CRM_TAGS, TEAM } from "@/lib/mock/threads";
import { C360, MULTI_MATCH } from "@/lib/mock/c360";
import { inr, istDate, istDateTime } from "@/lib/format";
import { StatusPill } from "./StatusPill";
import { Customer360Panel } from "./Customer360Panel";

const nameOf = (id: string) => (id === "ai" ? "AI" : TEAM.find((p) => p.id === id)?.name ?? id);

export function ThreadView({ id }: { id: string }) {
  const { threads, activity, drafts, addComment, toggleTag, assign } = useStore();
  const [tab, setTab] = useState<"conv" | "c360">("conv");
  const [text, setText] = useState("");
  const [showLog, setShowLog] = useState(false);

  const t = threads.find((x) => x.id === id);
  if (!t) return <main className="main"><p>Thread not found. <Link href="/">Back to inbox</Link></p></main>;

  const feed = activity.filter((a) => a.threadId === id).sort((a, b) => +new Date(a.at) - +new Date(b.at));
  const draft = drafts.find((d) => d.threadId === id);
  const c360 = t.member.userId ? C360[t.member.userId] : undefined;
  const matches = MULTI_MATCH[t.member.email];
  const lastFlag = [...feed].reverse().find((a) => a.kind === "ai_red_flag");
  const reviewers = feed.filter((a) => a.author !== "ai").flatMap((a) => a.mentions.filter((m) => m !== "ai"));

  const post = (value: string) => {
    if (!value.trim()) return;
    addComment(id, value.trim());
    setText("");
  };

  return (
    <>
      <header className="top" style={{ borderBottom: 0, paddingBottom: 4 }}>
        <Link href="/" style={{ display: "flex", alignItems: "center", gap: 6, minHeight: 40 }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M15 18l-6-6 6-6" />
          </svg>
          Inbox
        </Link>
        <div style={{ display: "flex", flexDirection: "column", gap: 2, minWidth: 0, flex: "1 1 400px" }}>
          <h1 style={{ fontSize: 18 }}>{t.subject}</h1>
          <span className="sub" style={{ fontSize: 13 }}>
            {t.member.name} · {t.member.email} · {t.labels.filter((l) => l !== "Elite Prime Investor").join(", ")}
          </span>
        </div>
        <StatusPill status={t.status} />
        <label htmlFor="assignee" className="sr">Who has it</label>
        <select
          id="assignee"
          className="btn"
          value={t.assignee ?? ""}
          onChange={(e) => assign(id, e.target.value || null)}
        >
          <option value="">Nobody yet</option>
          {TEAM.map((p) => (
            <option key={p.id} value={p.id}>{p.name}</option>
          ))}
        </select>
        {t.gmailDraftId && (
          <a className="btn primary" href="#" onClick={(e) => e.preventDefault()} title="Opens the draft in Gmail in the live version">
            Open draft in Gmail
          </a>
        )}
      </header>

      <div className="tabs" role="tablist" aria-label="Thread views">
        <button role="tab" className="tab" aria-selected={tab === "conv"} onClick={() => setTab("conv")}>
          Conversation &amp; draft
        </button>
        <button role="tab" className="tab" aria-selected={tab === "c360"} onClick={() => setTab("c360")}>
          Customer 360
        </button>
      </div>

      {tab === "c360" ? (
        <Customer360Panel data={c360} matches={matches} />
      ) : (
        <div className="cols">
          <section className="wide" aria-label="Conversation">
            {t.messages.map((m) => (
              <article key={m.id} className={`card pad${m.outgoing ? " out" : ""}`}>
                <div className="msg-head">
                  <strong>{m.from}{m.unread && <span className="sub"> · unread in Gmail</span>}</strong>
                  <span className="sub">{istDateTime(m.sentAt)}</span>
                </div>
                <p className="msg-body">{m.body}</p>
                {m.attachments && <span className="sub">Attachments: {m.attachments.join(", ")}</span>}
              </article>
            ))}

            {t.status === "ai_drafting" && (
              <article className="card pad draft" aria-live="polite">
                <strong>AI is drafting…</strong>
                <span className="sub">The draft will be saved in Gmail and the person who asked will be tagged.</span>
              </article>
            )}

            {t.status === "needs_info" && lastFlag && (
              <article className="card pad flag">
                <strong style={{ color: "var(--warn)" }}>Red flag: nothing drafted</strong>
                <p className="msg-body">{lastFlag.text}</p>
                {matches && (
                  <div className="row">
                    {matches.map((mm) => (
                      <button key={mm.userId} type="button" className="btn" onClick={() => post(`@AI she is ${mm.userId}, resume`)}>
                        Use {mm.userId} and re-tag AI
                      </button>
                    ))}
                  </div>
                )}
              </article>
            )}

            {draft && t.status !== "ai_drafting" && (
              <article className="card pad draft">
                <div className="row">
                  <strong>AI draft</strong>
                  <span className="tag mine">Saved as Gmail draft · not sent</span>
                  <span className="sub" style={{ marginLeft: "auto" }}>
                    {draft.run.length} agents · {Math.round(draft.run.reduce((s, r) => s + r.ms, 0) / 1000)} s · ${draft.costUsd.toFixed(2)}
                  </span>
                </div>
                <p className="msg-body">{draft.body}</p>
                <div className="row">
                  <button type="button" className="btn" onClick={() => setShowLog(!showLog)}>
                    {showLog ? "Hide run log" : "Show run log"}
                  </button>
                  <button type="button" className="btn" onClick={() => setText("@AI redraft: ")}>
                    Redraft with a note
                  </button>
                </div>
                {showLog && (
                  <div className="scroll">
                    <table className="table">
                      <thead>
                        <tr><th>Agent</th><th>Note</th><th className="num">Time</th><th className="num">Tokens in / out</th></tr>
                      </thead>
                      <tbody>
                        {draft.run.map((r) => (
                          <tr key={r.agent}>
                            <td><strong>{r.agent}</strong></td>
                            <td>{r.note}</td>
                            <td className="num">{(r.ms / 1000).toFixed(0)} s</td>
                            <td className="num">{inr(r.inputTokens)} / {inr(r.outputTokens)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </article>
            )}

            <section className="card pad" aria-label="Team activity">
              <h2>
                Team activity <span className="sub" style={{ fontWeight: 400 }}>· internal, never in the email</span>
              </h2>
              {feed.length === 0 && <span className="sub">No comments yet. Type @AI to ask for a draft.</span>}
              {feed.map((a) => (
                <div key={a.id} className="feed">
                  <span className={`av${a.author === "ai" ? " ai" : ""}`} aria-hidden="true">
                    {a.author === "ai" ? "AI" : nameOf(a.author).slice(0, 1)}
                  </span>
                  <div style={{ display: "flex", flexDirection: "column", gap: 2, minWidth: 0 }}>
                    <span style={{ fontSize: 13 }}>
                      <strong>{nameOf(a.author)}</strong> <span className="sub">{istDateTime(a.at)}</span>
                    </span>
                    <span>{a.text}</span>
                  </div>
                </div>
              ))}
              <form
                className="row"
                onSubmit={(e) => {
                  e.preventDefault();
                  post(text);
                }}
              >
                <label htmlFor="comment" className="sr">Comment</label>
                <input
                  id="comment"
                  className="composer"
                  placeholder="Comment, @AI to draft, @Saurav to ask a senior"
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                />
                <button type="submit" className="btn dark">Post</button>
              </form>
            </section>
          </section>

          <aside className="narrow" aria-label="Key facts and tags">
            <section className="card pad">
              <h2>Key facts</h2>
              {c360?.plan ? (
                <div className="kv">
                  <span><em>Plan date</em><strong>{istDate(c360.plan.snapshotDate)}</strong></span>
                  <span><em>Risk</em><strong>{c360.plan.riskProfile}</strong></span>
                  <span><em>Portfolio</em><strong>Rs {inr(c360.holdings.reduce((s, h) => s + h.currentValue, 0))}</strong></span>
                  <span>
                    <em>SIP ideal / running</em>
                    <strong>
                      {inr(c360.plan.idealSipAmount ?? 100000)} / {inr(c360.holdings.flatMap((h) => h.sips).reduce((s, x) => s + x.amount, 0))}
                    </strong>
                  </span>
                </div>
              ) : (
                <span className="sub">{matches ? `${matches.length} accounts match this email.` : "No valid plan found."}</span>
              )}
              {c360?.notes[0] && <p className="msg-body alert" style={{ fontSize: 13 }}>{c360.notes[0]}</p>}
              <button type="button" className="btn primary" style={{ justifyContent: "center" }} onClick={() => setTab("c360")}>
                Open full Customer 360
              </button>
            </section>
            <section className="card pad" aria-label="Our tags">
              <h2>Our tags</h2>
              <div className="tagpick">
                {CRM_TAGS.map((g) => (
                  <button key={g} type="button" aria-pressed={t.crmTags.includes(g)} onClick={() => toggleTag(id, g)}>
                    {g}
                  </button>
                ))}
              </div>
              <span className="sub">Stored in the CRM only; Gmail labels stay as they are.</span>
            </section>
            {reviewers.length > 0 && (
              <section className="card pad">
                <h2>Tagged on this thread</h2>
                <span>{[...new Set(reviewers)].map(nameOf).join(", ")}</span>
              </section>
            )}
          </aside>
        </div>
      )}
    </>
  );
}
