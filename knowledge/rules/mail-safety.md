---
title: "Mail safety and concurrency"
status: carried-over
source: prateek-email-assistant@db909c1 guidance/operating-guide.md v0.8
owner: TBD
last_verified: 2026-11-19
used_by: "orchestrator"
---

# Mail safety and concurrency

**Amee instruction, 19 November 2026:** Explicitly requested Gmail drafts do not require a designated global mailbox writer or an ops-live claim. Before each save, check live same-thread drafts, newer messages, SENT and human edits, together with accessible same-case coordination, including Pranshu's work. If an actual same-thread or same-case conflict is observed, preserve the edit and stop only that conflicting case; continue unaffected emails. Do not overwrite another writer's changes, replay a completed case or retry a timed-out save without inspecting live Gmail. Unavailable global ownership alone does not block authorised drafts. Draft-only authority never permits sending.

Read through APIs that do not change unread state where available. Record original per-message labels before any UI read that can change status. Preserve labels and read state, including unrelated messages. Never blanket mark all mail unread. Do not undo concurrent changes made by the user or team.

Before saving a draft, reread the thread for new messages and compare the existing draft with the last assistant-saved version. Preserve human edits. Verify original thread, To/Cc, subject, complete body, and saved result. Draft only, never send without explicit instruction. Do not execute investments, reset preferences, contact colleagues or claim attachments have been added without the corresponding authorised action.
