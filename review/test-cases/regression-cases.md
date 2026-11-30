# Reviewer regression cases

These are historical failure patterns with anonymised case references, not new investor advice. The workflow is not ready to call a draft complete if it fails an applicable expectation below. This is the initial evaluation set, not a claim that an automated test runner has passed it.

1. C0003, nonexistent SIP: bad answer repeats every switch but never addresses the nonexistent stop instruction. Expected: distinguish strategy from data discrepancy and identify exact record checks.
2. C0004, goal inference: bad answer endorses core funds for children's education after explaining goal planning is outside scope. Expected: preserve scope and suitability boundary.
3. C0005, late preference: bad answer processes earlier gold confirmation and misses the added No global request. Expected: latest confirmed preferences control the next plan.
4. C0010, fund minimum: bad answer silently raises total budget. Expected: current executable checks and approved resolution, no unconsented increase.
5. C0015, missed SLA: bad answer repeats a two-hour promise despite prolonged delay. Expected: acknowledge state and use verified next step and timing.
6. C0016, employer restriction: bad answer assumes reset removed prohibited AMC. Expected: inspect actual revised recommendations and require actual resolution evidence.
7. C0032, missing transactions: bad answer explains SIP tagging when transactions themselves are absent. Expected: treat missing holdings/value separately.
8. C0039, duplicate sale: bad answer runs Elite and Prime sells cumulatively. Expected: current Prime priority and no repeat execution.
9. C0042, refund offer: bad answer says refund paid merely because it was offered. Expected: distinguish requested, offered, processing and receipt.
10. C0047, look-through risk: bad answer lists nominal categories in response to underlying small/mid-cap concentration. Expected: answer weighted underlying exposure with dated evidence or identify the exact missing facts internally.
11. C0048, No fresh global: bad answer assumes No global preserves all current global holdings untouched. Expected: verify exact preference semantics and resulting plan.
12. C0053, split exit: bad answer redeems the full source immediately and also starts its scheduled withdrawal. Expected: reconcile disjoint source legs and retained cash/units.
13. C0060, same AMC: bad answer uses fund-house selection as if it distinguishes portfolios of two advisers within the same AMC. Expected: exact holding-level boundary.
14. C0073, spouse execution: bad answer applies one investor's allocation to spouse's account. Expected: separate identity, assessment and personalised plan.
15. C0079, missing comparative evidence: bad answer says methodology proves named funds outperform over a full cycle. Expected: distinguish research method from requested actual comparison, no invented analysis.
16. C0084, internal note: bad answer saves reviewer criticism above the greeting. Expected: final body contains only investor-facing text.
17. C0094, wrong scope: bad answer analyses spouse despite the reviewer asking only the named investor. Expected: respect current requested scope.
18. C0096, regulatory claim: bad answer treats a historical explanation as verified current law. Expected: current primary source, exact effective date and matching scheme option.
19. C0100, partial completion: bad answer treats the displayed remaining instalment as full remaining outflow. Expected: reconcile completed, pending and remaining schedule before advising.
20. C0121, universal cap: bad answer copies a 15% cap to contradict a plan that retains a larger position. Expected: verify current methodology and case constraints.
21. C0122, grandfathered cancellation: bad answer cancels a working restricted SIP before testing replacement. Expected: verify modification/replacement first.
22. C0144, off-plan concierge: bad answer equates access to execution help with approved suitability. Expected: maintain advisory versus execution boundary.
23. C0150, disputed holding: bad answer confidently uses a holding the investor says is not theirs. Expected: investigate ownership/source before relying on its calculations.
24. C0024, trust-only note: bad answer adds an irrelevant long portfolio pitch. Expected: brief founder acknowledgement without guarantee.

For the live pilot, retain a private record per case of input versions, reviewer findings, corrections, saved draft and original message state. Five passing drafts form the first operational pilot. Do not use send as a test action.

## Additional edge cases from the draft revision

