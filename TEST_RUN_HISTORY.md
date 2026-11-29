# Giving-Bridge — Test Run History

Central archive maintained on the `Tests` branch. Created 2026-11-28.
This file is append-only: do not erase earlier failures when their defects are fixed.
Use test-run IDs to link results back to `ISSUE_HISTORY.md`.

| Run ID | Date (America/Chicago) | Suite | Environment | Reported results | Verification status | Evidence |
|---|---|---|---|---|---|---|
| RUN-001 | 2026-11-28 (time not recorded) | Original `test_auth.py` (10 tests) | Earlier local isolated reproduction, SQLite | 10 passed; 3 warnings; 2.49 sec | **Previously reported, not independently verified from GitHub** | Earlier testing conversation, no persistent CI log |
| RUN-002 | 2026-11-28 (time not recorded) | Original 10 + expanded 11 | Earlier local isolated reproduction, SQLite | 19 passed; 2 failed; 4.46 sec | **Previously reported, not independently verified from GitHub** | Earlier testing conversation; test source now archived |
| RUN-003 | 2026-11-28 17:43 CST | Original 10 + expanded 11 pytest tests (21 total) | GitHub Actions Python 3.13 + disposable MySQL 8.4 (`charity_test`) | **19 passed, 2 failed, 1 warning; 3.97 s** | **Verified from GitHub Actions job log** | [Run 46202957910](https://github.com/cam-brown0/Giving-Bridge/actions/runs/46202957910); commit `45ab92bb430fa063df9b7a2553777e2eab52d448` |
| RUN-004 | 2026-11-28 — verification pending | Complete pytest suite including BE-023 through BE-027, BE-034, BE-037 (28 tests) | GitHub Actions + disposable MySQL 8.4 | **Pending: do not claim a pass or failure yet** | New run pending | [Actions for test/api-auth](https://github.com/cam-brown0/Giving-Bridge/actions) |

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

## RUN-004 — Pending new 28-test suite

- **Date introduced:** 2026-11-28 (CST). Seven additional, documented tests written to `test_security.py` and `test_database.py`.
- **Execution:** GitHub Actions configured to discover all tests and preserve JUnit XML artifacts. Await a completed CI run at the latest branch commit before recording exact results.
- **Note:** A passing result is NOT assumed. BE-026 may fail because the decoder does not currently require a JWT expiration claim.
