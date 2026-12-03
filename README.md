# Prime reply system

Drafts replies to Elite Prime investor emails in Prateek Jindal's voice, using specialised agents and one knowledge bank. Version 0.1: the structure and agents are in place; the knowledge still has gaps (see below).

This repo is separate from `ameegupta-sketch/prateek-email-assistant`. Its knowledge bank was copied once from that repo at commit `db909c1` (25 Nov 2026) and reorganised. Changes here do not flow back automatically.

## How it works

A person runs one command on a customer email. That command is the **Orchestrator**, which calls the other agents in order:

| Agent | One job | Runs when | Reads customer data? |
| --- | --- | --- | --- |
| Orchestrator (`skills/draft-prime-reply`) | Reads the thread, builds the question map, decides which agents run, tags a person on red flags, saves the Gmail draft | Every draft | No |
| Advisory (`agents/advisory.md`) | Reads the plan thoroughly, then gives next steps and general advice | Plan, holdings or execution questions | **Yes** |
| App (`agents/app.md`) | Exact steps in the PowerUp app | Screenshot sent, user lost in the app, or Advisory names an app action | No |
| Writer (`agents/writer.md`) | The email, in Prateek's voice, from the briefs only | Every draft | No |
| Reviewer (`agents/reviewer.md`) | Checks figures, advice scope, voice and length | Plan and holdings replies (on trial) | No |
| Learning (`agents/learning.md`) | Turns differences between drafts and sent replies into knowledge PRs | Weekly | No |

A simple support question uses two model calls (Orchestrator, Writer); a plan question uses four. Thanks-only emails get no reply. The design and every agreed rule are in the team's design doc (3 Dec 2026).

A person reviews and sends every reply, and approves every knowledge change.

## Layout

```
.claude-plugin/   plugin and marketplace manifests
agents/           five helper agents (the orchestrator is the skill)
skills/           draft-prime-reply, the one entry point
knowledge/        approved guidance only; INDEX.md maps topics to files
  bank/           the single source of customer answers: one file per topic, index.json for search, voice.md for style
  rules/          operating rules for every agent (incl. plan reconciliation, implementation checks)
  app-screens/    what the app shows (3 screens so far)
  data/           how to read Customer 360 (Advisory)
review/           gates, flags and test cases for the Review agent
learning/         open decisions, topic coverage, casebook, candidates; legacy/ = pre-December knowledge files (archived, never quoted)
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
- **App screens:** `knowledge/app-screens/` covers 3 screens; refresh, reset strategy and Invest tab are still missing.
- **Test cases:** still one file; to be split into one file per test email with expected facts.
- **Tool limits:** App, Writer, Reviewer and Learning are limited to reading plugin files. Advisory is not yet pinned to specific Google tools; pin it once connector tool names are confirmed.
- Links inside copied files may still point to the old repo's paths.

## Rules

- No customer data in Git, ever. Raw emails, exports and plan JSONs stay in Gmail or a restricted Drive folder.
- Knowledge changes go through a branch and PR, with the test cases run first.
- Never send email automatically. Draft only.
