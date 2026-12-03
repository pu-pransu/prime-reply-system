"use client";

import { useState } from "react";
import type { Customer360 } from "@/lib/types";
import { SYNC } from "@/lib/mock/c360";
import { inr, istDate, istDateTime } from "@/lib/format";

const SECTIONS = ["Summary", "Allocation", "Ideal portfolio", "SIP plan", "Holdings", "Lumpsum", "Submissions"] as const;
type Section = (typeof SECTIONS)[number];

const tone = (v: string) =>
  ["Done", "On track", "SUBMITTED", "COMPLETED"].includes(v) ? "good" : ["Not started", "INVALID", "Not in plan"].includes(v) ? "bad" : "";

export function Customer360Panel({
  data,
  matches,
}: {
  data?: Customer360;
  matches?: { userId: string; summary: string }[];
}) {
  const [sec, setSec] = useState<Section>("Summary");
  const [progress, setProgress] = useState(false);

  if (!data) {
    return (
      <div className="cols">
        <section className="wide card pad">
          <h2>Customer 360</h2>
          {matches ? (
            <>
              <p className="alert" style={{ margin: 0 }}>
                {matches.length} accounts match this email in Mapping. Pick one; they are never merged.
              </p>
              {matches.map((m) => (
                <div key={m.userId} className="card pad">
                  <strong>{m.userId}</strong>
                  <span className="sub">{m.summary}</span>
                </div>
              ))}
            </>
          ) : (
            <p>No Customer 360 record for this sender.</p>
          )}
        </section>
      </div>
    );
  }

  const plan = data.plan;
  const totalNow = data.holdings.reduce((s, h) => s + h.currentValue, 0);
  const invested = data.holdings.reduce((s, h) => s + h.investedValue, 0);
  const running = data.holdings.flatMap((h) => h.sips.map((s) => ({ fund: h.fund, ...s })));
  const idealSip = plan?.idealSipAmount ?? 100000;
  const fetchAfterPlan = plan && data.fetchDate ? data.fetchDate >= plan.snapshotDate.slice(0, 10) : true;

  return (
    <>
      <div className="strip">
        <span><strong style={{ color: "var(--ink)" }}>{data.userId}</strong> · {data.puUserId} · file {data.file}</span>
        <span>Plan date <strong style={{ color: "var(--ink)" }}>{plan ? istDate(plan.snapshotDate) : "none"}</strong></span>
        <span>
          Portfolio fetched <strong className={fetchAfterPlan ? "" : "bad"}>{data.fetchDate ? istDate(data.fetchDate) : "never"}</strong>
        </span>
        <span>
          Sheets synced {istDateTime(SYNC.lastSuccess)} · <span className={SYNC.status === "OK" ? "good" : "bad"}>{SYNC.status}</span>
        </span>
        <span className="sub" style={{ marginLeft: "auto" }}>Read-only · same data as the Customer 360 tool</span>
      </div>

      <div className="cols">
        <nav className="secnav" aria-label="Customer 360 sections">
          {SECTIONS.map((s) => (
            <button key={s} type="button" className="navb" aria-pressed={sec === s} onClick={() => setSec(s)}>
              {s}
            </button>
          ))}
        </nav>

        <main className="wide">
          <div className="row">
            <h1>{sec}</h1>
            {sec === "Allocation" && (
              <div className="seg" role="group" aria-label="Allocation view">
                <button type="button" aria-pressed={!progress} onClick={() => setProgress(false)}>Plan</button>
                <button type="button" aria-pressed={progress} onClick={() => setProgress(true)}>Progress</button>
              </div>
            )}
          </div>

          {!plan && sec !== "Holdings" && sec !== "Submissions" && sec !== "Summary" ? (
            <p className="card pad">No valid plan for this member yet.</p>
          ) : null}

          {sec === "Summary" && (
            <div className="ktiles">
              {[
                ["Portfolio value", `Rs ${inr(totalNow)}`, `Invested ${inr(invested)}`],
                ["Risk profile", plan?.riskProfile ?? "—", plan ? `Plan created ${istDate(plan.createdAt)}` : "No valid plan"],
                [
                  "Ideal SIP",
                  `Rs ${inr(idealSip)}`,
                  `${plan?.idealSipAmount === null ? "Default, SIP step skipped · " : ""}Running ${inr(running.reduce((s, r) => s + r.amount, 0))}`,
                ],
                [
                  "Plan progress",
                  `${data.progress.filter((p) => p.status === "Done").length} of ${data.progress.length} steps`,
                  `${data.progress.filter((p) => p.status === "Partly").length} partly, ${data.progress.filter((p) => p.status === "Not started").length} not started`,
                ],
                ["Plan date", plan ? istDate(plan.snapshotDate) : "—", "allocationSnapshotDate"],
                ["Portfolio fetched", data.fetchDate ? istDate(data.fetchDate) : "—", fetchAfterPlan ? "After plan date" : "Before plan date: holdings may be stale"],
                ["Lumpsum tool", data.lumpsumTool ? `Rs ${inr(data.lumpsumTool.amount)}` : "—", data.lumpsumTool ? `Saved ${istDate(data.lumpsumTool.savedAt)} · advisory only` : "Nothing saved"],
                ["Preferences", plan ? `Gold ${plan.preferences.goldSilver} · Global ${plan.preferences.global}` : "—", plan?.preferences.emergency ?? ""],
              ].map(([k, v, s]) => (
                <div key={k} className="card pad" style={{ gap: 4 }}>
                  <span className="sub">{k}</span>
                  <strong style={{ fontSize: 20 }}>{v}</strong>
                  <span className="sub">{s}</span>
                </div>
              ))}
            </div>
          )}

          {sec === "Allocation" && plan && !progress && (
            <Table
              head={["Group", "Ideal %", "On plan date %", "Gap", ""]}
              rows={plan.allocation.map((a) => [
                a.group,
                String(a.idealPct),
                String(a.snapshotPct),
                (a.idealPct - a.snapshotPct > 0 ? "+" : "") + (a.idealPct - a.snapshotPct),
                <div key="b" className="bar" style={{ width: 160 }}><div style={{ width: `${a.idealPct}%` }} /></div>,
              ])}
              num={[1, 2, 3]}
            />
          )}
          {sec === "Allocation" && plan && progress && (
            <Table
              head={["Plan step", "On plan date (Rs)", "Today (Rs)", "Status"]}
              rows={data.progress.map((p) => [p.step, inr(p.planValue), inr(p.today), p.status])}
              num={[1, 2]}
              note="Plan-date value vs today from Holdings; 8% market-noise band."
            />
          )}
          {sec === "Ideal portfolio" && plan && (
            <Table
              head={["Fund", "Category", "Ideal %", "Ideal (Rs)"]}
              rows={data.idealFunds.map((f) => [f.fund, f.category, String(f.idealPct), inr(Math.round((totalNow * f.idealPct) / 100))])}
              num={[2, 3]}
            />
          )}
          {sec === "SIP plan" && plan && (
            <Table
              head={["Fund", "Plan SIP / month", "Running", "Source", "Status"]}
              rows={[
                ...plan.sips.map((s) => {
                  const r = running.find((x) => x.fund === s.fund);
                  return [s.fund, inr(s.amount), inr(r?.amount ?? 0), r ? (r.external ? "External" : "PowerUp") : "—", r ? "On track" : "Not started"];
                }),
                ...running
                  .filter((r) => !plan.sips.some((s) => s.fund === r.fund))
                  .map((r) => [r.fund, "—", inr(r.amount), r.external ? "External" : "PowerUp", "Not in plan"]),
              ]}
              num={[1, 2]}
              note={plan.idealSipAmount === null ? "SIP step skipped: the app uses Rs 1,00,000 a month as the default." : undefined}
            />
          )}
          {sec === "Holdings" && (
            <Table
              head={["Fund", "Category", "Current", "Invested", "XIRR", "Exit load", "STCG / LTCG"]}
              rows={data.holdings.map((h) => [
                h.fund,
                h.category,
                inr(h.currentValue),
                inr(h.investedValue),
                h.xirr === null ? "—" : `${h.xirr}%`,
                inr(h.exitLoad),
                `${inr(h.stcg)} / ${inr(h.ltcg)}`,
              ])}
              num={[2, 3, 4, 5, 6]}
              note="Live portfolio from the Holdings tab, Rs."
            />
          )}
          {sec === "Lumpsum" && plan && (
            <Table
              head={["Source", "From", "To", "Amount (Rs)", "Mode"]}
              rows={[
                ...plan.lumpsum.map((l) => [
                  "Plan",
                  `${l.fromFund} (${l.action.toLowerCase()})`,
                  l.toFund ?? "—",
                  l.amount ? inr(l.amount) : "—",
                  l.mode ?? l.reason,
                ]),
                ...(data.lumpsumTool
                  ? data.lumpsumTool.split.map((s) => [
                      `Lumpsum tool, ${istDate(data.lumpsumTool!.savedAt)}`,
                      "New money",
                      s.fund,
                      inr(s.amount),
                      "Saved, advisory only",
                    ])
                  : []),
              ]}
              num={[3]}
            />
          )}
          {sec === "Submissions" && (
            <Table
              head={["Form", "Submitted", "Status", "Key answers"]}
              rows={data.submissions.map((s) => [s.form, istDate(s.submittedAt), s.status, s.summary])}
              note="Latest SUBMITTED or COMPLETED row is the one used. INVALID = replaced or reset."
            />
          )}

          {(sec === "Summary" || sec === "SIP plan") && data.notes.length > 0 && (
            <div className="alert">
              <strong>Things a reviewer should know</strong>
              {data.notes.map((n) => (
                <span key={n}>{n}</span>
              ))}
            </div>
          )}
        </main>
      </div>
    </>
  );
}

function Table({ head, rows, num = [], note }: { head: string[]; rows: React.ReactNode[][]; num?: number[]; note?: string }) {
  return (
    <>
      <div className="card scroll">
        <table className="table">
          <thead>
            <tr>
              {head.map((h, i) => (
                <th key={i} className={num.includes(i) ? "num" : ""}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r, ri) => (
              <tr key={ri}>
                {r.map((c, ci) => (
                  <td key={ci} className={[num.includes(ci) ? "num" : "", typeof c === "string" ? tone(c) : "", ci === 0 ? "" : ""].join(" ")}>
                    {ci === 0 ? <strong style={{ fontWeight: 500 }}>{c}</strong> : c}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {note && <span className="sub">{note}</span>}
    </>
  );
}
