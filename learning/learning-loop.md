# Incremental learning and recovery

This is an operating runbook, not an installed background service or recurring schedule.

1. At the start of a run, read the last committed guidance and private checkpoint. Fix a corpus cutoff and record original message states. Retrieve complete threads containing new or changed label-associated messages, including unlabeled follow-ups. Deduplicate by message ID, never by subject or customer name alone.
2. Exclude DRAFT messages from the learning corpus. Preserve complete source bodies before extracting authored text. Quote removal must not discard inline comments, an entire quoted sent reply or a forwarded original investor question. Empty extraction requires a raw-body check.
3. Review batches of at most 25 threads. Read every new customer message and distinct sent answer. Exact repeated text can point to an already inspected source, but new outcomes must be read individually. Check output truncation before marking coverage.
4. For each case record questions, answer coverage, latest preferences, evidence IDs, date, outcome and reusable lesson. Outcomes distinguish acknowledged, understood, implementation reported, team-reported fix, member-confirmed fix, unresolved and awaiting input. Do not convert a thank-you into an implementation or suitability confirmation.
5. Propose knowledge changes from patterns and current reviewer corrections. Keep individual concessions, older product statements and financial advice tied to their investor. Contradictions enter the flags register with affected wording, evidence, consequence and next verification step.
6. Review proposed changes against the regression cases. Commit small coherent changes with a useful description. A source update that changes facts must identify evidence and scope; a style-only change must not alter advice.
7. Before revising mail, reread the live thread and draft, confirm current plan and preserve human edits. Complete the reviewer gates. Save and inspect only authorised draft changes, never send as a test.
8. After each batch checkpoint covered IDs, pending work, input versions, flags, draft fingerprints and commit. Advance the watermark only after durable save succeeds. A resumed run continues from these IDs instead of repeating mailbox actions.
9. At the end of a run report actual coverage, drafts saved, blocked inputs and changes requiring reviewer attention. New messages arriving after the cutoff form an incremental batch. Compare state differences without undoing the user's or team's concurrent changes.

For a future daily run, use this same process on new sent replies and customer follow-ups. Schedule it only after explicit authorisation and verification that the chosen environment can run it with the required account access. Git stores the maintained guidance; it does not itself execute inbox review.
