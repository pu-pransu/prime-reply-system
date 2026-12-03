# Prime reply system

Drafts replies to Elite Prime investor emails in Prateek Jindal's voice, using six specialised agents and one knowledge bank. Version 0.1: the structure and agents are in place; the knowledge still has gaps (see below).

This repo is separate from `ameegupta-sketch/prateek-email-assistant`. Its knowledge bank was copied once from that repo at commit `db909c1` (25 Nov 2026) and reorganised. Changes here do not flow back automatically.

## How it works

A person runs one command on a customer email. That command is the **Orchestrator**, which calls the other agents in order:

| Agent | One job | Reads customer data? |
| --- | --- | --- |
| Orchestrator (`skills/draft-prime-reply`) | Runs the case, calls the agents, stops on red flags, never sends | No |
| User Context / App (`agents/user-context.md`) | What the customer asks, was told before, and sees in the app | No |
| Plan (`agents/plan.md`) | Why the plan was made, with exact figures | **Yes** |
| Coach (`agents/coach.md`) | Next steps against current holdings | **Yes** |
| Writer (`agents/writer.md`) | The email, in Prateek's voice, from the briefs only | No |
| Learning & Review (`agents/review-learning.md`) | Checks each draft; turns human edits into proposals | No |

A person reviews and sends every reply, and approves every knowledge change.

## Layout

```
.claude-plugin/   plugin and marketplace manifests
agents/           five helper agents (the orchestrator is the skill)
skills/           draft-prime-reply, the one entry point
knowledge/        approved guidance only; INDEX.md maps topics to files
  bank/           master Q&A bank, one file per topic, plus index.json for search
  rules/          for every agent
  plan-logic/     Plan agent
  execution/      Coach agent
  product/        User Context agent (facts with verified dates)
  app-screens/    User Context agent (not written yet)
  voice/          Writer agent: style guide, approved examples
  data/           how to read Customer 360 (Plan and Coach)
review/           gates, flags and test cases for the Review agent
learning/         open decisions, topic coverage, casebook, candidates
packet/           the case packet passed between agents
tools/            mbox_to_pairs.py (private Gmail export to anonymised pairs), build_index.py, pii_scan.py
```

Every knowledge file starts with a header: id, status, source, owner, last verified date, and which agents use it.

## Install (each teammate)

In Claude Code or the Claude desktop app with plugins:

1. `/plugin marketplace add pu-pransu/prime-reply-system` (needs read access to this repo)
2. `/plugin install prime-reply-system@prime-reply-system`
3. Connect Google Drive and Gmail, with Viewer access to the "Customer 360 Data" folder.
4. Remove older Prateek email skills so they do not compete with this one.
5. Keep personal custom instructions and memory neutral for this work.

Update the plugin whenever `main` changes, so everyone runs the same version.

## Known gaps in 0.1

- **Knowledge:** about 28 of 62 customer topics have no answer; 12 owner decisions are open (`learning/open-decisions.md`, `learning/topic-coverage.md`).
- **App screens:** `knowledge/app-screens/` is empty.
- **Test cases:** still one file; to be split into one file per test email with expected facts.
- **Tool limits:** User Context, Writer and Review are limited to reading plugin files. Plan and Coach are not yet pinned to specific Google tools; pin them once connector tool names are confirmed.
- Links inside copied files may still point to the old repo's paths.

## Rules

- No customer data in Git, ever. Raw emails, exports and plan JSONs stay in Gmail or a restricted Drive folder.
- Knowledge changes go through a branch and PR, with the test cases run first.
- Never send email automatically. Draft only.
