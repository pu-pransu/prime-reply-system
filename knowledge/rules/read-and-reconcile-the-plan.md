---
title: "Read and reconcile the plan"
status: carried-over
source: prateek-email-assistant@db909c1 guidance/operating-guide.md v0.8
owner: TBD
last_verified: 2026-11-19
used_by: "plan, review"
---

# Read and reconcile the plan

Obtain the complete latest authorised Customer 360/Apps Script JSON. Verify deployment, investor identity, snapshot, risk profile and monthly budget. If unavailable, use the current Customer 360 data files as described in knowledge/data/customer360-data.md (Mapping tab in the common file, then the investor's own user file), or supplied JSON with its date, or identify the precise missing input. The old single sheet is frozen since 19 November 2026 and is not a current source. Match both the row's user ID and the JSON user ID. Concatenate every JSON content segment. Do not imply current verification from an old sync snapshot. Before advising, confirm the plan is not superseded: a SUBMITTED preferences record or Customer 360 reset later than the plan's allocationSnapshotDate + 1 day (IST calendar days) means the recreated plan is pending. In that case give no fund-level advice from the old plan and follow PS-20.

Read existing-portfolio and SIP branches and all transfer legs. Reconcile repeated source outflows and retained amounts. Distinguish full exits, partial reductions, retained holdings, fresh contributions, core and excluded holdings. Deduplicate scheme variants deliberately; disclose whether counting positions, distinct schemes or positive SIP destinations. Keep the denominators for existing portfolio and monthly contributions separate.

Explain source, destination, amount, schedule and purpose of each relevant switch. Do not infer tax amounts or fund names from undocumented flags or ISINs. A risk grouping in a plan is not the same as an AMC scheme Riskometer. Do not call equity safe because it sits in a relative lower-risk group.
