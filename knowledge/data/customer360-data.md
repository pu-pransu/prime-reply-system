# Customer 360 data: where it lives and how to look up an investor

Updated 19 November 2026 (Pranshu). Operational data-location fact, not advisory policy.

The single Customer 360 sheet (`Elite_Prime_Strategy_Preferences_Allocation_Base`, ID beginning `1lNcSo76`) hit Google's size limit on 19 November 2026 and is **frozen**: it receives no updates after that date. Do not use it as a current plan source. It remains only as a historical backup.

The data now lives in a common file plus 32 user files, refreshed every 3 hours from Snowflake by the GitLab job `customer360_sync`. The tab names and columns are the same as in the old sheet.

## Start here (this link does not change)

Common file: https://docs.google.com/spreadsheets/d/1h1RnNdoFDI2CR8dvM1SscUh1Xb0_nogICZfJwLmlLCk

| Tab | Contents |
|---|---|
| Mapping | One row per investor: USER_ID, PU_USER_ID, PHONE, EMAIL, FETCH_DATE, FILE, FILE_LINK |
| Funds | Fund master per ISIN: name, category, AMC, exit-load rules, benchmark. **No minimum SIP column** (checked 30 Nov 2026): SIP minimums must be verified from the scheme or the app |
| ISIN's | ISIN to fund name |
| Meta | B1 last successful sync (IST), B2 last run, B3 OK or FAILED, then row counts and file sizes |
| Files | The list of the 32 user files |

## Looking up an investor: use the Agent Lookup sheet

Sheet: **Customer 360 Agent Lookup**, https://docs.google.com/spreadsheets/d/1K4yMvdgp_t-7_h5nDO3jPgX7DB2j29Pvu5mEezH-uoM (owner Pransu, private). The sync job never writes to it. It only reads the Customer 360 files through formulas.

1. Pick the identifier in the order below (step 0). Write it to **Lookup!B1**. That cell is the **only** cell you may ever write, in this sheet or any other. Never write to a Customer 360 file.
2. Read **Lookup!A1:G13**. B2 is the status: go on only if it says `OK`. "More than one account" or "No customer found" is a red flag. B3 is the data time (IST). B4 is the USER_ID used.
3. Read the tabs for that customer: **Allocation** (A1:K3; C1 must say OK and B3 must equal B4; join CONTENT to CONTENT_8), **Strategy**, **Preferences**, **Holdings** (fund names included), **Lumpsum**, and **PlanFunds** (names, categories, AMC and SIP availability for every ISIN in the plan).
4. When done, clear Lookup!B1. One lookup at a time: if B1 already holds a value you didn't write, wait a minute and read it again before overwriting.

If the sheet is unavailable or B2 is not `OK`, stop: it is a red flag. Tag a person with what's missing. Don't scan the Customer 360 files yourself.

## Reference: how the data is laid out (used by the lookup sheet; for people, not for agent lookups)

0. **Which identifier to try first** (Pransu, 3 Dec 2026): a phone number in the email subject, then a phone number anywhere in the email, then the sender's email address. Customers often write from an address that is not on their account.
1. In **Mapping**, search the investor's own identifier: User ID (starts with `U`), PU User ID, phone (last 10 digits, no country code) or email (lowercase). Several matches for one phone or email means several accounts: resolve against the sender and thread; never merge them.
2. Open the link in that row's **FILE_LINK**. Always take it fresh from Mapping. Do not reuse a link from an earlier case or infer the file from the ID.
3. In that file, use only rows whose USER_ID equals the investor's User ID. Each file holds many investors.
4. **Read the ID and the data in the same read.** Row order can change between syncs, so a row number found earlier may hold another customer later. Holdings, Funds and ISIN's have thousands of unsorted rows and cannot be scanned by an agent. The orchestrator (code) should collect the customer's rows and the fund names for their ISINs and pass them to Advisory as one packet.

## Tabs in the investor's file

- **Allocation:** the allocation plan. JSON in CONTENT; long plans continue in CONTENT_2 to CONTENT_8. Concatenate every segment in order before parsing. Also PHONE, EMAIL, ISIN and FETCH_DATE. With several plan rows, the plan date is allocationSnapshotDate inside the JSON; use the latest.
- **Strategy** and **Preferences:** questionnaire submissions, same CONTENT segment rule. Freshness and supersession checks are unchanged (see knowledge/data/json-review.md and PS-20).
- **Holdings:** the investor's live portfolio, one row per fund: value, invested, gains, exit load, active SIPs.

## Things to keep straight

- Plan amounts and current percentages are a snapshot from the plan date. Holdings is the live portfolio. Say which one a figure comes from.
- FETCH_DATE is the investor's last MF Central portfolio fetch. If it is old, live holdings may be out of date.
- If idealSipAmount is empty, the app uses Rs 1,00,000 as the default monthly SIP amount.
- JSON dates are UTC milliseconds. Convert to IST before quoting them.
- Gold and global SIPs: the plan's 0% for the member's own gold or global funds is netted against the parking target, not a stop instruction. Parking ISINs and the rule are in GS-03 and AP-12 in the knowledge bank.
- Check Meta B1 for freshness. A successful sync proves the data refreshed, not that every investor has a current valid plan.

Access to these files is a separate permission from GitHub or Gmail access. If a file cannot be opened, report that exact limitation.
