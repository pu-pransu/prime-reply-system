---
id: app-sync
title: App screens, portfolio sync and Active SIPs
summary: How the PowerUp app shows holdings, SIPs and plans, how to refetch and correct data, known bugs and what the app does not cover.
agents: [user-context, coach, writer]
keywords: [Active SIPs, Active Funds, refetch portfolio, refresh portfolio, MF Central, sync, not showing, wrong SIP, Start SIP, fix portfolio banner, Prime Insights, GIFT City, ETF, external SIP, Zerodha Coin, bug, net worth, PPF, overlap calculator, market cap]
email_pairs: 84
months: "2026-02..2026-12"
amee_sources: [knowledge/app-screens/README.md, knowledge/rules/implementation-checks.md]
last_verified: 2026-12-03
---

# App screens, portfolio sync and Active SIPs

Holdings come from MF Central transaction data; SIPs are inferred and can be wrong. Members fix the app record in Active SIPs (it never changes a mandate), refetch after transactions settle, and never repeat completed transactions because a banner or card is still visible. Amee has no screen documentation yet, so this file is built from email replies.

## AS-01 · My SIPs are missing or wrong in the app. How do I correct Active SIPs?
- **Customers also ask:** "SIPs I set up don't show in Active SIPs"; "SIPs not identified correctly in the app"; "How do I correct wrong SIP entries?"; "I can't add a SIP manually in Add/Edit SIP"; "Track External Funds shows funds I have no SIP in"
- **Keywords:** Active SIPs, add external SIP, edit SIP, SIP not showing, wrong SIP amount, confirm external SIPs, Add/Edit, SIP not identified, MF Central, duplicate SIP
- **Answer:** SIPs in the app are identified from MF Central transaction data, which does not always distinguish SIPs from other purchases. Ask the member to go to Portfolio, Active Funds, Active SIPs, tap Add / Edit, correct wrong monthly amounts, remove stopped SIPs, and use Add External SIP for missing ones (or Confirm External SIPs and select the funds where a SIP runs). Leave funds without a running SIP unconfirmed. This only updates what PowerUp tracks: it does not start, cancel or change a mandate or sell units, and it does not change the Ideal SIP Plan, which adjusts to the corrected record without duplicates. A SIP can be updated even before its first instalment, but a fund cannot be added in the SIP section until its units reflect in the portfolio (at least one instalment allotted, then refresh). Do not ask members to email their full SIP list.
- **Say it like this:** "Portfolio → Active Funds → Active SIPs"
- **Verify before quoting:** Screen labels (Add / Edit, Confirm External SIPs) can change with releases. Do not claim the records have been corrected.
- **Status:** current
- **Evidence:** 13 email replies, latest 2026-12; Amee implementation-checks (agrees; extended with exact steps)

## AS-02 · How do I check that Active SIPs and my plan match what I actually run?
- **Customers also ask:** "How do I make the Active SIPs and plan match what I run?"; "I invest through another platform but follow PowerUp"; "Changes shown for a SIP set up elsewhere"
- **Keywords:** match SIPs, other platform, external SIP, Zerodha Coin, Groww, change on platform where set up, refetch, Your SIP Plan, Your Allocation Plan
- **Answer:** In Portfolio, Active Funds, Active SIPs check that funds and monthly amounts match the SIPs actually running, including those on other platforms; add a missing SIP or correct an amount there. Changing the actual debit must be done on the platform where the SIP was set up (for example in Coin under Investments, SIPs). After transactions settle use Refetch Portfolio, then open Your Allocation Plan and Your SIP Plan. Members can keep investing on other platforms and use PowerUp for guidance.
- **Verify before quoting:** None
- **Status:** current
- **Evidence:** 6 email replies, latest 2026-11; Amee implementation-checks (agrees)

