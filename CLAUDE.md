# Prime reply system

This repo is a Claude plugin. Start with README.md.

- Customer email drafting starts with the `draft-prime-reply` skill. It is the orchestrator and calls the agents in `agents/`.
- Only the `plan` and `coach` agents may read Customer 360 data.
- Only content in `knowledge/` may be used in customer replies. `learning/` holds candidates and history.
- Never commit customer data: no names, phones, emails, PANs, folios, raw emails or plan JSONs.
- Change knowledge through a branch and PR; run the test cases in `review/test-cases/` before merging.
