# Known Issues — Backend API Tests

Last reviewed: 2026-11-30 (America/Chicago)
Scope: `Backend` and `test/api-auth` branches. This file tracks **open or unresolved** findings near the API test code.

**Branch organization (2026-11-30):** The `Backend` development branch now contains **only this file** in `tests/`. Original `test_auth.py`, `conftest.py`, and `pytest.ini` were preserved on [`test/api-auth`](https://github.com/cam-brown0/Giving-Bridge/tree/test/api-auth) and in [`Tests/archive/`](https://github.com/cam-brown0/Giving-Bridge/tree/Tests/archive). Python bytecode caches were removed and a root `.gitignore` now excludes them. Run API tests from `test/api-auth`, **not** this development branch. The test run history and permanent defect records remain on `Tests`.

**Post-cleanup regression (RUN-008):** [GitHub Actions run 46500625916](https://github.com/cam-brown0/Giving-Bridge/actions/runs/46500625916) on 2026-11-30 at 13:56 CST used the **separate** `test/api-auth` branch after cache cleanup. All 28 tests still ran: **25 passed, 3 failed, 1 warning**. Existing BUG-AUTH-001, BUG-AUTH-002 and SEC-AUTH-002 remain unresolved; the cleanup did not introduce new failures.

**Evidence policy:** The earlier local SQLite reproduction was preliminary. The original 21-test suite was subsequently **verified on GitHub Actions with disposable MySQL 8.4**: **19 passed, 2 failed, 1 warning** ([run 46202957910](https://github.com/cam-brown0/Giving-Bridge/actions/runs/46202957910), 2026-11-28 17:43 CST). Preserve this failure evidence after any fix. The seven new tests were verified on MySQL CI: **6 passed, 1 failed**. The full suite had **25 passed, 3 failed, 1 warning** in 8.74 seconds ([run 46204528627](https://github.com/cam-brown0/Giving-Bridge/actions/runs/46204528627), 2026-11-28 18:03 CST).

| ID | Test / area | Status | Severity (proposed) | First found | Method |
|---|---|---|---|---|---|
| BUG-AUTH-001 | `test_whitespace_only_first_name_is_rejected` | **Confirmed failing on MySQL CI** | Minor / S3 | 2026-11-28 | Expanded API test; expected 422, observed 201 in MySQL CI |
| BUG-AUTH-002 | `test_whitespace_only_last_name_is_rejected` | **Confirmed failing on MySQL CI** | Minor / S3 | 2026-11-28 | Expanded API test; expected 422, observed 201 in MySQL CI |
| SEC-AUTH-001 | Self-registration with `role="org_admin"` | Under investigation — BE-022 excluded from this batch | Undetermined | 2026-11-28 | Source review of `app/schemas/user.py` and `app/routers/auth.py` |
| SEC-AUTH-002 | `test_be_026_token_without_expiration_is_rejected` | **Confirmed test failure on MySQL CI; security policy review needed** | Security policy to confirm | 2026-11-28 | JWT decoder review; MySQL CI confirmed HTTP 200 vs expected 401 |

## BUG-AUTH-001 — whitespace-only first name

- **How found:** `tests/test_auth_extended.py::test_whitespace_only_first_name_is_rejected` on `test/api-auth`, plus inspection of schema and registration handler.
- **Reproduction:** POST `/auth/register` with valid email, password, last name, and `"first_name": "   "`.
- **Expected:** 422 validation error; no user created.
- **Confirmed actual:** HTTP 201 (expected 422) on MySQL CI [run 46202957910](https://github.com/cam-brown0/Giving-Bridge/actions/runs/46202957910). Whitespace is removed only after length validation.
- **Code locations:** `app/schemas/user.py` (`Field(min_length=1)`), `app/routers/auth.py` (`payload.first_name.strip()`).
- **Next:** Backend developer to validate trimmed values before persisting, then rerun and capture the successful CI result.
- **Resolution:** Confirmed on MySQL CI; no verified fix or passing retest as of 2026-11-28.

## BUG-AUTH-002 — whitespace-only last name

- **How found:** `tests/test_auth_extended.py::test_whitespace_only_last_name_is_rejected`, plus source review.
- **Reproduction:** POST `/auth/register` with valid email, password, first name, and `"last_name": "   "`.
- **Expected:** 422 validation error; no user created.
- **Confirmed actual:** HTTP 201 (expected 422) on MySQL CI [run 46202957910](https://github.com/cam-brown0/Giving-Bridge/actions/runs/46202957910). The strip step can make the saved name empty.
- **Code locations:** `app/schemas/user.py` and `app/routers/auth.py`.
- **Next:** Fix validation centrally, rerun both name tests, and capture the successful CI result.
- **Resolution:** Confirmed on MySQL CI; no verified fix or passing retest as of 2026-11-28.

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

## SEC-AUTH-002 — JWT without an expiration claim (BE-026)

- **How found:** Code review of `app/services/security.py::decode_access_token`. It calls `jwt.decode` without requiring the `exp` field. The new test `tests/test_security.py::test_be_026_token_without_expiration_is_rejected` checks whether `GET /users/me` returns 401 for a correctly signed token missing the expiry claim.
- **Expected security policy:** Every accepted access token has a finite expiration. A token missing `exp` should be rejected.
- **Status:** Confirmed failing in MySQL CI: API returned 200 rather than 401. Security-hardening requirement still needs agreement with backend developer; do not mark it as a verified exploit.
- **Next:** Confirm the security requirement with the backend owner, then enforce expiration-claim validation if approved, and rerun BE-026 with fix/CI evidence.

## New batch on test/api-auth (2026-11-28)

- `test_security.py`: BE-023 password hashing, BE-024 unique salted hashes, BE-025 account isolation, BE-026 mandatory expiration claim, BE-027 no secret leakage.
- `test_database.py`: BE-034 database health, BE-037 persisted user/role relationship.
- **28 tests total** (21 existing + 7 new), **25 passed / 3 failed / 1 warning**, verified on disposable MySQL 8.4 via [GitHub Actions run 46204528627](https://github.com/cam-brown0/Giving-Bridge/actions/runs/46204528627).
- BE-022 is **excluded by request**. The existing SEC-AUTH-001 investigation is preserved but not included in the new tests.
- CI uses `python -m pytest -v -ra --junitxml=test-results/backend-api-results.xml tests/` and uploads a JUnit report even when tests fail.

## Verified CI results for new batch (2026-11-28 18:03 CST)

- **GitHub Actions:** [run 46204528627](https://github.com/cam-brown0/Giving-Bridge/actions/runs/46204528627), commit `516a5fc17c344bde44ef2e5f9f123c04a4cbde36`, Python 3.13 / pytest 9.2.0 / disposable MySQL 8.4.
- **28 collected, 25 passed, 3 failed, 1 warning (8.74 seconds).** JUnit XML uploaded as a GitHub Actions artifact.
- **Newly added:** BE-023 passed (bcrypt password storage), BE-024 passed (unique salts), BE-025 passed (token/account isolation), BE-026 **failed** (HTTP 200 vs expected HTTP 401, missing JWT `exp`), BE-027 passed (no password in login response), BE-034 passed (healthy DB check), BE-037 passed (user-role persistence).
- **Unresolved earlier failures:** BUG-AUTH-001 and BUG-AUTH-002 still failed (HTTP 201 vs expected HTTP 422).
- **Status:** SEC-AUTH-002 is confirmed as a **failed security-hardening test**; discuss desired expiration policy before changing production code. All three failing tests remain in the suite.