## AS-03 · I stopped or cancelled SIPs but they still show as active.
- **Customers also ask:** "Cancelled SIPs still show as active in my portfolio"; "Inactive SIPs still show in my account"; "SIP shown as active but not running"; "A failing external SIP is not recognised by the plan"; "The plan tells me to stop a SIP I cannot find"
- **Keywords:** cancelled SIP still active, stopped SIP showing, inactive SIP, failing SIP, SIP does not exist, nothing to stop, Manage SIP
- **Answer:** Stopping a SIP stops future instalments; units already bought remain in the portfolio. The Active SIPs view can still list a cancelled SIP even when Manage SIP shows none: ask the member to correct the entry in Active SIPs (this does not change a bank mandate) and, if it persists, report it to customer support to confirm cancellation status. The plan treats a SIP in the external SIP list as active even if instalments fail; removing it from that list lets the plan suggest the recommended SIP. If a reported SIP does not exist, there is nothing to stop in that fund. A Dec 2026 reply said this display bug was fixed.
- **Verify before quoting:** Bug status changes; ask the member to report if it still occurs.
- **Status:** time-sensitive
- **Evidence:** 7 email replies, latest 2026-12; Amee KB05 (agrees)
- **History:** Nov 2026: known issue, looped to support/product team. Dec 2026: fixed; report if still seen.

## AS-04 · After I complete the recommended actions, what do I do in the app?
- **Customers also ask:** "What do I do after executing the Prime changes?"; "How do I update the app after buy/sell orders?"; "I have already redeemed funds"; "I executed transactions via Coin; what next?"
- **Keywords:** after executing, refetch portfolio, refresh, MF Central, allotted, settled, no reset needed, Active Funds, what next
- **Answer:** Once purchases and redemptions settle (units allotted or redemption reflected), use Refetch/Refresh Portfolio so holdings show updated units. No reset is needed. Then check Active Funds and Active SIPs for correct monthly amounts, add missing external SIPs, and reopen the Allocation Plan to see what is still pending. If a mismatch remains after the refetch, ask for a screenshot.
- **Verify before quoting:** None
- **Status:** current
- **Evidence:** 6 email replies, latest 2026-11; Amee KB12 (agrees)

## AS-05 · The app still shows old funds, or asks me to sell or buy something I already did. Why?
- **Customers also ask:** "Why do old funds still show after I sold them?"; "The plan tells me to sell a fund I already sold"; "I executed the plan but the app still shows old suggestions"; "My new investments show in Active Funds but not in the Allocation Plan; must I reset?"; "Sell later on a fund my plan retains"
- **Keywords:** old funds, already sold, still showing, sync delay, old suggestions, Allocation Plan not updated, must I reset, partially redeemed
- **Answer:** A fund stays in holdings if only part was redeemed; a full redemption must settle and be reflected in the portfolio data, so refetch from MF Central after settlement. If the plan was generated on an older portfolio (sync delay) a sold fund can appear as a fresh sell: refetch and check whether the discrepancy persists. A sync issue that showed old suggestions after execution was fixed in Nov 2026. New purchases appear in Active Funds after a refetch, but the Allocation Plan guides holdings as they were when it was prepared and is not recalculated after each purchase: no reset is needed (use the SIP Plan for monthly money and Lump Sum Advisor for one-time money); reset only for a fresh advisor review after investing outside the plan. An older recommendation is not an instruction to repeat a completed transaction.
- **Verify before quoting:** None
- **Status:** current
- **Evidence:** 5 email replies, latest 2026-12; Amee KB12 (agrees)

## AS-06 · I completed the plan but still get the 'fix your portfolio' banner. Why?
- **Customers also ask:** "Why does the app still ask me to fix my portfolio?"; "App says one fund is a large share of my portfolio; what do I do?"
- **Keywords:** fix portfolio notification, banner, all done status, completed recommendations, notification still showing, concentrated fund
- **Answer:** The app does not yet have a final all-done status; an improvement is planned. Do not repeat purchases or redemptions because the banner is visible; what matters is whether the specific recommendations are completed and reflected in holdings. If the app flags one fund as a large share, identify the fund, compare category exposure with the plan's level, and open each fund under Funds to Sell and Funds to Buy for reasons and steps (sell amounts are calculated to minimise exit load and short-term tax); refetch after transactions.
- **Verify before quoting:** Banner behaviour may change in a future release.
- **Status:** time-sensitive
- **Evidence:** 2 email replies, latest 2026-11; Amee KB12 (agrees; Q50)

