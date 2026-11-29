# Known Issues — Backend API Tests

Last reviewed: 2026-11-28 (America/Chicago)
Scope: `Backend` and `test/api-auth` branches. This file tracks **open or unresolved** findings near the API test code.

**Evidence policy:** The earlier local SQLite reproduction was preliminary. The original 21-test suite was subsequently **verified on GitHub Actions with disposable MySQL 8.4**: **19 passed, 2 failed, 1 warning** ([run 46202957910](https://github.com/cam-brown0/Giving-Bridge/actions/runs/46202957910), 2026-11-28 17:43 CST). Preserve this failure evidence after any fix. The new seven tests have not yet been verified by CI.

| ID | Test / area | Status | Severity (proposed) | First found | Method |
|---|---|---|---|---|---|
| BUG-AUTH-001 | `test_whitespace_only_first_name_is_rejected` | **Confirmed failing on MySQL CI** | Minor / S3 | 2026-11-28 | Expanded API test; reported expected 422, observed 201 in isolated reproduction |
| BUG-AUTH-002 | `test_whitespace_only_last_name_is_rejected` | Open — CI confirmation pending | Minor / S3 | 2026-11-28 | Expanded API test; reported expected 422, observed 201 in isolated reproduction |
| SEC-AUTH-001 | Self-registration with `role="org_admin"` | Under investigation — BE-022 excluded from this batch | Undetermined | 2026-11-28 | Source review of `app/schemas/user.py` and `app/routers/auth.py` |
| SEC-AUTH-002 | `test_be_026_token_without_expiration_is_rejected` | Added; CI pending | Security policy to confirm | 2026-11-28 | JWT decoder review and new test creation, no verified result yet |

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
- **Status:** New test written, CI result **not yet verified**. Confirm the expiration policy with the backend developer before making a production change.
- **Next:** Read GitHub Actions results, record response, date and run URL. If observed HTTP 200 and policy confirmed, file a defect.

## New batch on test/api-auth (2026-11-28)

- `test_security.py`: BE-023 password hashing, BE-024 unique salted hashes, BE-025 account isolation, BE-026 mandatory expiration claim, BE-027 no secret leakage.
- `test_database.py`: BE-034 database health, BE-037 persisted user/role relationship.
- **28 tests total** (21 existing + 7 new), pending verification of the new batch.
- BE-022 is **excluded by request**. The existing SEC-AUTH-001 investigation is preserved but not included in the new tests.
- CI uses `python -m pytest -v -ra --junitxml=test-results/backend-api-results.xml tests/` and uploads a JUnit report even when tests fail.
