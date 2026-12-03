---
id: APP-02
status: draft (from Pransu's screenshots and answers, 3 Dec 2026)
used_by: app
source: 11 app screenshots, 3 Dec 2026 (raw images kept outside Git)
---

# Prime Insights, SIP plan, Your Mutual Funds and Edit SIPs

No customer figures here. Amounts in the app are shown as ₹X.

## 1. Prime Insights (bottom of Portfolio home)

**This is the route to give customers for their plans.** It sits on the main page, so they don't need to go through Strategy.

Path: Mutual Funds > Portfolio > scroll down to **Prime Insights** > Improve allocation:

- **Allocation Plan**: "Optimise portfolio allocation based on your life stage and goals". Shows N funds to sell, N funds to buy, Diversify N → M funds. Opens the Allocation plan page (see APP-01).
- **SIP Plan**: "Optimise your SIPs as per your strategy". Shows N SIPs to stop, N SIPs to start. Opens the SIP plan page.
- **Lumpsum Investment Plan**: "Know exactly where to invest your next lumpsum, based on your asset allocation plan". For new money only.
- **Withdrawal strategy**: "Find the right funds to withdraw from to minimise tax and fees". Marked **Coming soon**: never tell a customer to use it.

## 2. SIP plan page

How it differs from the Allocation plan: the SIP plan is built on a **fixed monthly amount the customer submitted** (shown as "SIPs of ₹X/mo", with Edit). The Allocation plan only redistributes money already invested.

Tabs: **Your plan** (default) and **Ideal SIPs**.

### Your plan
- "Reviewed on [date]", strategy badge, summary: N SIPs to stop, N SIPs to start. "This plan optimises your SIPs to keep your portfolio aligned with your allocation strategy."
- **Action filters:** All actions, Stop, Start, Increase, Decrease, No action.
- Categories list ("N Categories", Actions). Each category shows an **ideal range** (for example 35–40%): the general range for customers with that strategy. The customer's own target (on the strategy page, for example 40%) is the specific number for their plan and holdings, usually within that range.
- Grouped actions, for example "1 Stop SIP", "2 Start SIP". Each fund card shows name, category, rank laurel, performance tag, the current SIP or the amount to start (₹X/mo), and buttons **Stop SIP** or **Start SIP**, plus **Learn more**.
- Bottom of the page:
  - "Funds shown as per last refresh on [date]": the plan uses holdings as of that refresh.
  - **Edit External SIPs**: "Did some changes to the SIPs outside of PowerUp Money? Update it here". Opens Edit SIPs.
  - **Reset strategy**: "Rethinking your plan? Set up a new strategy anytime".
  - **Replace a new suggested fund**: "Swap with a fund of your choice", **Replace on WhatsApp**. This is the in-app route for KB FS-05 and ES-08.
  - FAQs (expandable): "What is my SIP Plan?", "Why is my SIP allocation different from my lump sum allocation?", and more.

### Ideal SIPs
- How the SIPs look once everything is done: N categories, N SIPs, "Below plan is as per SIPs of ₹X/mo" with Edit.
- Each category shows its ideal range. Each fund shows ₹X/mo and its own share range (for example 18–20%), with Start SIP and Learn more.

## 3. Your Mutual Funds (Portfolio home > "N active funds")

- Filters: **All Funds**, **Active SIPs**, In-form, On-track, Off-track, … (performance tags).
- All Funds header: Current Value and XIRR. Active SIPs header: Monthly SIP total.
- Sort, and a toggle (for example Current Value).
- Fund card: source label (for example PowerUp), name, category, rank laurel, performance tag, a **SIP tag** when an SIP is tracked (on Active SIPs it shows the SIP amount), current value and invested amount, and buttons **Invest** and **View details**.
- An eye button (Show details) shows or hides values.
- On Active SIPs: "N SIPs | **Add / Edit**" opens Edit SIPs.

## 4. Edit SIPs

Reached from: Active SIPs > Add / Edit, or SIP plan > Edit External SIPs. Both open the same page.

- "Make sure all your active SIPs across external brokers are listed here. If you have multiple SIPs in the same fund, simply add the total SIP amount."
- Summary: N SIPs · ₹X/month. **Add external SIP**.
- Each SIP: source label, fund, category, rank, tag, ₹X/month with Edit, and a delete icon.
- **SIPs labelled PowerUp cannot be edited or deleted here** (greyed out): PowerUp tracks them directly. Only external SIPs (other brokers) are added, edited or deleted on this page. The SIP amount shown on the SIP plan follows what is entered here.

**Why it exists:** MF Central does not always identify which transactions are SIPs, and there is no fully reliable way to track active SIPs. An SIP can be missed or treated as a lump sum. If a customer's SIP is missing from the plan, ask them to add or correct it here with the monthly amount, so the plan includes it. (Matches KB implementation checks: correct the active SIP list; the Ideal SIP Plan target itself does not change.)

## Customer questions these screens answer

- Where are my plans? Portfolio > scroll to Prime Insights > Allocation Plan or SIP Plan.
- Why do the SIP and Allocation plans differ? The SIP plan uses your fixed monthly amount; the Allocation plan moves money already invested. The SIP plan's FAQ covers this too.
- An SIP I run is missing, or shows as lump sum. Active SIPs > Add / Edit (or Edit External SIPs on the SIP plan), add it with the monthly amount.
- Can I change the monthly SIP amount for the plan? Yes: SIP plan > Ideal SIPs > **Edit** next to "SIPs of ₹X/mo" (also on the strategy page's SIP side). The plan re-adapts to the new amount. **No need to retake the questionnaire or Reset strategy** just to change the amount.
- Can I use a different fund? SIP plan > Replace on WhatsApp.
- Can I use the Withdrawal strategy? Not yet, it's coming soon.