## AS-07 · Why does a fund still show 'Start SIP' after I set up a SIP?
- **Customers also ask:** "I have running SIPs but the app still shows Start SIP"; "What is the difference between Your SIP and the Ideal SIP Plan?"
- **Keywords:** Start SIP, SIP Complete, Manage SIP, Your SIP, Ideal SIP, status not updated, units allotted
- **Answer:** SIP status shows SIP Complete only once units are allotted; showing status immediately after registration was raised with the tech team as feedback. Manage SIP lists active SIPs and the Ideal SIPs tab shows the target split; Your plan gives the transition steps while the Ideal SIP Plan is the end state. If the amount differs, edit the existing SIP instead of creating a second one in the same fund. Your SIP shows entries identified from MF Central data; fix them in Active SIPs, which only changes the steps to reach the plan, not the plan. A member investing through SIPs acts on the steps in Your plan; the two views are not added together, and a member investing only by lump sum does not need to start SIPs. SIP targets are based on holdings when the plan was prepared and are not recalculated in real time, weekly or monthly after a lump sum. The monthly amount entered in the assessment is only an input for the plan and does not set up any debit.
- **Verify before quoting:** None
- **Status:** current
- **Evidence:** 4 email replies, latest 2026-12; Amee none (not covered)

## AS-08 · My investment from another platform or MF Central, or a recent investment, is not showing.
- **Customers also ask:** "My additional investment is not showing"; "Can PowerUp fetch mutual funds held in demat form at Zerodha?"; "Will SIPs executed via MFCentral show?"; "A recent lumpsum from another platform is missing"; "Where do I find my recent investment?"
- **Keywords:** investment not showing, missing investment, MF Central, SOA, demat, Zerodha, other platform, refetch, Active Funds, screen recording, registered phone number
- **Answer:** Refetching the portfolio fetches mutual fund holdings across brokers, whether held in SOA or demat form. When refetching, select all AMCs so MF Central returns the full data set. Investments made elsewhere reflect after processing, unit allotment and the portfolio data refresh; executing through PowerUp is not required for tracking. To find a recent investment open Portfolio, Active Funds under Current Value and scroll down. If still missing, ask for a screen recording and the registered phone number, and escalate to the MF Operations/tech support contact, who check the account and confirm when fixed. When a SIP set up outside is missing, add it manually as described in the SIP entry.
- **Verify before quoting:** None
- **Status:** current
- **Evidence:** 8 email replies, latest 2026-11; Amee none (not covered)

## AS-09 · My GIFT City (PPFAS Nasdaq) investment or my ETFs are not showing in the app or plan.
- **Customers also ask:** "Can my GIFT City funds opened directly with PPFAS show in PowerUp?"; "I invested in the Nasdaq fund but my Allocation Plan still asks me to"; "Why are ETF holdings missing from my Prime portfolio?"; "Can I add existing ETF holdings manually?"
- **Keywords:** GIFT City, PPFAS, Nasdaq 100, ETF, MON100, MAFANG, demat, manual entry, folio, CAMS, gold ETF, US index ETF
- **Answer:** Exchange-traded holdings sit in the demat account and do not come through the MF Central import used for Prime's core portfolio; manual ETF entry is not supported yet (noted as feedback), so Prime's allocation does not include external ETFs. The PPFAS GIFT City fund has a separate folio and data-sharing process: folios created through PowerUp carry its broker code and appear after PPFAS shares transactions, and it is updated manually and can take upwards of a week; folios opened directly with PPFAS are not shared by CAMS and do not show currently. The Allocation Plan may lag, raised with the tech team. The Global Concierge/MF Operations team handles missing entries; ask the member to write in if it still does not show.
- **Verify before quoting:** Data-sharing behaviour and timing for GIFT City folios.
- **Status:** time-sensitive
- **Evidence:** 6 email replies, latest 2026-12; Amee none (not covered)

