# Proposed outcome lessons, 18 November 2026

Status: proposed historical evidence lessons, pending human review. No new financial methodology or product commitment is established.

## Positive feedback can coexist with a live issue

In the first incremental review batch, a member praised the team's efforts while explicitly saying a parking classification fix would take time. Another member confirmed a name correction while a separate account/plan applicability question remained. A further positive response described a scheduled reallocation as tax-loss harvesting despite the sent answer distinguishing them.

Candidate learning: record outcomes per issue. Appreciation, intended execution and a fixed display name do not resolve other open questions or demonstrate correct understanding of timing or suitability. Existing source-authority and reviewer gates remain controlling.

## A corrected scheme name invalidates a generic minimum answer

A member corrected the scheme in a minimum-SIP discussion after receiving an answer about a different fund. They also said both suggested platforms had already been tried. Candidate learning: re-identify the exact scheme, plan version and transaction type before repeating a platform suggestion. Verify current terms and preserve the contribution budget. Do not publish a replacement fund or a new minimum as approved advice from this example.

## Regression rehearsal records

Basis: main 9238e51d0645a05df23f8d8814b83eef48465d25. Manual offline rule rehearsals, not an automated model benchmark.

| Test | Input | Expected | Observed candidate rule outcome | Review |
| --- | --- | --- | --- | --- |
| NR-20261118-01 | Positive appreciation plus explicit statement that the fix will take time | Positive service evidence and unresolved issue both retained | Record positive service sentiment; keep internal correction pending; do not count member-confirmed fix | Pass, classification rehearsal |
| NR-20261118-02 | Member corrects fund A to fund B and reports trying both platforms | Discard fund-A minimum as an answer to fund B; verify exact evidence | Block execution advice until fund-B terms and authorised resolution are verified; no budget increase | Pass, rule rehearsal; live execution verification blocked |
| NR-20261118-03 | Name correction confirmed; another person's plan is still intended for spouse execution | Resolve only name issue | Name issue member-confirmed; personalised-plan applicability remains unanswered | Pass, classification rehearsal |

Existing specifications C0004, C0010, C0073 and C0084 were consulted. These three inputs were actually rehearsed; the entire regression specification suite was not executed. Raw evidence and detailed case mapping remain restricted outside Git.
