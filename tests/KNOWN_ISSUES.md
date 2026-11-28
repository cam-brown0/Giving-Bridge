# Known Issues — Backend API Tests

Last reviewed: 2026-11-28 (America/Chicago)
Scope: `Backend` and `test/api-auth` branches. This file tracks **open or unresolved** findings near the API test code.

**Evidence policy:** Prior results were reported from an isolated local reproduction using a disposable SQLite database (19 passed / 2 failed out of 21). They have **not yet been verified through this repository's GitHub Actions + MySQL workflow**. Do not call those results an official CI run. Preserve the original result/history even after a fix.

| ID | Test / area | Status | Severity (proposed) | First found | Method |
|---|---|---|---|---|---|
| BUG-AUTH-001 | `test_whitespace_only_first_name_is_rejected` | Open — CI confirmation pending | Minor / S3 | 2026-11-28 | Expanded API test; reported expected 422, observed 201 in isolated reproduction |
| BUG-AUTH-002 | `test_whitespace_only_last_name_is_rejected` | Open — CI confirmation pending | Minor / S3 | 2026-11-28 | Expanded API test; reported expected 422, observed 201 in isolated reproduction |
| SEC-AUTH-001 | Self-registration with `role="org_admin"` | Under investigation — needs role policy decision and test | Undetermined | 2026-11-28 | Source review of `app/schemas/user.py` and `app/routers/auth.py` |

## BUG-AUTH-001 — whitespace-only first name

- **How found:** `tests/test_auth_extended.py::test_whitespace_only_first_name_is_rejected` on `test/api-auth`, plus inspection of schema and registration handler.
- **Reproduction:** POST `/auth/register` with valid email, password, last name, and `"first_name": "   "`.
- **Expected:** 422 validation error; no user created.
- **Previously reported actual:** 201; whitespace is removed only after length validation.
- **Code locations:** `app/schemas/user.py` (`Field(min_length=1)`), `app/routers/auth.py` (`payload.first_name.strip()`).
- **Next:** Confirm on isolated MySQL CI; backend developer to validate trimmed values before persisting; rerun the same test.
- **Resolution:** Not fixed or retested as of 2026-11-28.

## BUG-AUTH-002 — whitespace-only last name

- **How found:** `tests/test_auth_extended.py::test_whitespace_only_last_name_is_rejected`, plus source review.
- **Reproduction:** POST `/auth/register` with valid email, password, first name, and `"last_name": "   "`.
- **Expected:** 422 validation error; no user created.
- **Previously reported actual:** 201 (isolated reproduction); `.strip()` can make the stored name empty.
- **Code locations:** `app/schemas/user.py` and `app/routers/auth.py`.
- **Next:** Verify via MySQL CI, fix validation centrally, rerun both name tests.
- **Resolution:** Not fixed or retested as of 2026-11-28.

## SEC-AUTH-001 — user-selected organization-admin role

- **How found:** Source inspection: `UserCreate.role` permits `"org_admin"` and the registration handler copies `payload.role` into `UserRole`.
- **Potential impact:** Public registration may assign privileged roles without approval.
- **Status:** **Investigation, not a confirmed failed test or proven vulnerability.** Ask the team whether self-service organization-admin registration is intentionally permitted.
- **Next:** Specify the intended role approval rule; write an authorization test based on that rule; consider making public registration donor-only if authorization is required.

## Running and recording tests

- Run the tests from `test/api-auth` using the disposable `charity_test` MySQL database and `.github/workflows/api-tests.yml`. The existing `tests/conftest.py` drops and creates tables for each test. **Never point it at a shared or production database.**
- Record all CI results (including failures) in the `Tests` branch under `TEST_RUN_HISTORY.md`. Do not overwrite history when defects are fixed.
- Track the authoritative cross-branch defect lifecycle in `Tests/ISSUE_HISTORY.md` (the `Tests` branch root), with a new entry for each retest and the commit/CI run link.
- When resolved: update **Status**, **Fix commit/PR**, **Retested date**, **Evidence**, and **Resolution**, and leave the historical detection details intact.
- These markdown records are documentation; **GitHub Issues have not yet been created**.
