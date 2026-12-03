# Knowledge index

Read this file first. Paths are relative to the plugin root.

Only content in `knowledge/` may be used in customer replies. Anything in `learning/` (including `learning/legacy/`, the archived pre-December knowledge files) is history or a candidate and must never be quoted to a customer.

## Knowledge bank: customer answers (all agents)

`knowledge/bank/` is the single source of customer answers. It was built on 3 Dec 2026 from 886 sent replies (Dec 2025 – Dec 2026) and merged with the earlier knowledge bank. Emails won every conflict, and the newest email beat older ones.

1. Search `knowledge/bank/index.json`: match the customer's words against each entry's `keywords` and `variants`.
2. Open the topic file and read only the matching entries (`## XX-NN · question`).
3. Respect each entry's **Verify before quoting** line (time-sensitive facts) and **Status**. Do not quote a `needs-owner-decision` entry as settled. Flag it in the brief.

`knowledge/bank/README.md` lists the topics and the items waiting on an owner decision. Writing style is in `knowledge/bank/voice.md`.

| Agent | Usual topics |
| --- | --- |
| Orchestrator | membership, support-call, family-accounts, account-ops (to build the question map and spot red flags) |
| Advisory | plans-differ, fund-count-overlap, fund-choice, arbitrage-parking, gold-silver, global-gift, risk-profile, plan-status, existing-sips, sip-ops, sell-switch-tax, debt-emergency, exclusions-retain, goals-lumpsum |
| App | app-sync, sip-ops, account-ops, plus `knowledge/app-screens/` |
| Writer | voice, plus the entries named in the briefs |

## Rules for every agent

| Topic | File |
| --- | --- |
| Authority and evidence | `knowledge/rules/authority-and-evidence.md` |
| Human review and adoption | `knowledge/rules/human-review-and-adoption.md` |
| Mail safety and concurrency | `knowledge/rules/mail-safety.md` |
| Understand the request | `knowledge/rules/understand-the-request.md` |
| Source authority and freshness | `knowledge/rules/source-authority.md` |
| Read and reconcile the plan (Advisory, Reviewer) | `knowledge/rules/read-and-reconcile-the-plan.md` |
| Implementation checks (Advisory, Reviewer) | `knowledge/rules/implementation-checks.md` |

## Data (Advisory agent only)

| Topic | File |
| --- | --- |
| Where Customer 360 lives and how to look up an investor | `knowledge/data/customer360-data.md` |
| How to read and check the plan JSON | `knowledge/data/json-review.md` |
| What every plan field means, plan status, actions, progress, lump sum plans, and where each shows in the app (Advisory reads this first) | `knowledge/data/plan-json-fields.md` |
| Worked examples: reading real-plan patterns (made-up figures) | `knowledge/data/plan-worked-examples.md` |

## App screens (App agent)

Three screens written (allocation plan, SIP plan and funds, lumpsum tool). See `knowledge/app-screens/README.md`. For screens not covered, use `knowledge/bank/app-sync.md`.

## Gaps

If no bank entry matches the email, say so in the brief instead of improvising.