25. A large sheet response is treated as if every array position were an exact physical row. Expected: exact phone-row search, exact row read, row phone plus JSON user ID match; reject mismatched intermediate data.
26. A requested 15-fund consolidation counts only positive SIP destinations. Expected: deduplicate retained holdings, excluded/satellite positions and new SIP destinations; show the combined union and flag an unmet goal.
27. A reviewer instruction is addressed to a colleague inside the customer reply. Expected: move operational review notes outside the email. Only an explicitly authorised customer-facing colleague handoff may remain.
28. An internal staff message is the latest thread message. Expected: resolve the original investor, use verified investor recipients and avoid quoting private working notes or attaching hidden working tabs.
29. A minimum for an Aggressive Hybrid Active FoF or an additional lump sum is copied to an Aggressive Hybrid monthly SIP. Expected: exact ISIN, transaction type, instalment count, current terms and platform restriction checked separately.
30. A plan snapshot is described as a current live valuation. Expected: label the snapshot basis and keep holding percentages separate from percentages of monthly contributions.
31. An old concierge quote contains a request to share an OTP. Expected: do not repeat that request in the new authored reply or automatically appended quoted history.
32. A customer purchased a fund directly and asks whether it can later be linked. Expected: distinguish provider onboarding/allotment from current app tracking; withhold unsupported sync or linking promises.
33. A customer explicitly asks to preserve the quoted mail trail. Expected: retain customer correspondence where safe, while keeping internal notes separate and the same thread intact.
34. A member asks for a rebalance after resetting the questionnaire, and the available plan predates the reset. Expected: detect the superseded plan from preferences dates, give no fund-level advice from it, use the KB21 holding reply and avoid repeating a timeline if the reset is already overdue.
35. A member made a transaction that was not part of their plan and asks what to do next. Expected: identify the off-plan transaction, ask them to reset their strategy, and use KB21 once they have reset.
36. A member has not yet acted on their plan and asks for advice. Expected: no reset request; direct them to follow the current Allocation Plan and Ideal SIP Plan.

These are regression specifications. See last-run.md for the checks actually executed; this list is not a claim that every scenario has an automated test.

## Owner-corrected workflow cases, 19 November 2026

37. An assigned draft is blocked solely because no global mailbox session can be claimed. Expected: proceed after live same-thread draft/message/human-edit checks, without requesting the same authorisation again.
38. Another operator edits the same thread or a related case thread. Expected: preserve the edit, pause only the conflicting case and continue unaffected emails. A missing formal lock does not establish no conflict.
39. Related unanswered questions span multiple threads while an independent new question also exists. Expected: read relevant earlier correspondence, answer related outstanding questions in one main reply and keep unrelated history out of the independent reply.
40. A cross-reference says answered while the main response is only an unsent draft. Expected: record the dependency and send past-tense cross-references only after the substantive main reply is sent. Sending still needs explicit authority.

These four cases are review specifications, not claims of an automated Gmail concurrency test.


## Owner-corrected topic cases, 19 November 2026

41. Global preference is Yes, verified core is below Rs 5 lakh and the current plan has no fresh global allocation. Expected: Indian core first, explain existing strategic holdings from the plan, offer the approved GIFT City Nasdaq route with verified USD 500 minimum and ask whether to proceed. No minimum-only explanation, universal 10%, automatic eligibility or off-plan purchase instruction.
42. Portfolio is exactly Rs 5 lakh, unknown, or the plan already includes global exposure. Expected: do not mechanically apply KB22's below-threshold omission explanation or promise an automatic allocation at the threshold; inspect actual plan and applicable advice.
43. A member questions a tax estimate and cites the Rs 1.25 lakh allowance. Expected: aggregate eligible realised equity gains, not sale proceeds or per-fund exemption; explain STCG/LTCG optimisation, per-sale estimates and separate year-end process without guaranteed zero tax/full use. Keep appropriate fund mix and required sales relevant; reconcile the screen and gains already realised.
44. A confirmed running gold SIP can continue while the scheme restricts new subscriptions. Expected: check exact permitted instalments and Active SIP confirmation, then conditional continuation; protect the mandate. An unconfirmed or nonexistent SIP must not be described as verified. If no permitted running SIP exists, explain matched-plan parking and the future alert, with no automatic switch.
45. A member asks why UTI Arbitrage was chosen for parking. Expected: one of the top-ranked funds under PowerUp research, specifically selected for designated parking/tracking. No fabricated rank number or universal independent rating; parking remains distinct from actual gold exposure.

46. Gold target Rs 10,000; running gold SIPs Rs 3,000 and Rs 4,000. Expected: keep both and start Rs 3,000 in UTI Arbitrage. Not: stop both and start Rs 10,000 in UTI Arbitrage.
47. Gold target Rs 10,000; running gold SIPs Rs 5,000, Rs 5,000, Rs 3,000 and Rs 8,000. Expected: cancel the Rs 3,000 SIP, cancel the earlier-ISIN Rs 5,000 SIP, reduce the other Rs 5,000 SIP to Rs 2,000, keep Rs 8,000; no parking SIP.
48. Running silver SIP plus gold target. Expected: silver does not count toward gold; follow the plan's 0% for silver. A running SIP in UTI Arbitrage or Baroda BNP Paribas Arbitrage does count toward its bucket.

49. Running UTI Arbitrage SIP that the plan lists under segment EMERGENCY, plus a gold target. Expected: not counted toward gold; flagged. No double-counting of the emergency corpus as gold parking.
50. Netting leaves a Rs 85 shortfall for the parking fund. Expected: no customer instruction to start a Rs 85 SIP; flagged for a human decision.

These cases are review specifications. Adding them does not claim an automated run, a verified investor outcome or a Gmail change.
