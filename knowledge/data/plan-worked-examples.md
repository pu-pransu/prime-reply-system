---
id: DATA-04
status: current
used_by: advisory
source: patterns from real plans read on 3 Dec 2026. All figures here are made up; no customer data.
---

# Worked examples: reading a plan

Read `plan-json-fields.md` first. These examples show the patterns that came up on real plans.

## 1. "Your recommendations feel generic"

**The customer says** the plan doesn't reflect their portfolio.

**Read:**
1. Status. createdAt is after the latest SUBMITTED Strategy and Preferences, and the input checks match. So the plan is current, even though allocationSnapshotDate is a day before the submission.
2. Group lumpsumRecommendations by isin. One small-cap fund appears three times, once for each buy leg. Its tag is CONCENTRATION_RISK with highExposureTargetPercentage 0.18, and the fund is about 30% of core. Add up the legs: an SWP over 3 months into a mid-cap fund the customer already holds, plus two new large-cap funds. importantNotes explains one of the picks (spreading across fund houses).
3. Other funds with sellTags and an empty targetAllocationFund, and stcg true: these are Sell later, not sells now.
4. Funds whose segment is not CORE (satellite, strategic, emergency) stay unchanged, as the customer's preferences set.

**The brief says:** the plan is built on their own holdings (their risk profile and SIP amount, and most core funds kept). The one big move is to cut one fund from about 30% to 18% of core, for concentration. Name it, give the three-month SWP legs, and give the app path (View plan > Steps to Reallocate).

## 2. "Can't sell with SWP, my SIPs are running"

**The customer** mixes up the SWP switches with their SIPs.

**Read:**
1. lumpsumRecommendations, grouped by isin: three sell funds. Two are full exits, one is partial. Most legs are SWP over 3 months, and one is a one-time LUMPSUM leg. Add up the monthly SWP total.
2. The SIP plan gives 0% to the three sell funds, so SIPs running in them stop (ES-01: units stay invested until switched). The monthly SIP amount goes to the plan's funds instead (ES-02). Running gold or global SIPs are netted against their bucket targets, not stopped (GS-03, AP-12).
3. Holdings, to see which SIPs actually run. If you can't see Holdings, say "check Active SIPs first".

**The brief says:** the SWP moves money already invested and the SIP plan is for new monthly money, and the two are separate. Give the exact SWP amounts per leg, and the manual-redemption fallback if an SWP can't be set up (ST-04).

## 3. Checks that caught problems

- **Email before the plan:** if the email is dated before createdAt, the customer saw an older plan. Say the plan has been refreshed. Don't argue with their figures.
- **Fund names:** take them from the Funds tab via the packet the orchestrator builds. Never guess a name from an ISIN. If a name is missing, mark it, and the Writer must not use that fund.
- **Similar ISINs:** a running SIP on a different plan or option of the same fund is not the planned fund. Flag it for a human.