## AS-10 · The value or amount in the app looks wrong (invested value, gain vs loss, a fund missing at CAMS, duplicate transaction).
- **Customers also ask:** "Invested value in the app is less than my actual investment"; "Data refreshed from MF Central shows loss instead of gain"; "A fund shows in PowerUp but not at CAMS"; "My app shows a value higher than my holdings"; "My transaction looks duplicated"
- **Keywords:** wrong value, wrong amount, mismatch, MFCentral, CAMS, RTA, duplicate transaction, portfolio value higher, loss instead of gain, support, Care
- **Answer:** First ask the member to refetch the portfolio and check again. MF Central is the source of truth: if wrong data comes from there it is outside PowerUp's access and the member should contact CAMS or the AMC/RTA; a fund shown in PowerUp but not at the AMC may need the AMC to fix, though the team still helps where possible. PowerUp-side display bugs (an amount for one fund, a duplicated transaction) are fixed by the team on request. When RTA data is inconsistent between folio and ISIN level the app can show a higher value and needs data-level reconciliation, which takes time. Prateek loops in Arush and the team for root cause, then asks the member to confirm. Support (Care) operates 7:00 AM to 11:00 PM IST; out-of-hours mails are logged with a ticket ID.
- **Verify before quoting:** Support hours and named contacts.
- **Status:** time-sensitive
- **Evidence:** 8 email replies, latest 2026-11; Amee none (not covered)

## AS-11 · The app shows bugs or errors after Prime launched. Are they known?
- **Customers also ask:** "Wrong fund ranking shown"; "Strategy percentages add to more than 100%"; "App shows errors when reopening"; "A stock appears twice in my look-through"; "Figures on two screens differ"
- **Keywords:** bug, glitch, error, early Prime, fund counts, percentages above 100%, Oops something went wrong, ranking, duplicate stock, tax shown 0
- **Answer:** Prime had app bugs in its early rollout (Oct-Nov 2026) that the team fixed over the following weeks, including: allocation tab showing one of two flexi cap funds, SWP detail disagreeing with the summary, global buy amount mismatch, SIP strategy page erroring, tax shown as 0 on sell recommendations, Strategy percentages summing above 100%, wrong counts of funds under review, and a ranking inconsistency in the Prime assistant (fixed Dec 2026). Ask the member to recheck, share screenshots or a screen recording of anything still wrong, and note the SIP plan total should equal the monthly amount with allocations summing to 100%. Duplicate-stock and differing-figure reports are flagged to the team.
- **Verify before quoting:** Fix status of specific bugs; confirm with team before saying fixed.
- **Status:** time-sensitive
- **Evidence:** 7 email replies, latest 2026-12; Amee none (not covered)

## AS-12 · I cannot see Prime or the Strategy tab in the app. How do I access it?
- **Customers also ask:** "I cannot see Prime in my app"; "Prime is live but I cannot see it"; "I cannot see the Strategy icon"
- **Keywords:** cannot see Prime, Strategy tab, Find Your Strategy, update app, version 1.89.4, waitlist, Strategy icon missing
- **Answer:** Ask the member to update the app to the latest version (1.89.4 at launch), then tap Strategy and Find Your Strategy, or go to Prime Insights in Portfolio. If the Strategy icon is still missing it can be a fixable issue on the team's side: ask them to recheck, and arrange a callback if not visible. For a waitlisted account, the team needs the registered PowerUp phone number to enable access. Issues can be written to Prateek or Arush.
- **Verify before quoting:** App version number.
- **Status:** time-sensitive
- **Evidence:** 5 email replies, latest 2026-10; Amee none (not covered)

