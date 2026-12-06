---
id: DATA-03
status: current
used_by: advisory
source: Customer 360 tool code (Apps Script Code.gs, 3 Dec 2026 build with the Lumpsum tab), sync SQL, lumpsum sync, HANDOVER. No customer data.
---

# How to read a Customer 360 plan

This guide explains what the fields in Customer 360 mean, how the Customer 360 tool turns them into actions, and where the customer sees each one in the app. Use it together with `customer360-data.md` (where to find a customer) and `json-review.md` (the checks to run before advising).

You are the only agent that reads this data. Never copy raw JSON, IDs, phone numbers, emails or folio numbers into a brief or a reply.

## 1. Which rows to read

| Tab (file) | One row per | What to take |
|---|---|---|
| Mapping (common) | customer | USER_ID (starts with U, the join key), FILE_LINK, FETCH_DATE (last MF Central pull) |
| Meta (common) | sync | B1 = last successful refresh (IST). B3 = OK or FAILED. Anything newer than B1 is not in the data yet. |
| Funds, ISIN's (common) | ISIN | Fund name, category, AMC, exit-load rules, lock-in. Use them to turn an ISIN into a name. |
| Allocation (user file) | customer (`<USER_ID>_ALLOCATION`) | The current plan JSON. It is overwritten when the plan is regenerated, so there is no history. Join CONTENT, CONTENT_2 … CONTENT_8 in order before parsing. |
| Strategy (user file) | questionnaire attempt | Take the latest SUBMITTED or COMPLETED row. INVALID means it was replaced or reset. NOT_INITIATED means it was opened but not filled in. |
| Preferences (user file) | questionnaire attempt | Same status rules. Gold & Silver, Global US, emergency fund, categories to exit. |
| Holdings (user file) | customer × fund | Current value, invested value, gains, exit load, SIPs (see section 6). |
| Lumpsum (user file) | fund × lump sum plan | Plans from the Lump Sum Invest tool. Use only rows where IS_LATEST is TRUE, unless the customer refers to an older plan (see section 7). |
| Lumpsum Chat (user file) | chat message | What the customer asked the lump sum tool and what it answered. |

JSON timestamps (createdAt, updatedAt, allocationSnapshotDate) are Unix epoch milliseconds in UTC. Add 5:30 for IST. **All percentages in the plan JSON are fractions**: 0.05 means 5%. The Lumpsum tabs are different: there the percentages are text such as "10.50%".

## 2. Is the plan current? (plan status)

The tool gives each plan one status. Work it out the same way:

| Status | Meaning | What to do |
|---|---|---|
| NO_PLAN | No Allocation row | No plan advice. Check whether the questionnaire is done (PS-05). |
| UNREADABLE | The JSON can't be parsed (often a missing CONTENT_n segment) | Tag a human. Don't guess. |
| NOT_GENERATED | Row exists but holds no plan | Treat as plan pending (PS-05). |
| NO_SUBMISSION | Plan exists but there is no valid Strategy or Preferences row | Flag it for a human. The plan's inputs can't be checked. |
| OUTDATED | The latest SUBMITTED or COMPLETED Strategy or Preferences row was updated **after the plan's createdAt** | The plan is superseded. Give no fund names, amounts or SIP splits from it. Follow PS-20 (new plan within 48 hours). |
| LATEST | The plan date is on or after the latest submission | Use it. |

**Compare with createdAt, not allocationSnapshotDate.** The snapshot date is the portfolio date the plan was built on, and it is usually the day before the questionnaire and the plan. On real plans (3 Dec 2026) a plan created hours after the submission, and matching it, would look OUTDATED if compared with the snapshot date. If the submission is later than createdAt but every input check below matches, say so and let a human confirm. Ignore NOT_INITIATED and INVALID rows, even when their updatedAt is later.

The Customer 360 tool's status label used the snapshot date as of 3 Dec 2026, so it may show "Not the latest plan" for a fresh plan. Trust the rule above.

**Which plan did the customer see?** The Allocation row is overwritten on each regeneration; there is no history. If the email was sent before createdAt, the customer was looking at an earlier plan. Don't argue with their figures; say the plan has since been refreshed and answer from the current one.

**Input checks.** Before advising, compare the plan against the latest valid submissions:
- idealRiskProfile against Strategy riskProfile.
- idealSipAmount against the SIP amount in Strategy, including an opt-out. If idealSipAmount is null, the app uses ₹1,00,000.
- recommendation.goldAndSilverPreference and globalPreference against the Preferences answers.

A mismatch means the customer will see a different plan from the one you are reading. Say so in the brief and tag a human. Don't advise on either version.

## 3. Plan JSON: top level

