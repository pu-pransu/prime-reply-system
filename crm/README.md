# Prime Replies CRM

Team inbox for Elite Prime investor emails: overview, inbox with Gmail labels and our own tags, a thread view with the member's full Customer 360, and `@AI` to ask the agents for a Gmail draft. Nobody and nothing sends from here; drafts are finished in Gmail. Plan: [PLAN.md](PLAN.md).

**This is the mock version.** All members and figures are fictional (`lib/mock/`). Nothing connects to Gmail, the sheets or the agents yet. Changes you make (comments, tags, `@AI`) stay in your browser; "Reset mock data" clears them.

## Run it

```bash
cd crm
npm install
npm run dev            # http://localhost:3000
```

Static build for GitHub Pages (what the workflow runs):

```bash
STATIC_EXPORT=1 BASE_PATH=/prime-reply-system npx next build   # output in crm/out
```

## Try these

- Overview tiles filter the inbox; "Older than a day" lists threads waiting over 24 hours.
- Open "Two accounts under same email?", type `@AI draft please`: the AI raises a red flag. Pick an account to resume and a draft appears.
- Open any thread and switch to the **Customer 360** tab.

## Layout

```
app/                 pages: inbox (page.tsx) and thread/[id]
components/          ThreadView, Customer360Panel, TopBar, StatusPill
lib/types.ts         shapes shared with the live adapters
lib/store.tsx        mock store (browser only); the live version swaps in server routes
lib/mock/            fictional threads, activity, drafts and Customer 360
lib/format.ts        dates in IST, Indian number format, overview rules
```

## Next (live version)

1. `lib/gmail`: list and read Prateek's Elite Prime threads; create drafts. Scopes `gmail.readonly` + `gmail.compose`. Never modify labels or read status, never send.
2. `lib/sheets`: Customer 360 lookup (Mapping → FILE_LINK → user file), read-only.
3. `lib/db`: tags, statuses, comments, run logs.
4. `lib/agents`: `@AI` runs the Orchestrator with prompts from `../agents` and `../knowledge`.

## Rules

- No customer data in Git. Mock data stays fictional.
- The GitHub Pages site is public unless the account has GitHub Enterprise: only the mock version may go there.
