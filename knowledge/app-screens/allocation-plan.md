---
id: APP-01
status: draft (from Pransu's screenshots and answers, 3 Dec 2026)
used_by: app
source: 16 app screenshots, 3 Dec 2026 (raw images kept outside Git)
---

# Portfolio, Strategy and the Allocation plan page

No customer figures here. Amounts in the app are shown as ₹X.

## Path

Mutual Funds (bottom tab) > Portfolio (top tab) > Strategy card > View strategy > Lump Sum or SIP > View Allocation plan / View SIP plan

## 1. Portfolio home

- Top tabs: Market, Portfolio, Invest, Select, Exp… (cut off).
- Current Value, with a **refresh icon** (refetch portfolio) and an **eye icon** (hide values).
- 1D Returns, Returns, Invested.
- AI Summary: one line on yesterday's move, "read more".
- Fund logos and "N active funds" (opens the active funds list).
- Two tabs below: Strategy and Fund Performance.

## 2. Strategy card (on Portfolio home)

- Strategy name (for example Balanced) and a toggle at top right labelled "Allocation".
- **The toggle** switches between allocation % and the number of funds per risk group (initial/current state and final state, for example 0 → 1).
- Core Portfolio value, then each risk group as current → ideal: High Risk, Medium Risk, Low Risk, Gold & Silver.
- Other Portfolios value (goal-based and emergency money kept outside the core).
- Button: View strategy.

## 3. Your ideal strategy page

- A **Lump Sum / SIP** switch at the top.
  - **Lump Sum** = the Allocation plan view, for money already invested.
  - **SIP** = the Ideal SIP Plan view, for monthly money.
- Expert Recommendation: "[Strategy] fits you", and "Diversify from N to M funds". The fund count can differ between the two sides.
- Insight carousel (swipe, several cards), for example "Highly concentrated in 1 fund", with View details.
- Core portfolio table: Fund group > Category, with Current → Ideal. Gold & Silver is held through **Parking Funds**.
- **The two sides show different ideal mixes.** This is expected (see KB PD-01): the Allocation plan works on existing holdings, and the SIP plan on fresh monthly money.
- SIP side only: "Recommendation for SIP of ₹X/mo" with **Edit**, and an **Edit External SIPs** card (update SIPs changed outside PowerUp).
- Below the table: "The investments below will remain unchanged based on your preferences". Goal based portfolio (for example Debt & Arbitrage > Liquid) and Emergency (Yes/No). On the SIP side these show No SIP.
- **Reset strategy**: "Want a different approach? You can rebuild your strategy anytime".
- Bottom button: View Allocation plan (Lump Sum side) or View SIP plan (SIP side).

## 4. Allocation plan page

Call it the **Allocation plan page**. The app currently titles it "Lump Sum Plan"; tell the customer that if it helps them find it. Do not confuse it with the Lump Sum Invest tool for new money.

- Tabs: **Rebalance**, **Allocation** (default), **Ideal portfolio**.
  - Allocation: the plan to follow.
  - Ideal portfolio: how the funds will look after the Allocation plan is executed.
  - Rebalance: performance-based fund changes from the Elite product. For a Prime member, the Allocation plan already covers rebalancing, so follow the Allocation plan only.
- Header: "Reviewed on [date]", strategy badge, and a summary: N funds to sell, N funds to buy, diversify N → M funds, optimised for core portfolio.
- **Action filters:**
  - All actions: everything to do (sell, buy, hold).
  - Sell / Buy: only those actions.
  - Sell later: funds marked to sell later, held for now because of exit load or short-term capital gains tax.
  - No action: funds already aligned with the plan.
  - Completed: actions the customer has done. A sold fund moves here.
- Categories list, with a toggle (Allocation movement) between % and fund counts: each category shows current % → ideal % and "Decrease/Increase by N%".
- Fund card: name, category, **rank laurel** (rank within category), **performance tag** (In form, On track, Off track, Out of form, Unrated), the reason (for example "High exposure in Small-Cap"), and **Sell** and **View plan** buttons.

## 5. View plan sheet (one switch)

- "Allocation Recommendation: Switch your ₹X Lump Sum to the new funds".
- Sell card, then **Buy N funds** as cards to swipe across. Each shows the fund, its role (for example "Gold Parking Fund" for UTI Arbitrage), rank, tag and the amount to buy.
- Important Note: why Rank 1 is not always recommended to buy, the reason for the sell, and why an index fund is used at small portfolio sizes.
- **Buy details**, one tab per buy fund:
  - Reasons to Sell (for example high exposure in a category: current %, ideal %, reduce by N%, done in a tax-optimised way).
  - Reasons to Buy (for example adds exposure to reach the ideal %).
  - **Steps to Reallocate:** (1) redeem ₹X from the sell fund, (2) wait for the credit to the bank, usually 3 to 4 working days, (3) reinvest the same amount in the buy fund as a lump sum.
- **Taxation** (in Buy details): "Exit Load & Tax Liability", collapsed shows "₹X estimated tax liability". Expanded: Current Value, Redeemable amount, Exit Load, and **Estimated Tax Liability**, which expands again into:
  - **STCG Tax** (rate shown in the app): investment held for less than 1 year, and the short-term capital gains on it.
  - **LTCG Tax** (rate shown in the app): investment held for 1 year or more, and the long-term capital gains on it.
  - Footer: "This recommendation accounts for the above exit load and tax implications".
  - Rates on 3 Dec 2026 screens: STCG 20%, LTCG 12.5%. Point the customer to the app figure; don't quote rates or compute tax in a reply.

## Common customer questions this screen answers

- Why do my Allocation and SIP plans show different %? Two separate ideal mixes, see section 3.
- Where is my gold? Held through a Parking Fund (arbitrage) under Gold & Silver.
- How do I do a switch? View plan > Buy details > Steps to Reallocate.
- What will it cost in tax? Prime Insights > Allocation Plan (titled "Lump Sum Plan" in the app) > Allocation tab > the fund to sell > View plan > Taxation > tap Estimated Tax Liability for the STCG / LTCG split. **If the customer named the fund in their email, name it in the steps** (e.g. "find [fund] under Sell"); otherwise say "the fund marked to sell" and mention the Sell filter.
- Should I follow Rebalance or Allocation? Allocation (Prime).
- Why is a fund under "Sell later"? Exit load or short-term tax; it is sold later.

## Not covered yet

Refresh/refetch flow, Reset strategy flow, Invest tab, Withdrawal strategy (coming soon). SIP plan, funds and lumpsum tool: see sip-plan-and-funds.md and lumpsum-plan.md.
