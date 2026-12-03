---
id: APP-03
status: draft, confirmed by Pransu 3 Dec 2026
used_by: app
source: 10 app screenshots, 3 Dec 2026 (raw images kept outside Git)
---

# Lumpsum Investment Plan tool

No customer figures here. Amounts in the app are shown as ₹X.

## What it is for

Three plans, three kinds of money:

| Plan | Money it covers |
|---|---|
| Allocation plan | Money already invested (redistributes it) |
| SIP plan | Fixed monthly, recurring contributions |
| Lumpsum Investment Plan | A one-time amount of new money |

The lumpsum plan handles diversification for the new money and **never breaks the Allocation plan's thresholds** (category ranges). It sits on top of the Allocation plan, not instead of it.

Point a customer here when they ask "I have ₹X extra, where do I put it?". Do not use it for money already invested (that is the Allocation plan) or for monthly amounts (SIP plan).

## Path

Mutual Funds > Portfolio > scroll down to **Prime Insights** > **Lumpsum Investment Plan**.

## Steps in the app

1. Chat-style screen asks "How much money would you like to invest?". Pick a suggested amount or "Enter a custom amount".
2. The app shows progress: Reviewing your portfolio, Finding the right categories, Shortlisting funds.
3. Result: **"Your investment plan for ₹X"**.

## The result page

- **Instalments**: the plan may split the amount into N instalments over N months, so the investment does not depend on one day's market level. First part: "Invest now" (today's date). Later instalments each have a **7-day date window**.
- **Fund cards** per instalment: fund name, rank laurel, tag (In form, On track, etc.), amount.
- **How we designed your plan**: core portfolio value, lump sum as % of portfolio, portfolio value after the last instalment.
- **Where your portfolio lands**: table of Category, Ideal Range, Increment, Final. The note says the percentages assume the Allocation plan is followed and all instalments are invested as scheduled.
- **Fund Selection** by category: shows rank, marks "(New Fund)" for funds the customer doesn't hold yet. A category's amount may be split across two funds to avoid concentration.
- **Gold (incl. Gold Parking)**: when gold funds are not taking fresh investments, the gold share is parked in an arbitrage fund. The app will ask the customer to move it once the restriction is lifted.
- **How to invest**: first instalment today from the **Invest** tab; each later instalment within its 7-day window.
- Disclaimer: recommendations are created by the PowerUp research team.
- Thumbs up / down, copy, suggested follow-up questions, and an "Ask anything..." chat box for follow-ups.

## How the App agent should answer

- Give the path and the steps above, in order.
- Say plainly: the plan is for new one-time money, and it keeps the portfolio inside the Allocation plan ranges.
- If the customer asks why the plan has instalments: explained above (spreads market timing).
- If they ask about gold parked in arbitrage: explained above; they will be prompted to switch later.
- Never quote the customer's own figures from a screenshot back as advice. Plan or fund questions go to the Advisory agent.

## Confirmed by Pransu (3 Dec)

- **Advice only.** The tool does not buy. The customer invests from the **Invest** tab.
- **Saved plan.** The plan is saved, can be reopened and edited, and a new plan can be made with a different amount.
- **Why instalments.** Hedging. Putting the whole amount in on one day ties it to that day's market level; if the market dips after, the whole amount takes the hit. Spreading it out lowers the chance of losing and raises the chance of gaining. The exact count comes from the advisory team's logic: don't explain the formula.
- **"% of portfolio" can be huge.** Expected when the lump sum is much bigger than the current portfolio (e.g. thousands of %). Not a bug.
- **Ranges are interim goals.** The allocation ranges the customer sees are an interim target, not the final one. Allocation plan (step one), SIP plan and lumpsum plan work together to move the portfolio towards the ideal mix, and we review the profile and the percentages over time (quarterly review). So a category can still sit below its range after a lumpsum plan.
  - What to tell a customer who asks: this is the goal we're working towards through your portfolio; we keep reviewing it, it changes with time and markets, which is why we review it periodically (quarterly or periodically, both fine). Don't call it the final allocation.
  - Detailed plan-design logic: awaiting a document from Sujeet (advisory team). Until then, route deeper "why this %" questions to a human.
