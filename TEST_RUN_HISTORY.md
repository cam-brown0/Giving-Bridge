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