| Field | Meaning | In the app |
|---|---|---|
| allocationSnapshotDate | Portfolio date the plan was built on (the "plan date") | "Reviewed on [date]" on the Allocation plan and SIP plan pages |
| createdAt / updatedAt | When the plan was generated or changed | not shown |
| idealRiskProfile | Strategy, for example BALANCED | Strategy badge, "[Strategy] fits you" |
| corePortfolioValue | Money the plan works on (₹). Goal-based and emergency money are outside it. | Strategy card "Core Portfolio" |
| idealSipAmount | Monthly SIP budget (₹), or null | "SIPs of ₹X/mo" / "Recommendation for SIP of ₹X/mo" |
| planDurationInMonth | Overall plan window. It can be longer than the SWP legs (for example 6 vs 3). Use each leg's swpDurationInMonths for steps. | not shown |
| allocationPlanCount, _id, userId | Plan count and IDs. Not for replies. | not shown |
| emergency (top level) | Often null. Use recommendation.emergency. | not shown |

## 4. allocationStrategy: the target mix

`allocationStrategy.lumpsum` is the **Allocation plan** (money already invested). `allocationStrategy.sip` is the **SIP plan** (monthly money). They are two separate ideal mixes, so they can differ (PD-01). Each holds three lists:

- **groupWiseAllocations**: one row per risk group (High Risk, Medium Risk, Low Risk, Gold & Silver), with idealAllocationPercentage. In the app: the Strategy card, as current → ideal per group.
- **categoryWiseAllocations**: one row per category, with snapshotAllocationPercentage (current), idealAllocationPercentage (target) and fund counts (idealAllocationFundCount absolute, minimum and maximum, against snapshotAllocationFundCount). In the app: the category list on the Allocation plan page ("Increase/Decrease by N%") and "Diversify from N to M funds".
- **fundWiseAllocations**: one row per fund, with isin, category, group, segment, snapshotAllocationPercentage, and idealAllocationPercentage as absolute with lowerLimit and upperLimit.
  - Only funds with **segment = CORE** are in the plan. Other segments (SATELLITE, STRATEGIC, EMERGENCY, GOAL_BASED) are "Outside plan": the app lists them under "The investments below will remain unchanged based on your preferences". Their snapshot % can be a share of core plus outside money, so weights may add past 100%.
  - Group codes: HIGH_RISK, MEDIUM_RISK, LOW_RISK, SILVER_AND_GOLD (the app's "Gold & Silver"), GLOBAL_US, HYBRID, DEBT_AND_ARBITRAGE, CHILDREN, RETIREMENT, OTHER, SECTORAL, INDEX, EMERGENCY.
  - Fund-level idealAllocationFundCount is null. SIP plan rows have no snapshot fields; current SIPs come from Holdings.
  - In the SIP plan, absolute × idealSipAmount = the monthly SIP for that fund, rounded to a multiple of ₹100. These should add up to 100%. If they don't, flag it.

`allocationStrategy.recommendation` holds the Preferences answers the plan used: emergency, globalPreference, goldAndSilverPreference and globalAboveThreshold.

**The targets are interim goals, not final.** The Allocation, SIP and lump sum plans together move the portfolio towards the ideal, and we review it periodically (quarterly or periodically are both fine to say). A category can still sit below its range after one round. Don't call any target "your final allocation".

## 5. lumpsumRecommendations: the switches

One entry per **sell fund and buy leg**: a fund that moves into three buy funds appears three times, each entry with one targetAllocationFund. **Group the entries by isin and add up the legs** before talking about a fund. Each entry is for a held fund the plan touches (the sell side):

| Field | Meaning |
|---|---|
| isin | Fund to sell or flag |
| sellReasons, sellTags | Why (codes below). They can differ (sellReasons empty, sellTags filled). Use both together, as the tool does. |
| stcg | true means part is kept for now to avoid short-term capital gains tax. The app shows it as **Sell later**. |
| lockin | true means part is locked in (ELSS) and can't be sold yet |
| highExposureTargetPercentage | Cap per fund, for concentration and high-exposure reasons |
| missedGains | ₹ missed against better funds (MISSED_GAINS) |
| recommendationStatus / DisplayText | What the app shows for this fund |
| targetAllocationFund[] | Where the money goes (buy legs). **null or an empty list means no switch now**: watch only, or (with stcg or lockin true) held as Sell later. |
| currentWealthAtAllocation | Value of the sell fund at the plan date (₹) |
| insignificantAllocationPercentage | The fund's own share of core at the plan date, not a threshold |
| invalidationType, underReviewAfterCompletion, recommendationStatusReason(Header) | Status details for the app. If set, mention only what the app shows. |

Each buy leg has: isin, partialTransferAmount (₹ to move) and partialTransferPercentage (share of the **sell** fund), **transferType** (LUMPSUM or SWP), swpAmount and swpDurationInMonths, buyReasons, buyTags, importantNotes[].text (the app's "Important Note"), xirrDiff and xirrDiffDurationInMonths.

**How each switch is done** (this is what the app's "Steps to Reallocate" shows):
- LUMPSUM: redeem ₹X from the sell fund, wait for the bank credit (usually 3 to 4 working days), then invest the same amount in the buy fund as a lump sum.
- SWP: set up an SWP of ₹swpAmount a month for swpDurationInMonths months from the sell fund, and invest each instalment in the buy fund. swpAmount is rounded up, so swpAmount × months can be a few rupees over partialTransferAmount. That is expected.
- If the platform won't allow an SWP, the fallback is to redeem the same amount manually each month (ST-04).

**Sell reason codes** (the app's wording is on the right):

| Code | Says |
|---|---|
| CONCENTRATION_RISK | Concentration risk in this fund (keep each fund up to N%) |
| NEAR_CONCENTRATION_RISK | Close to the concentration limit |
| HIGH_EXPOSURE | High exposure in [category] (keep each fund up to N%) |
| TOO_MANY_FUNDS | Too many funds in [category] |
| INSIGNIFICANT_ALLOCATION | Very small holding |
| CATEGORY_NOT_RECOMMENDED | [category] is not part of the recommended strategy |
| REALLOCATED_PREFERENCE | Reallocated as per your preferences (for example gold or global set to No, or a category to exit) |
| MISSED_GAINS | ₹X missed gains versus better funds |
| POOR_PERFORMANCE | Poor performance |
| FULLY_OPTIMISED_FOR_STCG_EXIT-LOAD | The sale is sized to avoid short-term tax and exit load. Inferred from real plans: confirm with the advisory team before explaining it in detail. |
| NOT_FULLY_OPTIMISED_FOR_STCG_EXIT-LOAD | Some short-term tax or exit load applies. Point to the app's Taxation figures. Inferred; confirm. |
| PARTIAL_SELL_TAX | Partly sold now, the rest later, for tax. Inferred; confirm. |

highExposureTargetPercentage is the per-fund cap. It is 0 on a full exit, and it can equal the current share on a fund held as Sell later.

**Buy reason codes** (in buyReasons and buyTags; they can differ on the same leg, so use both): TOP_RANKED_FUND (top ranked in its category), INCREASES_EXPOSURE / ADDS_EXPOSURE (in [category]), IMPROVES_DIVERSIFICATION, CONSOLIDATES_FUNDS.

A buy fund is not always rank 1. The app's Important Note explains why (for example an index fund at small portfolio sizes, or a fund the customer already holds). Explain with the reason codes and the note. Don't invent a reason.

### Per-fund action (how the tool and the app label each fund)

Work out before (current holding ₹), sold (sum of the sell legs) and bought (sum of the buy legs) for each fund:

| Action | Rule | App filter |
|---|---|---|
| Sell | Not CORE is excluded first. Then sold > 0 and nothing left. | Sell |
| Partial sell | sold > 0 and something left (often stcg or lockin) | Sell, the rest under Sell later |
| Buy new | bought > 0, not held now | Buy |
| Buy more | bought > 0, already held | Buy |
| Hold | Held, no switch. May be flagged "watch only" or "for later". | No action or Sell later |
| Target only | In the target mix, nothing moved in now. Usually built through SIP. | Ideal portfolio tab |
| Outside plan | segment is not CORE | Unchanged |

## 6. SIP plan actions and Holdings

For each fund, compare the planned monthly amount (fundWise absolute × idealSipAmount) with the running SIP in Holdings (sipActive, sipAmount, SIP_ENTITIES):

- **Start**: planned > 0, nothing running.
- **Stop**: planned 0, SIP running.
- **Increase / Decrease**: both > 0 and differ by ₹1 or more.
- **No action**: they match.
- **Not in SIP plan**: running SIP on a fund the SIP plan doesn't list.

**Gold and global are netted.** The SIP plan gives the customer's own gold or global funds 0% and puts the whole bucket target on the parking fund. That 0% is **not** a stop instruction. Net the running gold or global SIPs against the target:
- Target above the running SIPs: keep them, and the shortfall goes to the parking fund.
- Equal: no change.
- Below: cut the excess starting from the smallest SIP.

See GS-03, AP-12 and ES-07. A Stop or Decrease on a restricted gold fund may not be restartable, so ask the customer to check Active SIPs first.

**Holdings fields:**
- CURRENT_VALUE and INVESTED_VALUE (₹).
- XIRR (%), FIRST_INVESTED_ON (epoch ms).
- STCG_GAINS, LTCG_GAINS and EXIT_LOAD: ₹ if sold today. They match the app's Taxation block (section 5 of the Allocation plan page).
- lock-in units.
- SIP_ENTITIES: detectedAmount ₹/month. EXTERNAL means the SIP runs outside PowerUp.
- UPDATED_AT.

Holdings come from MF Central (Mapping FETCH_DATE), so a SIP or redemption done after that date isn't there yet. UPDATED_AT is an IST text date, not epoch. Blank SIP fields mean no SIP was detected, which isn't proof there is none: ask the customer to check Active SIPs.

If a running SIP's ISIN is close to but not the same as a planned fund's ISIN (same fund, different plan or option), don't treat them as the same fund. Flag it for a human.

A category the customer chose to exit can still have a target and be held, when the sale is deferred for tax (stcg) or lock-in. Explain that it will be sold later, as Sell later shows.

## 7. Has the customer done it? (progress)

Compare the holding values at the plan date with Holdings today. Compare **values, not units**, and allow for market movement:

- The noise threshold is 8% of the holding at the plan date. Smaller changes may be the market alone.
- A sell or buy counts as **done** when the moved amount is at least 85% of the target. It counts as **partly done** when the moved amount is above the larger of the noise threshold and 20% of the target.
- A buy of a new fund counts as done when today's value is at least 85% of the planned buy.

Use this when the customer says "I've done the switch" or "the app still shows it" (PS-11). Recent transactions may not be in Holdings yet (FETCH_DATE). If Holdings and what the customer says don't match, that is a holdings mismatch: tag a human.

## 8. Lump sum plans (Lump Sum Invest tool)

These are plans for **new one-time money**, made by the customer in the app (APP-03). They sit on top of the Allocation plan and never push a category outside its range. A customer can have many plans. Use the IS_LATEST row unless they refer to another.

- **Lumpsum Plans** (common file), one row per plan:
  - LUMP_SUM_AMOUNT, PLAN_AT (IST).
  - MODE: one_go or instalments, with INSTALMENT_COUNT.
  - TOTAL_PLACED, FUNDS_TOUCHED.
  - PLAN_SOURCE: engine, or rerun if the customer re-ran it.
  - CATEGORY_IMPACT: per category, the bucket, range, before % → after %, amount added and verdict (for example In-line).
  - NOT_RECOMMENDED and EXCLUDED: ISIN:reason.
- **Lumpsum** (user file), one row per fund per instalment:
  - INSTALMENT_NO and INSTALMENT_LABEL, plus DUE_FROM and DUE_TO (the 7-day window).
  - FUND_NAME, CATEGORY, BUCKET, AMOUNT.
  - BEFORE_PCT and AFTER_PCT, against CATEGORY_LOWER and CATEGORY_UPPER.
  - ALREADY_HELD, NEW_TO_PORTFOLIO, FUND_RATING, PRIORITY_RANK.

The gold share is parked in an arbitrage fund while gold funds take no fresh money. The app asks the customer to move it later (AP-02).

## 9. Field to app screen, quick map

| Customer asks about | Field | Screen (App agent gives the path) |
|---|---|---|
| Why sell this fund | sellReasons, highExposureTargetPercentage | Allocation plan page > fund card reason, View plan > Reasons to Sell |
| Why this buy fund | buyReasons, importantNotes | View plan > Buy details, Important Note |
| How to do the switch | transferType, swpAmount | View plan > Steps to Reallocate |
| Tax on selling | Holdings STCG/LTCG gains, exit load | View plan > Taxation > Estimated Tax Liability |
| Why not sell all now | stcg, lockin | Sell later filter |
| Category targets | categoryWiseAllocations | Allocation plan category list, Your ideal strategy table |
| Allocation vs SIP mix differ | allocationStrategy.lumpsum vs .sip | Your ideal strategy Lump Sum / SIP switch |
| Which SIPs to start or stop | sip fundWise × idealSipAmount vs Holdings SIPs | SIP plan > Your plan, Ideal SIPs |
| Gold or global parking | recommendation prefs, parking fund | Gold & Silver > Parking Funds |
| Plan date | allocationSnapshotDate | "Reviewed on [date]" |
| New money | Lumpsum tabs | Prime Insights > Lumpsum Investment Plan |

## 10. Rules when the data and the customer disagree

- **The customer's premise is wrong** (for example they say the plan sells a fund it actually keeps): correct it gently with what the plan says, and point to the screen.
- **The app value looks wrong** (invested or current value): decide case by case. If you are unsure, tag the person handling the mail. Don't give self-serve fixes by default (Pransu, 3 Dec 2026).
- **The plan looks odd** (0% category, sell small and buy large, parking at 7% vs 5%, an amount below a fund's minimum): see PS-15. Explain only what the fields show. Deeper "why this %" questions go to a human until the advisory team's plan-design document is in the bank.
- Never compute tax or quote rates. Point to the app's Taxation figures.