## AS-13 · Where do I find fund-wise guidance for existing units and SIPs?
- **Customers also ask:** "Where do I find my fund-wise guidance in the app?"
- **Keywords:** fund-wise guidance, Prime Insights, Allocation Plan, SIP Plan, PDF
- **Answer:** In the app go to Prime Insights, then Allocation Plan for movements in existing mutual funds and SIP Plan for recommended SIPs. A PDF of the Prime plan can also be shared.
- **Verify before quoting:** None
- **Status:** current
- **Evidence:** 2 email replies, latest 2026-11; Amee none (not covered)

## AS-14 · How do I see my portfolio split (market cap, overlap) and why do two screens show different numbers?
- **Customers also ask:** "Can I see market-cap-wise distribution?"; "Why do Strategy and Portfolio show different large-cap numbers?"; "Does the app have an overlap checker?"; "Can I see all fund movements in one view?"
- **Keywords:** market cap distribution, large cap, overlap calculator, look-through, strategy screen, portfolio screen, fund movements, category view
- **Answer:** In the Mutual Funds tab scroll to Portfolio, then Allocation, and choose Market Cap under Distribution for combined Large, Mid, Small and Global exposure. The Strategy screen groups by fund category (each fund counts wholly in its category) while the Portfolio screen looks through to underlying stocks, so large cap can appear higher there because flexi-cap and balanced advantage funds hold many large-cap stocks; fund managers' mixes change over time. An Overlap Calculator is live: tap a fund name and enter another fund. The app shows plan moves category by category, which is hard with many switches; feedback went to product and a PDF summary is emailed.
- **Verify before quoting:** None
- **Status:** current
- **Evidence:** 4 email replies, latest 2026-11; Amee none (not covered)

## AS-15 · Can the app show PPF, EPF, NPS, FDs, a net-worth view or market overview?
- **Customers also ask:** "Is there a net-worth tracker?"; "Does Prime consider stocks, FDs, NPS?"; "Is there a market overview?"; "Is there a web or desktop version?"; "Can you add buy-the-dip alerts or NAV charts?"
- **Keywords:** PPF, EPF, NPS, FD, stocks, net worth, account aggregator, market overview, desktop version, web app, buy the dip, NAV chart, roadmap, AI summary iOS
- **Answer:** No. PowerUp and the Prime plan focus on mutual funds; other assets are not tracked or factored into allocation. Account Aggregator integration to bring in stocks, ETFs, NPS and bank balances (later EPF, PPF, RSUs, physical gold) is planned but not in the immediate 3-4 month roadmap (Sep 2026). A consolidated net-worth view has no confirmed date; Market Overview needs a third-party integration with no committed timeline; there was no desktop or web version (Oct 2026, mobile-first). Feature ideas such as buy-the-dip alerts, NAV charts or Power Lens PDF are noted; advise keeping any extra investing aligned with the allocation plan. Daily portfolio history is not passed to the AI engine in the initial phase because of data volume. Pause/skip SIP and a centralised SIP view are covered in the SIP entries.
- **Verify before quoting:** All roadmap items are time-sensitive; confirm before promising.
- **Status:** time-sensitive
- **Evidence:** 10 email replies, latest 2026-11; Amee README (not covered; placeholder only)

## AS-16 · Why did my order fail or the payment not go through?
- **Customers also ask:** "Why did my purchase orders fail or expire?"; "Payment failures on UPI one-time investments"; "I cannot complete an investment in the app"
- **Keywords:** order failed, payment failed, UPI failure, BSE, payment link, expired order, purchase failed, cannot invest
- **Answer:** Failed or expired orders can come from the BSE side, for example BSE not generating payment links; the platform runs on BSE V2, a relatively new setup, the team is working with BSE on reliability and exploring additional payment routes. High payment failure rates were acknowledged and passed to the team. For a stuck investment ask for the fund name, the step where it fails and any error message and route to MF Operations; the member is told when resolved to retry. See the SIP operations file for OTP and payment issues.
- **Verify before quoting:** Platform reliability facts (BSE V2) are dated Jul 2026.
- **Status:** time-sensitive
- **Evidence:** 2 email replies, latest 2026-07; Amee none (not covered)

## Open questions for the owner

Owner decisions recorded on 3 Dec 2026 are in each entry\'s **Decision** line.
