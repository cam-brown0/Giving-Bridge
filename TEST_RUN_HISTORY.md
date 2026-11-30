# BetterWill — Test Run History

Central archive maintained on the `Tests` branch. Created 2026-11-28.
This file is append-only: do not erase earlier failures when their defects are fixed.
Use test-run IDs to link results back to `ISSUE_HISTORY.md`.

| Run ID | Date (America/Chicago) | Suite | Environment | Reported results | Verification status | Evidence |
|---|---|---|---|---|---|---|
| RUN-001 | 2026-11-28 (time not recorded) | Original `test_auth.py` (10 tests) | Earlier local isolated reproduction, SQLite | 10 passed; 3 warnings; 2.49 sec | **Previously reported, not independently verified from GitHub** | Earlier testing conversation, no persistent CI log |
| RUN-002 | 2026-11-28 (time not recorded) | Original 10 + expanded 11 | Earlier local isolated reproduction, SQLite | 19 passed; 2 failed; 4.46 sec | **Previously reported, not independently verified from GitHub** | Earlier testing conversation; test source now archived |
| RUN-003 | 2026-11-28 17:43 CST | Original 10 + expanded 11 pytest tests (21 total) | GitHub Actions Python 3.13 + disposable MySQL 8.4 (`charity_test`) | **19 passed, 2 failed, 1 warning; 3.97 s** | **Verified from GitHub Actions job log** | [Run 46202957910](https://github.com/cam-brown0/Giving-Bridge/actions/runs/46202957910); commit `45ab92bb430fa063df9b7a2553777e2eab52d448` |
| RUN-004 | 2026-11-28 18:03 CST | All 28 tests including 7 new BE cases | GitHub Actions Python 3.13 / pytest 9.2.0 / disposable MySQL 8.4 | **25 passed, 3 failed, 1 warning; 8.74s** | **Verified from GitHub Actions job log** | [Run 46204528627](https://github.com/cam-brown0/Giving-Bridge/actions/runs/46204528627); commit `516a5fc17c344bde44ef2e5f9f123c04a4cbde36` |
| RUN-005 | 2026-11-28 18:05 CST | 28-case backend regression suite, after issue-doc updates | GitHub Actions Python 3.13 / pytest 9.2.0 / disposable MySQL 8.4 | **25 passed, 3 failed, 1 warning; 8.69s** | **Verified from GitHub Actions job log** | [Run 46204672156](https://github.com/cam-brown0/Giving-Bridge/actions/runs/46204672156); commit `fbc8bf9e4e8d3fb2c8137ec012edc1844b54a5c6` |
| RUN-006 | 2026-11-30 13:39 CST | Frontend login and token storage: 12 component + 4 utility tests | GitHub Actions Node.js 22 / Vitest 5.1.2 / React Testing Library / jsdom (bootstrap install) | **16 passed, 0 failed, 2 test files** | **Verified in GitHub Actions; bootstrap installation** | [Run 46497569599](https://github.com/cam-brown0/Giving-Bridge/actions/runs/46497569599); commit `d0d686cf50806aaeee0d31f679d6b5664364b7fe` |
| RUN-007 | 2026-11-30 13:40 CST | Frontend login and token-storage regression against committed dependency lockfile | GitHub Actions Node.js 22 / Vitest 5.1.2 / jsdom; **npm ci** | **16 passed, 0 failed, 2 test files** | **Verified CI success using reproducible npm lockfile** | [Run 46497779403](https://github.com/cam-brown0/Giving-Bridge/actions/runs/46497779403); commit `5a7d524892ab2fc5aa9308c4a3fa33a43de4640a` |
| RUN-008 | 2026-11-30 13:56 CST | **Post-cleanup** backend API regression (28 tests; inherited Python caches removed) | GitHub Actions Python 3.13 + disposable MySQL 8.4 | **25 passed, 3 failed, 1 warning; 9.47s** | **Verified from GitHub Actions job log** | [Run 46500625916](https://github.com/cam-brown0/Giving-Bridge/actions/runs/46500625916); commit `bb18f25d073595a8362b483d4a3fd3a086ab0a82` |

## Details of RUN-002

The two failures reported in earlier isolated testing were:
- `test_whitespace_only_first_name_is_rejected`: expected HTTP 422, previous reported actual HTTP 201; reference BUG-AUTH-001.
- `test_whitespace_only_last_name_is_rejected`: expected HTTP 422, previous reported actual HTTP 201; reference BUG-AUTH-002.

**RUN-003 is now a verified MySQL GitHub Actions failure.** The first 19 tests passed; the two whitespace-name tests failed with observed HTTP 201 versus expected HTTP 422. New tests are tracked separately as RUN-004 until their own CI run completes.

## New run entry template

```text
RUN-NNN — YYYY-MM-DD HH:MM TZ
Branch / commit:
Tests / command:
Environment / test database (must be disposable):
Passed / failed / skipped / xfail:
Failed tests with exact expected / actual:
CI run URL or attached log:
Reported by:
Verification status:
New issues / changes to existing issue status:
```

Running the Backend suite with the current `tests/conftest.py` drops and recreates database tables. **Never direct it to a shared, staging, or production database.**

## RUN-003 — Verified GitHub Actions result

- **Date/time:** 2026-11-28 17:43 CST (GitHub started 23:43 UTC)
- **Source:** [MySQL pytest job log](https://github.com/cam-brown0/Giving-Bridge/actions/runs/46202957910/job/141159092218)
- **Result:** 19 passed, 2 failed, 1 warning in 3.97 seconds.
- **Failures:** `test_whitespace_only_first_name_is_rejected` and `test_whitespace_only_last_name_is_rejected`, both `assert 201 == 422`.
- **Status:** Confirmed unresolved; links to BUG-AUTH-001 and BUG-AUTH-002 in ISSUE_HISTORY.md.

## RUN-004 — Verified new 28-test suite

- **Date/time:** 2026-11-28 18:03 CST (GitHub run started 2026-11-29 00:03 UTC).
- **Evidence:** [GitHub Actions run](https://github.com/cam-brown0/Giving-Bridge/actions/runs/46204528627), job log and preserved JUnit XML artifact.
- **Result:** 28 collected, 25 passed, 3 failed, 1 warning in 8.74 seconds.
- **New passing tests:** BE-023, BE-024, BE-025, BE-027, BE-034, BE-037.
- **New failing test:** BE-026, expected HTTP 401 for JWT missing `exp`, actual HTTP 200. Open as SEC-AUTH-002, with proposed security requirement still needing confirmation.
- **Existing failures:** BUG-AUTH-001 and BUG-AUTH-002, both HTTP 201 rather than 422.
- **BE-022:** excluded and not executed. No application code was fixed by this test batch.

## RUN-005 — Latest verified baseline for the master Test Reports

- **Date:** 2026-11-28 approximately 18:05 CST (2026-11-29 00:05 UTC).
- **Commit:** `fbc8bf9e4e8d3fb2c8137ec012edc1844b54a5c6`.
- **Evidence:** [Run 46204672156](https://github.com/cam-brown0/Giving-Bridge/actions/runs/46204672156), [individual pytest job](https://github.com/cam-brown0/Giving-Bridge/actions/runs/46204672156/job/141164488564).
- **Result:** **28 collected, 25 passed, 3 failed, 1 warning; 8.69 seconds.**
- **Failures:** `BE-020` and `BE-021` both received HTTP 201 instead of 422; `BE-026` received HTTP 200 instead of 401 under the proposed mandatory-`exp` security rule.
- **Status:** No verified fix of those three failed tests. `BE-022` remains unexecuted by explicit decision.
- **Full case-by-case report:** [TEST_REPORTS.md](TEST_REPORTS.md).

## Frontend CI bootstrap attempts — historical setup issues (not product defects)

The following workflow attempts are retained because the testing history must include **previous failures** as well as successful runs. They occurred during setup, **before any login test case was executed**, and must not be counted as login feature failures.

| Attempt | Date (CST) | Observation | Outcome |
|---|---|---|---|
| [46497100723](https://github.com/cam-brown0/Giving-Bridge/actions/runs/46497100723) | 2026-11-30 ~13:36 | Vitest 4.0.0 and Vite 8 did not run together (`getBuiltins` / `fetchModule` error); **0 tests collected**. Workflow was incorrectly marked successful because `tee` hid the Vitest exit code. | **Infrastructure setup incident**, corrected with Vitest 5.1.2 and `set -o pipefail`. |
| [46497249242](https://github.com/cam-brown0/Giving-Bridge/actions/runs/46497249242) | 2026-11-30 ~13:37 | npm dependency resolution failed (`edgesOut` exception) before collection. | **Infrastructure setup incident**, not a frontend application defect. |
| [46497445386](https://github.com/cam-brown0/Giving-Bridge/actions/runs/46497445386) | 2026-11-30 ~13:38 | npm dependency resolution again failed (`edgesOut`), even after cleaning runner lockfile. | **Infrastructure setup incident**, later resolved by moving to Vitest 5.1.2. |

## RUN-006 — Initial verified frontend login suite

- **Date/time:** 2026-11-30 ~13:39 CST.
- **Branch:** `test/frontend-ui`; **commit:** `d0d686cf50806aaeee0d31f679d6b5664364b7fe`.
- **Evidence:** [GitHub Actions 46497569599](https://github.com/cam-brown0/Giving-Bridge/actions/runs/46497569599).
- **Execution:** React Testing Library / Vitest 5.1.2, Node.js 22, jsdom, simulated API calls and memory routing.
- **Results:** 12 login component tests (FE-L01–FE-L12) and 4 token-storage tests (FE-A01–FE-A04), **16 passed, 0 failed**.
- **Interpretation:** No product defects observed in these unit/component assertions. The tested source is not a real browser/backend integration.

## RUN-007 — Reproducible frontend CI verification

- **Date/time:** 2026-11-30 ~13:40 CST.
- **Branch:** `test/frontend-ui`; **commit:** `5a7d524892ab2fc5aa9308c4a3fa33a43de4640a`.
- **Evidence:** [GitHub Actions 46497779403](https://github.com/cam-brown0/Giving-Bridge/actions/runs/46497779403), including preserved verbose test log.
- **Environment:** Node.js 22, `npm ci` from committed package-lock.json, Vitest 5.1.2, React Testing Library, jsdom.
- **Results:** **16 passed, 0 failed**, 2 test files. The test job completed successfully.
- **Status:** Login testing milestone verified. Full browser, registration, dashboard, and live backend integration testing are still pending.
- **Per-test details:** [TEST_REPORTS.md](TEST_REPORTS.md).


## RUN-008 — Post-cleanup backend regression

- **Date/time:** 2026-11-30 13:56 CST (2026-11-30 19:56 UTC).
- **Branch/commit:** `test/api-auth` at `bb18f25d073595a8362b483d4a3fd3a086ab0a82`.
- **Evidence:** [GitHub Actions run 46500625916](https://github.com/cam-brown0/Giving-Bridge/actions/runs/46500625916) and [pytest job log](https://github.com/cam-brown0/Giving-Bridge/actions/runs/46500625916/job/142137331010).
- **Environment:** Python 3.13, pytest 9.2.0, isolated MySQL 8.4; JUnit XML preserved by workflow.
- **Change verified:** Removed tracked `__pycache__` files and added ignore rules to the test branch. The development `Backend` branch separately now retains only `tests/KNOWN_ISSUES.md`; exact cleanup commits are in [BRANCH_TESTING_STRUCTURE.md](BRANCH_TESTING_STRUCTURE.md).
- **Result:** **28 collected, 25 passed, 3 failed, 1 warning in 9.47 seconds**. The three failures are unchanged: BUG-AUTH-001 (whitespace-only first name: HTTP 201 vs 422), BUG-AUTH-002 (whitespace-only last name: HTTP 201 vs 422), SEC-AUTH-002 (JWT missing `exp`: HTTP 200 vs proposed 401).
- **Interpretation:** No new failures introduced by the cleanup. The test job remains red due to the three previously recorded, unresolved assertions. Do not count test runner status as a new issue.
