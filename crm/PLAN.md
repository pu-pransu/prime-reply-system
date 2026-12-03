# Prime Replies CRM: plan (short)

Full plan, kept up to date: the "Prime Replies CRM v1 plan" Claude Doc (linked in the PR). Mockups: "Prime Replies CRM mockups" artifact.

Decisions so far (Pransu, 3 Dec 2026):

- Next.js app in `crm/`. Mock version first, on GitHub Pages (fictional data only).
- Live version on the company's AWS (EC2, App Runner or ECS), behind Google sign-in with an allow list.
- Mailbox: Prateek signs in to the CRM once (Gmail read + compose, Sheets read-only). The app never sends and never changes labels or read status.
- Customer 360 stays in the Google Sheets, read-only. Its own full-width tab in each thread.
- CRM-only data (tags, statuses, comments, run logs, Prateek's sign-in token) in a small database next to the app (Postgres or DynamoDB).
- Agents run only when someone tags `@AI`. The Orchestrator (cheap model) checks the knowledge bank first and picks the model: bank match without member figures uses the cheaper model, anything else the strongest.
- "Older than a day" = 24 clock hours since the member's last message, not yet replied.
