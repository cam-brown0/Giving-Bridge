# BetterWill — Active Issues

**Branch:** `Tests`  
**Last reviewed:** 2026-12-07 (America/Chicago)  
**Purpose:** One concise, branch-organized list of **currently unresolved** testing findings. This is a living snapshot, not the permanent defect history.

> **Important:** The items below are open *testing findings* recorded in repository documents. They are **not GitHub Issues tickets**; the repository's issue tracker currently has no open issues. Some items are confirmed test failures, while others are still source-review findings or investigations. Do not treat all entries as verified defects.

## Open issues at a glance

| Affected code branch | Open findings | Confirmed failing automated tests | Other unresolved findings |
|---|---:|---:|---:|
| `Backend` | 4 | 3 | 1 policy investigation |
| `Frontend` | 4 | 0 | 4 source/navigation/accessibility findings awaiting execution or review |
| `Database` | 2 | 0 | 1 source defect pending execution; 1 investigation |
| `main` | 2 | 0 | 2 source defects pending build/SQL verification |
| **Total** | **12** | **3** | **9** |

The `test/api-auth` branch contains the executable tests reproducing the backend findings; it is listed with `Backend` rather than counted a second time. The Backend development branch now stores only `tests/KNOWN_ISSUES.md` as testing-related content. [Post-cleanup RUN-008](https://github.com/cam-brown0/Giving-Bridge/actions/runs/46500625916) reproduced the same three open test failures; no new issue was created.

## Backend — 4 open findings

**Affected code:** [`Backend` branch](https://github.com/cam-brown0/Giving-Bridge/tree/Backend)  
**Tests:** [`test/api-auth`](https://github.com/cam-brown0/Giving-Bridge/tree/test/api-auth/tests)  
**Local issue record:** [`Backend/tests/KNOWN_ISSUES.md`](https://github.com/cam-brown0/Giving-Bridge/blob/Backend/tests/KNOWN_ISSUES.md)

| Issue ID | Description | Current status | Test / discovery | First found | Next action |
|---|---|---|---|---|---|
| **BUG-AUTH-001** | Whitespace-only first name is accepted on registration | **OPEN — confirmed MySQL CI failure**; expected 422, actual 201 | BE-020 / `test_whitespace_only_first_name_is_rejected` | 2026-11-28 | Validate trimmed names before saving; rerun test and capture passing CI evidence |
| **BUG-AUTH-002** | Whitespace-only last name is accepted on registration | **OPEN — confirmed MySQL CI failure**; expected 422, actual 201 | BE-021 / `test_whitespace_only_last_name_is_rejected` | 2026-11-28 | Fix same validation issue; rerun test and capture passing CI evidence |
| **SEC-AUTH-002** | Correctly signed JWT without `exp` is accepted | **OPEN — confirmed security-test failure, proposed policy pending approval**; expected 401, actual 200 | BE-026 / `test_be_026_token_without_expiration_is_rejected` | 2026-11-28 | Agree whether expiration claims must be mandatory; if yes, enforce and retest |
| **SEC-AUTH-001** | Public registration accepts `org_admin` role | **OPEN — investigation only, not a proven vulnerability** | Code review of `UserCreate.role` and registration handler; **BE-022 deliberately excluded** | 2026-11-28 | Confirm intended organization-admin registration and approval policy before creating a test |

**Verified regression evidence:** [GitHub Actions run 46204672156](https://github.com/cam-brown0/Giving-Bridge/actions/runs/46204672156), 2026-11-28 18:05 CST: **28 executed, 25 passed, 3 failed**. These three failures are BUG-AUTH-001, BUG-AUTH-002 and SEC-AUTH-002. No successful fix/retest is recorded in the current documents.

## Frontend — 4 open findings

**Affected code:** [`Frontend` branch](https://github.com/cam-brown0/Giving-Bridge/tree/Frontend)  
**Local issue record:** [`Frontend/tests/KNOWN_ISSUES.md`](https://github.com/cam-brown0/Giving-Bridge/blob/Frontend/tests/KNOWN_ISSUES.md)

| Issue ID | Description | Current status | Discovery | First found | Next action |
|---|---|---|---|---|---|
| **FE-001** | Login page references `/donation-box.png`, but that image is absent from the branch's `public/` files | **OPEN — source finding, browser verification pending** | Review of `src/pages/Login.jsx` and frontend asset list | 2026-11-28 | Run frontend, confirm failed image request, correct path/add asset, then retest |
| **FE-005** | `App.jsx` imports `./pages/ThankYou`, but tracked file is `Thankyou.jsx` | **OPEN — exact case-sensitive import mismatch, build verification pending** | 2026-12-07 source/tree audit; FE-RT01 added | 2026-12-07 | Align import and filename; verify Linux Vite build and FE-RT01 |
| **FE-006** | Header links to `/how-it-works` and `/impact` without matching App routes | **OPEN — static navigation mismatch, browser check pending** | 2026-12-07 source audit; FE-RT02 added | 2026-12-07 | Add approved routes or adjust links; verify route navigation in browser |
| **FE-010** | Header shopping-cart icon toggle lacks an accessible name | **OPEN — source-level a11y concern, browser audit pending** | 2026-12-07 source audit | 2026-12-07 | Add accessible label, then verify keyboard/axe and screen-reader naming |

The most recent completed frontend suite **before the December 7 changes** contained 53 passing tests ([December 3 CI](https://github.com/cam-brown0/Giving-Bridge/actions/runs/47174897206)). The new 39 frontend tests are committed but **NOT YET VERIFIED**; GitHub Actions runs are queued or have ended with startup failures before jobs begin. FE-005 and FE-006 are source-confirmed mismatches, **not yet proven GitHub Actions assertions**. FE-010 requires a browser/a11y check. FE-001 still needs image loading verification. See [December 7 test specifications](TEST_REPORTS.md). Unfinished payment processing, wishlist search and settings persistence are feature gaps, **not included as confirmed product defects** in this active-only table.

## Database — 2 open findings

**Affected code:** [`Database` branch](https://github.com/cam-brown0/Giving-Bridge/tree/Database)  
**Local issue record:** [`Database/KNOWN_ISSUES.md`](https://github.com/cam-brown0/Giving-Bridge/blob/Database/KNOWN_ISSUES.md)

| Issue ID | Description | Current status | Discovery | First found | Next action |
|---|---|---|---|---|---|
| **DB-001** | Malformed foreign-key declaration in `Users` (`FOREIGN KEY ()`) | **OPEN — invalid DDL visible in source; MySQL execution pending** | Review of `Database/schema.sql` | 2026-11-28 | Run schema against disposable MySQL, record error, correct definition and retest |
| **DB-002** | Explicit foreign-key constraint names such as `UserID` and `Org` are reused | **OPEN — under verification**; exact impact not yet tested | Review of `Database/schema.sql` | 2026-11-28 | Validate against disposable MySQL 8.4 and correct names if required |

These are separate from the `Backend/db/schema.sql` version; do not assume both branches have the same defects.

## main — 2 open findings

**Affected code:** [`main` branch](https://github.com/cam-brown0/Giving-Bridge/tree/main)  
**Local issue record:** [`main/KNOWN_ISSUES.md`](https://github.com/cam-brown0/Giving-Bridge/blob/main/KNOWN_ISSUES.md)  
**Permanent history:** [`ISSUE_HISTORY.md`](ISSUE_HISTORY.md)

| Issue ID | Description | Current status | Discovery | First found | Next action |
|---|---|---|---|---|---|
| **MAIN-001** | `src/App.jsx` imports `./pages/dashboard` while the file is named `Dashboard.jsx` | **OPEN — source finding; case-sensitive build not yet verified** | Import path and file-name review | 2026-11-28 | Run `npm run build` in a case-sensitive environment, correct casing and retest |
| **MAIN-002** | `main/schema.sql` has the same malformed `Users` foreign-key stub as DB-001 | **OPEN — source defect, MySQL run pending** | SQL source review | 2026-11-28 | Verify on disposable MySQL, align approved schema, retest |

**Overlap note:** DB-001 and MAIN-002 describe similar SQL defects on **different branches**. They remain separate rows so each branch's correction can be checked independently.

## Rules for keeping this file current

1. **Include only unresolved findings:** confirmed open defects and explicitly unresolved source-review/policy investigations. Label those categories separately.
2. **Exclude** passed tests, closed/verified-fixed issues, intentionally deferred tests, unfinished features and generic coverage gaps (such as FE-002 through FE-004).
3. **Group by affected implementation branch.** A test branch may reproduce a defect without creating a duplicate issue entry.
4. **When a new issue is found:** record its stable ID, first-found date, source branch, finding, actual/expected, test or evidence link, and next action here; add the full event to [`ISSUE_HISTORY.md`](ISSUE_HISTORY.md).
5. **When a fix is verified:** remove the resolved issue from **this active-only file**, but preserve its discovery, fix commit, retest and closed status in [`ISSUE_HISTORY.md`](ISSUE_HISTORY.md), [`TEST_REPORTS.md`](TEST_REPORTS.md) and [`TEST_RUN_HISTORY.md`](TEST_RUN_HISTORY.md).
6. **Do not automatically convert investigations into confirmed bugs.** Obtain an executed test or explicit requirements decision and record the evidence.
7. Recheck branch-local `KNOWN_ISSUES.md` files and recent CI evidence whenever this snapshot is updated; update **Last reviewed**.

**Historical records:** [Test reports](TEST_REPORTS.md) · [Issue history](ISSUE_HISTORY.md) · [Run history](TEST_RUN_HISTORY.md).
