# Testing Document and Specification: Test Reports

**Application:** BetterWill  
**Document:** Test Reports and Test Case Specifications  
**Version:** 1.6 — living document  
**Last reviewed:** 2026-12-03 (America/Chicago)  
**Maintained on:** GitHub `Tests` branch  
**Current test branches:** `test/api-auth` (backend) and `test/frontend-ui` (frontend)  
**Status:** Active — 28 backend tests (25 pass / 3 fail) and 53 frontend component/API tests (53 pass / 0 fail)

> **Live issue dashboard:** [ACTIVE_ISSUES.md](ACTIVE_ISSUES.md) lists only currently open findings by branch; this test report preserves historical test results.

> **Purpose:** This is the ongoing master report of test cases, actual outcomes, outstanding defects and retests. Update it after every meaningful test run. Keep the separate [Test Run History](TEST_RUN_HISTORY.md) and [Issue History](ISSUE_HISTORY.md) append-only so older failures remain visible after fixes.

## Introduction

BetterWill is a charity wishlist and donation application. This document records the software testing performed against the implemented features and the corresponding test evidence. It is intended for the project's tester and developers, with test results organized by feature and traceable to executable code, GitHub Actions runs and defect records.

The attached example uses the structure of a **Test Plan**. This document retains its formal headings where useful, but adapts them to a **Test Report**: individual test specifications, execution results, incident reports, and a procedure for future revisions are included.

**Scope:** testing work only; not a project-development status report. An unimplemented feature is marked **Not Tested**, not automatically **Failed**. The expanded frontend component/API suite is independently verified with **53 passed / 0 failed** (RUN-010), separately from the backend's **25 passed / 3 failed** (RUN-008). These are not one combined end-to-end run.

## Terminology

| Term | Definition |
|---|---|
| Test case | A single defined check containing inputs or steps, expected outcome, observed outcome and status |
| pytest | Python testing framework used for automated backend API tests |
| FastAPI TestClient | In-process HTTP client for exercising the backend endpoints |
| JWT / bearer token | Signed credential submitted to protected API endpoints |
| CI / GitHub Actions | Remote automation that provisions services and executes tests against a recorded commit |
| PASS | The test assertion matched the specified expected result |
| FAIL | An executed test assertion did not match its expected result |
| NOT RUN | Test exists, but no execution result is available for the reported run |
| BLOCKED | A prerequisite prevents meaningful execution (e.g., an unfinished endpoint) |
| Defect / incident | Unexpected behavior or unresolved requirement, tracked by a stable issue ID |
| Regression testing | Re-running existing tests after changes to detect broken behavior |
| Test database | A disposable MySQL database isolated from production and shared team data |

## Items Tested

Backend CI evidence covers registration, authentication, JWT handling, security assertions and database health. Frontend CI covers login and registration form controls, token storage, dashboard access/logout and the real API helper's fetch formatting/error handling via mocked network boundaries. Native browser constraint behavior is **not** fully verified in jsdom.

