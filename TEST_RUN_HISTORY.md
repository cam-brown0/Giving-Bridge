# Giving-Bridge — Test Run History

Central archive maintained on the `Tests` branch. Created 2026-11-28.
This file is append-only: do not erase earlier failures when their defects are fixed.
Use test-run IDs to link results back to `ISSUE_HISTORY.md`.

| Run ID | Date (America/Chicago) | Suite | Environment | Reported results | Verification status | Evidence |
|---|---|---|---|---|---|---|
| RUN-001 | 2026-11-28 (time not recorded) | Original `test_auth.py` (10 tests) | Earlier local isolated reproduction, SQLite | 10 passed; 3 warnings; 2.49 sec | **Previously reported, not independently verified from GitHub** | Earlier testing conversation, no persistent CI log |
| RUN-002 | 2026-11-28 (time not recorded) | Original 10 + expanded 11 | Earlier local isolated reproduction, SQLite | 19 passed; 2 failed; 4.46 sec | **Previously reported, not independently verified from GitHub** | Earlier testing conversation; test source now archived |
| RUN-003 | Not yet recorded | GitHub Actions `test/api-auth` (MySQL 8.4) | GitHub-hosted runner and disposable `charity_test` | **Pending** | No verified CI run results available | Workflow source archived, not an execution log |

## Details of RUN-002

The two failures reported in earlier isolated testing were:
- `test_whitespace_only_first_name_is_rejected`: expected HTTP 422, previous reported actual HTTP 201; reference BUG-AUTH-001.
- `test_whitespace_only_last_name_is_rejected`: expected HTTP 422, previous reported actual HTTP 201; reference BUG-AUTH-002.

**Do not interpret the two failed tests as a confirmed MySQL GitHub Actions result.** To obtain project-grade evidence, execute the workflow on `test/api-auth`, capture its URL and exact results, then append a new run row.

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
