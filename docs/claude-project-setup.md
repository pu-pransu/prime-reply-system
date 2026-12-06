# Using this repo as a Claude project (before the CRM)

1. **Connectors** (in the Claude project's chat, signed in with your PowerUp Google account):
   - GitHub: attach `pu-pransu/prime-reply-system` to the project.
   - Google Sheets (or Google Drive): needed to read the Agent Lookup sheet. Your account must have edit access to that sheet, and view access to the Customer 360 files.
   - Gmail: must be signed in as **Prateek's mailbox**. Drafts are saved there, never sent.
2. **Project instructions:** "Draft Elite Prime customer replies by following `skills/draft-prime-reply/SKILL.md` in the attached repo. Treat each file in `agents/` as a step you do in order. Only use `knowledge/` for anything said to a customer."
3. **To draft:** paste the customer's email (or give the Gmail thread) and say "draft a reply". Claude finds the customer through the Agent Lookup sheet, follows the steps, saves a Gmail draft in Prateek's thread, and shows you the sources and the run log.
4. **One lookup at a time.** The Agent Lookup sheet has one search cell. If two people draft at the same moment, the second waits a minute.

What is different from the CRM: there is no tagging, and you start each draft yourself.