**Latest verified backend execution:** [GitHub Actions run 46500625916](https://github.com/cam-brown0/Giving-Bridge/actions/runs/46500625916) on **2026-11-30 at 13:56 CST** (19:56 UTC), commit `bb18f25d073595a8362b483d4a3fd3a086ab0a82`. Following removal of generated Python caches from the test branch, all **28 tests still executed: 25 PASS, 3 FAIL, 1 warning** in **9.47 seconds**. This confirms no new regressions from the branch cleanup; the three previously identified failures remain.

**Branch structure:** The `Backend` development branch now contains only `tests/KNOWN_ISSUES.md` as QA-related content; all runnable backend tests, fixtures, and pytest configuration remain on `test/api-auth`. Original files were preserved in the `Tests/archive/` before cleanup. See [BRANCH_TESTING_STRUCTURE.md](BRANCH_TESTING_STRUCTURE.md).

## Items Not Tested / Deferred

- **BE-022 — role `org_admin` self-registration:** intentionally excluded from the next testing batch by decision; the separate `SEC-AUTH-001` concern remains under investigation until role-approval requirements are defined.
- **Frontend beyond current component scope:** real-browser validation/visual rendering, live backend integration, accessibility, responsive layout, full wishlist/donation functionality and end-to-end flows remain NOT TESTED. Registration, dashboard and API-client unit tests are now executed and passed.
- **Donation and wishlist workflows:** creation, editing, funding, totals, permissions, checkout and payment-related behavior await implemented endpoints and agreed acceptance criteria.
- **Further backend checks:** database-outage health checks, concurrent duplicate signups, migrations, rate limiting, and performance/load tests are not part of this 28-test execution.
- **Database schema branch checks:** static issues tracked separately are not treated as verified runtime test failures here.

## Approach

**Type:** Automated functional, negative-input, boundary, API security and database verification tests, with future regression and frontend testing planned.

**Execution:** GitHub Actions workflow [`.github/workflows/api-tests.yml`](https://github.com/cam-brown0/Giving-Bridge/blob/test/api-auth/.github/workflows/api-tests.yml) runs `python -m pytest -v -ra --junitxml=test-results/backend-api-results.xml tests/` from `test/api-auth`. It provisions Python 3.13 and an isolated MySQL 8.4 service, then uploads a JUnit XML report even if pytest fails. The saved artifact has a workflow retention window and should not replace this persistent report.

**Isolation:** `tests/conftest.py` drops and recreates tables for each test in the disposable `charity_test` database. Never use this suite against a shared, staging or production database.

**Relationship to requirements:** Each case describes expected API behavior grounded in current code or an explicit proposed security rule. Where a requirement has not been agreed (notably BE-026), the report distinguishes a *verified assertion failure* from an *approved production defect*.

## Item Pass/Fail Criteria

- **PASS:** test runs without exception and all specified assertions succeed.
- **FAIL:** one or more assertions fail; save test ID, expected/actual output, CI URL and related defect ID.
- **NOT RUN:** not included in the selected run; never count as passed.
- **BLOCKED / DEFERRED:** prerequisites or requirements not ready; track separately, not as a software defect.
- **Fixed / CLOSED:** record fix commit, developer/approver if known, date, successful retest and regression outcome before changing a finding to verified fixed.
- **Suite status:** a single failing assertion makes the GitHub Actions test job fail; individual passing tests remain recorded as passed. Release approval criteria are **not yet defined**.

## Source Code Coverage — Measured December 3, 2026

**Full details and exact per-file gaps:** [CODE_COVERAGE_REPORT.md](CODE_COVERAGE_REPORT.md).

| Source | Statement / line coverage | Branch coverage | Function coverage | Evidence |
|---|---:|---:|---:|---|
| Backend Python `app/` | **152/166 statements = 91.57%**; coverage.py combined metric 91.01% | **10/12 = 83.33%** | Not measured | [RUN-013](https://github.com/cam-brown0/Giving-Bridge/actions/runs/47174030579) |
| Frontend JS/JSX `src/` | **76/101 instrumented lines = 75.24%** | **42/48 = 87.50%** | **21/39 = 53.84%** | [RUN-014](https://github.com/cam-brown0/Giving-Bridge/actions/runs/47174370528) |

Backend functional results remain **25 PASS / 3 FAIL**; frontend component/API suite has **53 PASS / 0 FAIL** with a successful production Vite build. High statement coverage does not imply correct behavior. The biggest actual gaps are frontend reusable UI components (13.33% line coverage), `Wishlists.jsx` (0%), and backend `get_db`, `require_role`, duplicate-signup rollback and malformed-hash handling. SQL schema/migrations, actual browsers, CSS/assets and real frontend/backend transactions are outside these code-coverage metrics.

## Test Execution Summary

| Run | When (CST) | Environment | Tests | Passed | Failed | Notes / evidence |
|---|---|---|---:|---:|---:|---|
| RUN-001 | 2026-11-28 (time not logged) | Earlier local SQLite reproduction | 10 | 10 | 0 | Preliminary, no preserved CI log |
| RUN-002 | 2026-11-28 (time not logged) | Earlier local SQLite reproduction | 21 | 19 | 2 | Preliminary, not MySQL verification |
| RUN-003 | 2026-11-28 17:43 | GitHub Actions + disposable MySQL 8.4 | 21 | 19 | 2 | [Verified run](https://github.com/cam-brown0/Giving-Bridge/actions/runs/46202957910) |
| RUN-004 | 2026-11-28 18:03 | GitHub Actions + disposable MySQL 8.4 | 28 | 25 | 3 | [Verified run](https://github.com/cam-brown0/Giving-Bridge/actions/runs/46204528627); 1 warning |
| RUN-005 | 2026-11-28 18:05 | GitHub Actions + disposable MySQL 8.4 | 28 | 25 | 3 | [Prior verified run](https://github.com/cam-brown0/Giving-Bridge/actions/runs/46204672156); 1 warning; 8.69 s |
| RUN-008 | 2026-11-30 13:56 | GitHub Actions + disposable MySQL 8.4, after cache cleanup | 28 | 25 | 3 | [Latest verified backend run](https://github.com/cam-brown0/Giving-Bridge/actions/runs/46500625916); 1 warning; 9.47 s |
| RUN-009 | 2026-12-03 11:54 | GitHub Actions Node 22 / Vitest / jsdom; initial complete frontend suite | 53 | 52 | 1 | [Run 47167732997](https://github.com/cam-brown0/Giving-Bridge/actions/runs/47167732997); FE-R07 jsdom minlength mismatch, not confirmed product bug |
| RUN-010 | 2026-12-03 11:55 | GitHub Actions Node 22 / Vitest / jsdom, corrected component-only FE-R07 | 53 | 53 | 0 | [Prior verified frontend run](https://github.com/cam-brown0/Giving-Bridge/actions/runs/47167989984); 5 files, 3.80s |
| RUN-011 | 2026-12-03 11:56 | GitHub Actions Node 22 / Vitest / jsdom after test-doc edits | 53 | 53 | 0 | [Prior verified frontend run](https://github.com/cam-brown0/Giving-Bridge/actions/runs/47168200132); 5 files, 5.32s |
| RUN-012 | 2026-12-03 12:02 | GitHub Actions Node 22 / Vitest / jsdom with synced App, Header and Wishlists | 53 | 53 | 0 | [Latest verified frontend run](https://github.com/cam-brown0/Giving-Bridge/actions/runs/47169321287); 5 files; Vite production build also PASS |
| RUN-013 | 2026-12-03 12:28 | GitHub Actions Python 3.13 / disposable MySQL 8.4, pytest-cov | 28 | 25 | 3 | [Backend coverage](https://github.com/cam-brown0/Giving-Bridge/actions/runs/47174030579); 91.57% statements, 83.33% branches |
| RUN-014 | 2026-12-03 12:29 | GitHub Actions Node 22 / Vitest V8; locked npm dependencies | 53 | 53 | 0 | [Frontend coverage](https://github.com/cam-brown0/Giving-Bridge/actions/runs/47174370528); 75.24% lines, 87.50% branches; build PASS |

The **backend** results below represent **RUN-008**, which reproduced RUN-005's same per-case outcomes. The frontend sections below include the original login milestone and **RUN-010** on 2026-12-03; backend and frontend counts are separate CI jobs, not one integrated run.

## Test Case Specifications and Current Results

All 28 backend cases have a unique ID for reports. The first 21 legacy tests received reporting IDs **BE-001 through BE-021** here; they were not renamed in code. The newer security and database tests retain the BE numbers in their pytest function names. **BE-022 was not created or executed.** Source links below point to live test code; a copy is retained in [archive/backend-api](archive/backend-api/).

### Authentication — original suite

**Test source:** [`tests/test_auth.py`](https://github.com/cam-brown0/Giving-Bridge/blob/test/api-auth/tests/test_auth.py)

| Test ID / pytest function | Procedure / input | Expected result | Observed in RUN-008 | Status |
|---|---|---|---|---|
| **BE-001**<br>`test_register_succeeds_and_hides_password` | Submit valid registration body. | 201; response excludes password and password_hash. | 201; sensitive fields absent | **PASS** |
| **BE-002**<br>`test_duplicate_email_rejected_case_insensitively` | Register email, retry using different capitalization. | 409 Conflict for duplicate email. | 409 | **PASS** |
| **BE-003**<br>`test_cannot_register_as_admin` | Register with unsupported role `admin`. | 422 validation error. | 422 | **PASS** |
| **BE-004**<br>`test_short_password_rejected` | Register with password `short`. | 422 validation error. | 422 | **PASS** |
| **BE-005**<br>`test_login_returns_token` | Register user, then log in with correct password. | 200; nonempty access token. | 200; token returned | **PASS** |
| **BE-006**<br>`test_wrong_password_rejected` | Log in with an incorrect password. | 401 Unauthorized. | 401 | **PASS** |
| **BE-007**<br>`test_unknown_email_rejected` | Attempt login using email without an account. | 401 Unauthorized. | 401 | **PASS** |
| **BE-008**<br>`test_me_requires_token` | Request `/users/me` with no authorization header. | 401 Unauthorized. | 401 | **PASS** |
| **BE-009**<br>`test_me_with_valid_token` | Log in and request `/users/me` with bearer token. | 200; authenticated user's email returned. | 200; correct email | **PASS** |
| **BE-010**<br>`test_me_with_garbage_token` | Request `/users/me` with malformed bearer token. | 401 Unauthorized. | 401 | **PASS** |

### Authentication — extended validation and tokens

**Test source:** [`tests/test_auth_extended.py`](https://github.com/cam-brown0/Giving-Bridge/blob/test/api-auth/tests/test_auth_extended.py)

| Test ID / pytest function | Procedure / input | Expected result | Observed in RUN-008 | Status |
|---|---|---|---|---|
| **BE-011**<br>`test_invalid_email_is_rejected` | Register with `not-an-email`. | 422 validation error. | 422 | **PASS** |
| **BE-012**<br>`test_missing_required_first_name_is_rejected` | Register without `first_name`. | 422 validation error. | 422 | **PASS** |
| **BE-013**<br>`test_password_longer_than_maximum_is_rejected` | Register with 65-character password. | 422 validation error. | 422 | **PASS** |
| **BE-014**<br>`test_registration_normalizes_email_and_uses_donor_role` | Register mixed-case email without specifying role. | 201; lowercase email and `donor` role. | 201; lowercase email, donor | **PASS** |
| **BE-015**<br>`test_login_email_is_case_insensitive` | Log in with email capitalization different from registration. | 200 OK. | 200 | **PASS** |
| **BE-016**<br>`test_login_returns_bearer_token_type` | Log in and check token response fields. | 200; `token_type` is `bearer`. | 200; bearer | **PASS** |
| **BE-017**<br>`test_expired_token_is_rejected` | Use correctly signed JWT with `exp` in the past. | 401 Unauthorized. | 401 | **PASS** |
| **BE-018**<br>`test_token_signed_with_wrong_secret_is_rejected` | Use unexpired JWT signed with incorrect secret. | 401 Unauthorized. | 401 | **PASS** |
| **BE-019**<br>`test_token_for_nonexistent_user_is_rejected` | Use signed JWT referring to nonexistent user ID. | 401 Unauthorized. | 401 | **PASS** |
| **BE-020**<br>`test_whitespace_only_first_name_is_rejected` | Register with first name containing only spaces. | 422; no user should be created. | 201 Created | **FAIL** |
| **BE-021**<br>`test_whitespace_only_last_name_is_rejected` | Register with last name containing only spaces. | 422; no user should be created. | 201 Created | **FAIL** |

### Security and authorization

**Test source:** [`tests/test_security.py`](https://github.com/cam-brown0/Giving-Bridge/blob/test/api-auth/tests/test_security.py)

| Test ID / pytest function | Procedure / input | Expected result | Observed in RUN-008 | Status |
|---|---|---|---|---|
| **BE-023**<br>`test_be_023_registered_password_is_hashed_not_plaintext` | Register user; inspect saved password and verification. | 201; salted bcrypt hash, not plaintext; password verification succeeds. | 201; hash and verification checks passed | **PASS** |
| **BE-024**<br>`test_be_024_same_password_produces_different_salted_hashes` | Register two users using same password; compare DB hashes. | Both 201; hashes differ and each verifies. | Both 201; hashes differed and verified | **PASS** |
| **BE-025**<br>`test_be_025_each_token_returns_only_its_own_users_profile` | Register two users; use each token against `/users/me`. | 200 for each; correct user ID, name and email per token. | 200 each; profiles isolated | **PASS** |
| **BE-026**<br>`test_be_026_token_without_expiration_is_rejected` | Create correctly signed JWT with valid user ID but omit `exp`. | 401 under proposed mandatory-expiration policy. | 200 OK | **FAIL** |
| **BE-027**<br>`test_be_027_login_does_not_expose_password_or_hash` | Log in; inspect nested JSON for plaintext password/hash. | 200; token supplied, password/hash absent everywhere. | 200; no password/hash exposed | **PASS** |

### Database and service health

**Test source:** [`tests/test_database.py`](https://github.com/cam-brown0/Giving-Bridge/blob/test/api-auth/tests/test_database.py)

| Test ID / pytest function | Procedure / input | Expected result | Observed in RUN-008 | Status |
|---|---|---|---|---|
| **BE-034**<br>`test_be_034_health_check_confirms_database_connection` | Request `/health` while test database is accessible. | 200; JSON `{"status":"ok"}`. | 200; status ok | **PASS** |
| **BE-037**<br>`test_be_037_registration_persists_correct_user_and_role` | Register donor; inspect Users and Roles records. | 201; correct user fields and exactly one linked `donor` role. | 201; DB relationship verified | **PASS** |

## Frontend Login — Component and Token-Storage Tests

**Added:** 2026-11-30 on the separate `test/frontend-ui` branch created from `Frontend`.  
**Verified execution:** [GitHub Actions run 46497779403](https://github.com/cam-brown0/Giving-Bridge/actions/runs/46497779403), Node.js 22, **Vitest 5.1.2 + React Testing Library + jsdom**, dependencies from committed lockfile (`npm ci`).  
**Result:** **16 PASS, 0 FAIL**, in two test files; this is a **frontend-only** run and does not change the backend's recorded 25/3 outcome.

**Test source:** [`src/tests/Login.test.jsx`](https://github.com/cam-brown0/Giving-Bridge/blob/test/frontend-ui/src/tests/Login.test.jsx) and [`src/tests/auth.test.js`](https://github.com/cam-brown0/Giving-Bridge/blob/test/frontend-ui/src/tests/auth.test.js).

| ID | Procedure / area | Expected behavior | Observed in CI | Status |
|---|---|---|---|---|
| **FE-L01** | Login form displays required fields, Remember me and Sign Up | Controls present and accessible | All test assertions matched | **PASS** |
| **FE-L02** | Password show/hide toggle | Input toggles password ⇄ text ⇄ password | All test assertions matched | **PASS** |
| **FE-L03** | Email left empty | Browser prevents submission and API call | All test assertions matched | **PASS** |
| **FE-L04** | Password left empty | Browser prevents submission and API call | All test assertions matched | **PASS** |
| **FE-L05** | Invalid email syntax | Browser prevents submission and API call | All test assertions matched | **PASS** |
| **FE-L06** | Successful mocked login | POST /auth/login, save token, route to dashboard | All test assertions matched | **PASS** |
| **FE-L07** | Remember me selected on successful login | Token saved with remember=true | All test assertions matched | **PASS** |
| **FE-L08** | Incorrect credentials | Visible error, no saved token or dashboard navigation | All test assertions matched | **PASS** |
| **FE-L09** | Simulated network unavailability | Friendly backend-unreachable error and no saved token | All test assertions matched | **PASS** |
| **FE-L10** | Login request pending | Submit disabled, no repeated API request | All test assertions matched | **PASS** |
| **FE-L11** | Retry after invalid credentials | Second successful request saves token and navigates | All test assertions matched | **PASS** |
| **FE-L12** | Sign Up link | Navigates to /register | All test assertions matched | **PASS** |
| **FE-A01** | Session-only login token | Stored in sessionStorage, retrievable | All test assertions matched | **PASS** |
| **FE-A02** | Remembered login token | Stored in localStorage, retrievable | All test assertions matched | **PASS** |
| **FE-A03** | Switching between remembered/session logins | Old token removed, new token selected | All test assertions matched | **PASS** |
| **FE-A04** | Clear login token | Both token storage locations cleared | All test assertions matched | **PASS** |

**Scope limitation:** API requests are mocked in the login component tests, and navigation is checked using MemoryRouter. Token-storage utilities are exercised directly. This batch does **not** prove real-browser visual rendering, network/backend integration, live authentication security, or the missing login image behavior (FE-001). FE-001 remains a separate open source finding until browser-verified. No application-specific login defect was discovered by these 16 tests.

**Earlier CI setup attempts:** [Run 46497100723](https://github.com/cam-brown0/Giving-Bridge/actions/runs/46497100723) could not collect tests with Vitest 4.0 + Vite 8. Intermediate [run 46497249242](https://github.com/cam-brown0/Giving-Bridge/actions/runs/46497249242) and [run 46497445386](https://github.com/cam-brown0/Giving-Bridge/actions/runs/46497445386) had npm dependency-resolution errors before tests executed. These are *resolved test infrastructure incidents*, not application failures. Refer to `TEST_RUN_HISTORY.md` for the historical record.

## Frontend Registration, Dashboard and API Client — 37 Added Cases

**Added:** 2026-12-03; **affected implementation branch:** `Frontend`; **test branch:** `test/frontend-ui`.  
**Verified execution:** [RUN-010, GitHub Actions 47167989984](https://github.com/cam-brown0/Giving-Bridge/actions/runs/47167989984), commit `0815e6a7393cf2b230d33e57f40082b4d42fc44b`; **latest independent rerun** [RUN-011 / 47168200132](https://github.com/cam-brown0/Giving-Bridge/actions/runs/47168200132) on 2026-12-03 again confirmed **53/53 PASS** after documentation updates. **37 new PASS / 0 FAIL**, combined with the existing 16 PASS for **53 frontend tests, 5 files, 0 failures**.

**Files:** [Register.test.jsx](https://github.com/cam-brown0/Giving-Bridge/blob/test/frontend-ui/src/tests/Register.test.jsx) · [Dashboard.test.jsx](https://github.com/cam-brown0/Giving-Bridge/blob/test/frontend-ui/src/tests/Dashboard.test.jsx) · [api.test.js](https://github.com/cam-brown0/Giving-Bridge/blob/test/frontend-ui/src/tests/api.test.js).

| Case ID | Steps / input | Expected assertion scope | RUN-010 observed | Status |
|---|---|---|---|---|
| **FE-R01** | Registration shows four labeled required fields and login navigation | All fields required, navigation present | Assertions matched | **PASS** |
| **FE-R02** | First name missing | Native required field blocks submission | Assertions matched | **PASS** |
| **FE-R03** | Last name missing | Native required field blocks submission | Assertions matched | **PASS** |
| **FE-R04** | Email missing | Native required field blocks submission | Assertions matched | **PASS** |
| **FE-R05** | Malformed email | Native email-type constraint blocks submission | Assertions matched | **PASS** |
| **FE-R06** | Password missing | Native required field blocks submission | Assertions matched | **PASS** |
| **FE-R07** | Seven-character input / minimum declaration | Password input declares minlength=8 (browser blocking NOT tested) | Assertions matched | **PASS** |
| **FE-R08** | Exactly eight-character password | Mocked registration+login completes | Assertions matched | **PASS** |
| **FE-R09** | Normal registration | Donor role, correct API call order, token saved, dashboard route | Assertions matched | **PASS** |
| **FE-R10** | Duplicate email 409 | Show error; do not request login or store token | Assertions matched | **PASS** |
| **FE-R11** | Simulated API network failure | Show error; no token stored | Assertions matched | **PASS** |
| **FE-R12** | Registration succeeds but auto-login fails | Show login-stage error; no token or dashboard | Assertions matched | **PASS** |
| **FE-R13** | In-progress registration | Disable repeated submission until response | Assertions matched | **PASS** |
| **FE-R14** | Retry after initial registration failure | Clear error and continue successful registration | Assertions matched | **PASS** |
| **FE-R15** | Existing-user login link | Navigate to login without contacting API | Assertions matched | **PASS** |
| **FE-D01** | Open dashboard with no token | Redirect to login, no API call | Assertions matched | **PASS** |
| **FE-D02** | Dashboard with token | Request /users/me once with exact token | Assertions matched | **PASS** |
| **FE-D03** | Pending profile request | Loading state, then profile after response | Assertions matched | **PASS** |
| **FE-D04** | Successful profile response | Show current user's first name and email | Assertions matched | **PASS** |
| **FE-D05** | Expired or rejected token | Clear token and redirect to login | Assertions matched | **PASS** |
| **FE-D06** | Simulated network outage | Clear token and redirect to login | Assertions matched | **PASS** |
| **FE-D07** | Logout | Clear saved token, remove dashboard, navigate to login | Assertions matched | **PASS** |
| **FE-D08** | Prototype donation statistics | Explicitly labeled Sample data; button present (not functional test) | Assertions matched | **PASS** |
| **FE-D09** | HTML-like text in user name | Render as text without creating injected elements | Assertions matched | **PASS** |
| **FE-D10** | Subsequent user profile after remount | No stale account data from earlier mount | Assertions matched | **PASS** |
| **FE-API01** | GET request with defaults | Correct URL, GET method and no body/headers | Assertions matched | **PASS** |
| **FE-API02** | POST JSON request | Content-Type and serialized body correct | Assertions matched | **PASS** |
| **FE-API03** | Authenticated GET request | Correct Bearer Authorization header | Assertions matched | **PASS** |
| **FE-API04** | Authenticated POST request | Both JSON and bearer headers set | Assertions matched | **PASS** |
| **FE-API05** | Successful JSON response | Return parsed payload unchanged | Assertions matched | **PASS** |
| **FE-API06** | 401 with string detail | Expose expected error message and status | Assertions matched | **PASS** |
| **FE-API07** | 422 with multiple validation messages | Join readable field-specific errors | Assertions matched | **PASS** |
| **FE-API08** | Error without detail | Generic error includes HTTP status | Assertions matched | **PASS** |
| **FE-API09** | Fetch failure | Show user-friendly connection error | Assertions matched | **PASS** |
| **FE-API10** | Successful empty body | Return null without parse crash | Assertions matched | **PASS** |
| **FE-API11** | Non-JSON HTTP failure | Fallback error and status preserved | Assertions matched | **PASS** |
| **FE-API12** | Validation error without location | Show message without runtime exception | Assertions matched | **PASS** |

**Latest verification update:** [RUN-012 / 47169321287](https://github.com/cam-brown0/Giving-Bridge/actions/runs/47169321287) again passed all 53 tests **and** built the current frontend successfully after synchronizing `App.jsx`, `Header.jsx`, and `Wishlists.jsx` from `Frontend` into `test/frontend-ui`. This confirms route/import bundling, **not** real-browser wishlist functionality.

**Important qualifications:** UI tests are jsdom component tests with mocked `api()` and token helpers; API utility tests execute `api.js` but mock `fetch`. **No real browser, running backend, cross-service integration, donation checkout or live user data was tested.** FE-R07 checks only the declared `minlength=8`; real-browser enforcement is pending.

**Prior failed harness runs:** See [RUN-009](TEST_RUN_HISTORY.md) (52 pass / 1 failed FE-R07 using an unsupported jsdom native-`minlength` expectation) and interim incremental CI runs linked there. The corrected test limits its assertion to component markup; **the earlier test failure is preserved** and is not presented as evidence of a product defect. FE-001 remains open pending browser verification. No new frontend product defect was confirmed.

## New test-case specifications — December 7, 2026

**GitHub changes:** 39 newly authored frontend cases on [`test/frontend-ui`](https://github.com/cam-brown0/Giving-Bridge/tree/test/frontend-ui/src/tests), 14 backend cases on [`test/api-auth`](https://github.com/cam-brown0/Giving-Bridge/blob/test/api-auth/tests/test_coverage_paths.py), and 5 schema checks on [`test/database`](https://github.com/cam-brown0/Giving-Bridge/blob/test/database/tests/test_schema.py). **58 new test cases total; 139 cases across the three working suites (92 frontend / 42 backend / 5 database).**

**Execution status:** These new cases are **NOT VERIFIED** as passing or failing. At this point new frontend/backend GitHub Actions runs remained queued; a database workflow attempt ended in `startup_failure` without executing test code. These statuses are CI infrastructure observations, **not test results**. Source-verified route issues FE-005 and FE-006 are now covered by FE-RT01/RT02 and are expected to be exposed when the suite runs, but a failing test has not yet been observed. The latest previously verified results remain 53/53 frontend PASS and 25/28 backend PASS from December 3. The Workbench schema has malformed constraints visible in source; no new MySQL execution evidence is claimed yet.

| Test ID | Test branch / source file | Procedure or condition | Status |
|---|---|---|---|
| **FE-C01** | `Frontend / CartCheckout.test.jsx` | starts with an empty cart | NOT VERIFIED |
| **FE-C02** | `Frontend / CartCheckout.test.jsx` | adds a complete item with initial quantity one | NOT VERIFIED |
| **FE-C03** | `Frontend / CartCheckout.test.jsx` | increases quantity instead of duplicating an existing name | NOT VERIFIED |
| **FE-C04** | `Frontend / CartCheckout.test.jsx` | stores different items as separate entries | NOT VERIFIED |
| **FE-C05** | `Frontend / CartCheckout.test.jsx` | removes only the selected item and retains the other | NOT VERIFIED |
| **FE-C06** | `Frontend / CartCheckout.test.jsx` | removing a nonexistent item leaves the empty cart unchanged | NOT VERIFIED |
| **FE-CK01** | `Frontend / CartCheckout.test.jsx` | shows empty-cart copy and hides payment fields | NOT VERIFIED |
| **FE-CK02** | `Frontend / CartCheckout.test.jsx` | totals two separate need prices correctly | NOT VERIFIED |
| **FE-CK03** | `Frontend / CartCheckout.test.jsx` | multiplies quantity into totals without duplicating display rows | NOT VERIFIED |
| **FE-CK04** | `Frontend / CartCheckout.test.jsx` | shows card-input placeholders and navigates to success when clicked | NOT VERIFIED |
| **FE-TY01** | `Frontend / CartCheckout.test.jsx` | lists saved items with recipient, impact and quantity | NOT VERIFIED |
| **FE-TY02** | `Frontend / CartCheckout.test.jsx` | returns home from the thank-you page | NOT VERIFIED |
| **FE-TY03** | `Frontend / CartCheckout.test.jsx` | displays existing confirmation UI with an empty cart | NOT VERIFIED |
| **FE-W01** | `Frontend / WishlistNeed.test.jsx` | renders all four distinct need categories | NOT VERIFIED |
| **FE-W02** | `Frontend / WishlistNeed.test.jsx` | renders all 22 published needs with one add button per card | NOT VERIFIED |
| **FE-W03** | `Frontend / WishlistNeed.test.jsx` | displays representative needs from different category groups | NOT VERIFIED |
| **FE-W04** | `Frontend / WishlistNeed.test.jsx` | gives need photos descriptive alternative text | NOT VERIFIED |
| **FE-W05** | `Frontend / WishlistNeed.test.jsx` | exposes a search field but does not claim unimplemented filtering | NOT VERIFIED |
| **FE-W06** | `Frontend / WishlistNeed.test.jsx` | adding the first need persists its correct details in the cart | NOT VERIFIED |
| **FE-W07** | `Frontend / WishlistNeed.test.jsx` | repeated selection increments the existing need quantity | NOT VERIFIED |
| **FE-W08** | `Frontend / WishlistNeed.test.jsx` | distinct needs remain distinct cart entries | NOT VERIFIED |
| **FE-N01** | `Frontend / WishlistNeed.test.jsx` | displays a card's exact organization, impact, price and image alt | NOT VERIFIED |
| **FE-N02** | `Frontend / WishlistNeed.test.jsx` | calculates a percentage bar from funded and goal | NOT VERIFIED |
| **FE-N03** | `Frontend / WishlistNeed.test.jsx` | adds the displayed card to cart via its real context action | NOT VERIFIED |
| **FE-N04** | `Frontend / WishlistNeed.test.jsx` | carousel renders supplied cards and handles an empty item list | NOT VERIFIED |
| **FE-H01** | `Frontend / HeaderHomeSettings.test.jsx` | includes expected main navigation destinations | NOT VERIFIED |
| **FE-H02** | `Frontend / HeaderHomeSettings.test.jsx` | opens and closes the empty cart panel | NOT VERIFIED |
| **FE-H03** | `Frontend / HeaderHomeSettings.test.jsx` | displays a new cart line, price and calculated total | NOT VERIFIED |
| **FE-H04** | `Frontend / HeaderHomeSettings.test.jsx` | aggregates repeated additions in the cart panel | NOT VERIFIED |
| **FE-H05** | `Frontend / HeaderHomeSettings.test.jsx` | removes the item from the visible panel and resets the total | NOT VERIFIED |
| **FE-HOME01** | `Frontend / HeaderHomeSettings.test.jsx` | renders current landing-page sections without throwing | NOT VERIFIED |
| **FE-HOME02** | `Frontend / HeaderHomeSettings.test.jsx` | renders the current homepage with nonempty visible text | NOT VERIFIED |
| **FE-S01** | `Frontend / HeaderHomeSettings.test.jsx` | renders current profile, password and preferences sections | NOT VERIFIED |
| **FE-S02** | `Frontend / HeaderHomeSettings.test.jsx` | includes the current inputs and save/action buttons | NOT VERIFIED |
| **FE-S03** | `Frontend / HeaderHomeSettings.test.jsx` | toggles the existing appearance switch's visual class | NOT VERIFIED |
| **FE-S04** | `Frontend / HeaderHomeSettings.test.jsx` | renders nine selectable notification/interest checkboxes | NOT VERIFIED |
| **FE-RT01** | `Frontend / RouteContracts.test.js` | uses resolvable case-exact local imports | NOT VERIFIED |
| **FE-RT02** | `Frontend / RouteContracts.test.js` | does not link to nonexistent main application routes | NOT VERIFIED |
| **FE-RT03** | `Frontend / RouteContracts.test.js` | registers current checkout, thank-you and settings routes | NOT VERIFIED |
| **BE-038** | `Backend / test_coverage_paths.py` | require role accepts authorized donor | NOT VERIFIED |
| **BE-039** | `Backend / test_coverage_paths.py` | require role denies unapproved role | NOT VERIFIED |
| **BE-040** | `Backend / test_coverage_paths.py` | require role accepts either approved role | NOT VERIFIED |
| **BE-041** | `Backend / test_coverage_paths.py` | original get db yields and closes session | NOT VERIFIED |
| **BE-042** | `Backend / test_coverage_paths.py` | original get db closes session when consumer errors | NOT VERIFIED |
| **BE-043** | `Backend / test_coverage_paths.py` | duplicate registration race rolls back and returns 409 | NOT VERIFIED |
| **BE-044** | `Backend / test_coverage_paths.py` | malformed stored bcrypt hash is safely rejected | NOT VERIFIED |
| **BE-045** | `Backend / test_coverage_paths.py` | valid bcrypt format must not accept wrong password | NOT VERIFIED |
| **BE-046** | `Backend / test_coverage_paths.py` | jwt missing subject rejected even when correctly signed | NOT VERIFIED |
| **BE-047** | `Backend / test_coverage_paths.py` | jwt nonnumeric subject rejected even with valid signature | NOT VERIFIED |
| **BE-048** | `Backend / test_coverage_paths.py` | unknown subject is not an authenticated user | NOT VERIFIED |
| **BE-049** | `Backend / test_coverage_paths.py` | foreign key prevents orphan role in disposable mysql | NOT VERIFIED |
| **BE-050** | `Backend / test_coverage_paths.py` | frontend origin cors preflight accepts configured origin | NOT VERIFIED |
| **BE-051** | `Backend / test_coverage_paths.py` | cors preflight does not authorize unapproved origin | NOT VERIFIED |
| **DB-T01** | `Database / test_schema.py` | schema declares expected project tables | NOT VERIFIED |
| **DB-T02** | `Database / test_schema.py` | no blank fk constraint or empty column list | NOT VERIFIED |
| **DB-T03** | `Database / test_schema.py` | foreign key constraint identifiers are unique | NOT VERIFIED |
| **DB-T04** | `Database / test_schema.py` | ddl builds from scratch on disposable mysql | NOT VERIFIED |
| **DB-T05** | `Database / test_schema.py` | transaction amount and item price are declared numeric | NOT VERIFIED |

**Scope:** React tests use real cart/checkout/wishlist/header/settings code in jsdom but no real payment or network service. Backend tests cover new security and database-session paths in disposable MySQL or controlled mocks. Database tests verify source contracts and attempt actual SQL import in disposable MySQL when CI can run.

**Outstanding release behavior:** Real payment settlement/refunds, responsive/keyboard accessibility audits, actual browser routes, API integration, saved settings and live wishlist search remain not implemented or unverified. Navigating to `/thank-you` is **not evidence of a completed payment**. The existing open [PR #1](https://github.com/cam-brown0/Giving-Bridge/pull/1) is marked unmergeable with conflicts; do not merge it merely to run QA.

## Incident and Defect Reports

### BUG-AUTH-001 — Registration accepts whitespace-only first name

- **First found:** 2026-11-28; expanded `test_auth_extended.py` negative-input case and code review. **Confirmed:** MySQL GitHub Actions RUN-003, RUN-004, RUN-005 and RUN-008.
- **Reproduction:** POST `/auth/register` with otherwise valid details and `"first_name": "   "`.
- **Expected:** HTTP 422 validation error, with no account created.
- **Actual:** HTTP **201**, assertion `201 == 422` failed.
- **Relevant code:** `UserCreate.first_name` validates raw length; registration strips whitespace only afterward.
- **Severity / status:** Proposed minor (S3); **OPEN — confirmed, no verified fix**.
- **Evidence:** [RUN-005](https://github.com/cam-brown0/Giving-Bridge/actions/runs/46204672156); `BE-020`.
- **Next action:** Validate the trimmed value before persistence, then rerun BE-020 and the full suite. Backend owner/fix date: **not assigned/recorded**.

### BUG-AUTH-002 — Registration accepts whitespace-only last name

- **First found:** 2026-11-28; expanded `test_auth_extended.py` negative-input case and code review. **Confirmed:** MySQL GitHub Actions RUN-003, RUN-004, RUN-005 and RUN-008.
- **Reproduction:** POST `/auth/register` with otherwise valid details and `"last_name": "   "`.
- **Expected:** HTTP 422; no account created.
- **Actual:** HTTP **201**, assertion `201 == 422` failed.
- **Relevant code:** same trim-after-validation pattern in `last_name`.
- **Severity / status:** Proposed minor (S3); **OPEN — confirmed, no verified fix**.
- **Evidence:** [RUN-005](https://github.com/cam-brown0/Giving-Bridge/actions/runs/46204672156); `BE-021`.
- **Next action:** Apply central trimmed-name validation and retest both name cases. Backend owner/fix date: **not assigned/recorded**.

### SEC-AUTH-002 — JWT without an expiration claim is accepted

- **First identified:** 2026-11-28 by inspection of JWT decoding logic and addition of BE-026. **Confirmed test failure:** MySQL GitHub Actions RUN-004, RUN-005 and RUN-008.
- **Reproduction:** Register a test user, construct a correctly signed JWT with a valid `sub` but **no `exp`**, then GET `/users/me` with that token.
- **Expected by proposed security policy:** HTTP **401** for a token lacking an expiration claim.
- **Actual:** HTTP **200**, assertion `200 == 401` failed.
- **Severity / status:** **OPEN — verified failed security-hardening test; security requirement approval pending.** This alone does not prove unauthorized signing or a real-world compromise.
- **Evidence:** [RUN-005](https://github.com/cam-brown0/Giving-Bridge/actions/runs/46204672156); `BE-026`.
- **Next action:** Confirm that all accepted access tokens must contain `exp`; if adopted, enforce required JWT claims and rerun BE-026. Backend owner/fix date: **not assigned/recorded**.

### Other findings tracked but not counted as failing tests

`SEC-AUTH-001` (`org_admin` registration) is an **unexecuted investigation**, not BE-022. Frontend missing-asset or incomplete-feature findings and database schema review findings are recorded in [ISSUE_HISTORY.md](ISSUE_HISTORY.md); they are not counted in the backend pytest failure total.

## Test Deliverables

| Deliverable | Status | Location / purpose |
|---|---|---|
| Test Plan | Draft prepared separately | Scope, methodology, responsibilities, approvals; not the execution record |
| **Master Test Reports (this file)** | **ACTIVE** | `Tests/TEST_REPORTS.md`; all test cases and latest outcome |
| Automated API test suite | Implemented, 28 tests | `test/api-auth/tests/` |
| CI workflow / machine-readable report | Implemented | `test/api-auth/.github/workflows/api-tests.yml`; JUnit XML in workflow artifacts |
| Historical test runs | Active | [TEST_RUN_HISTORY.md](TEST_RUN_HISTORY.md), append-only results |
| Historical bugs and status changes | Active | [ISSUE_HISTORY.md](ISSUE_HISTORY.md), append-only defect lifecycle |
| Branch-local known issues | Active | `Backend/tests/KNOWN_ISSUES.md`, `test/api-auth/tests/KNOWN_ISSUES.md`, etc. |
| Archived copies of test code | Active | [archive/backend-api](archive/backend-api/) |
| Frontend login/token tests | Implemented and verified: 16 PASS | `test/frontend-ui/src/tests/` and GitHub Actions run 47167989984 |
| Frontend registration/dashboard/API tests | Implemented and verified: 37 PASS | `test/frontend-ui/src/tests/` and GitHub Actions run 47167989984 |
| Browser / frontend-backend integration tests | NOT RUN | Browser validation, live API, accessibility and donation flows still pending |

## Testing Tasks and Maintenance Procedure

| Activity | How this document is maintained |
|---|---|
| Define a test | Assign next stable ID; describe feature, preconditions/inputs, action and expected output; link source test |
| Execute the test | Record date/time zone, branch/commit, environment, run link, individual statuses and suite counts |
| Record failures | Add an incident entry here and the branch-local `KNOWN_ISSUES.md`; append discovery evidence in `ISSUE_HISTORY.md` |
| Report a fix | Preserve original failure; add fix commit, retest run/date and resulting status; do not delete earlier records |
| Preserve runs | Append to `TEST_RUN_HISTORY.md` with authoritative GitHub Actions evidence and JUnit artifact where available |
| Keep source snapshots | Copy changed tests/workflow into `Tests/archive/` and update `SNAPSHOT_MANIFEST.md` |
| Add frontend / later features | Add separate test section and case IDs only once code and expected behavior exist; label unexecuted cases NOT RUN |
| Publish revision | Update version/date and append an entry under Version History below |

### Future test case entry template

| Field | Value to record |
|---|---|
| Test ID | `BE-038` (example; reserve an unused number) |
| Feature / test function | Endpoint/component and linked source code |
| Requirement / acceptance criteria | Requirement ID or proposed behavior if not yet approved |
| Preconditions | Test data, role, token, database condition |
| Steps and input | Exact request or sequence |
| Expected result | Status code, payload and persisted state |
| Actual result | Observed response, not an inference |
| Status | PASS / FAIL / NOT RUN / BLOCKED |
| Evidence | CI URL, commit SHA, execution date and logs |
| Defect ID / disposition | Existing or new issue ID, owner, severity, fix/retest record |

## Version History

| Version | Date | Update |
|---|---|---|
| 1.0 | 2026-11-30 | Established BetterWill living test report; cataloged all 28 backend tests, verified RUN-003 through RUN-005, and documented three failed test cases and their evidence |
| 1.1 | 2026-11-30 | Added 16 verified frontend login/token-storage test cases; kept frontend and backend CI outcomes separate and preserved setup incident history |
| 1.2 | 2026-11-30 | Verified post-cleanup backend RUN-008 with same 25 PASS / 3 FAIL; documented relocation of tests from the Backend development branch |
| 1.3 | 2026-12-03 | Added 37 verified registration/dashboard/API tests, updated frontend to 53/53 PASS, preserved FE-R07 jsdom test-harness failure in RUN-009, and identified remaining browser/integration gaps |
| 1.4 | 2026-12-03 | Verified RUN-012 after synchronizing the current frontend App/Header/Wishlists and adding a production Vite build CI smoke check; 53/53 frontend tests and build pass |
| 1.5 | 2026-12-03 | Added verified RUN-013 and RUN-014 Python and frontend V8 statement/line/branch/function coverage metrics and linked comprehensive coverage gap analysis |

**Maintenance rule:** This Markdown document is the editable **source of truth** on the `Tests` branch. Older outcomes remain preserved in `TEST_RUN_HISTORY.md` and `ISSUE_HISTORY.md`; do not replace historical failures with only the newest status.
