# Testing Document and Specification: Test Reports

**Application:** BetterWill  
**Document:** Test Reports and Test Case Specifications  
**Version:** 1.7 — living document  
**Last reviewed:** 2026-12-07 (America/Chicago)  
**Maintained on:** GitHub `Tests` branch  
**Current test branches:** [`test/frontend-ui`](https://github.com/cam-brown0/Giving-Bridge/tree/test/frontend-ui) (92 authored frontend), [`test/api-auth`](https://github.com/cam-brown0/Giving-Bridge/tree/test/api-auth) (42 authored backend) and [`test/database`](https://github.com/cam-brown0/Giving-Bridge/tree/test/database) (5 authored schema tests)  
**Status:** **139 authored tests (92 frontend / 42 backend / 5 database).** Of these, **81 have verified execution results** from December 3: frontend **53 PASS / 0 FAIL**, backend **25 PASS / 3 FAIL** out of 28. The 58 tests added December 7 have **NOT RUN in a completed CI job**; new coverage is pending.

> **Live issue dashboard:** [ACTIVE_ISSUES.md](ACTIVE_ISSUES.md) lists only currently open findings by branch; this test report preserves historical test results.

> **Purpose:** This is the ongoing master report of test cases, actual outcomes, outstanding defects and retests. Update it after every meaningful test run. Keep the separate [Test Run History](TEST_RUN_HISTORY.md) and [Issue History](ISSUE_HISTORY.md) append-only so older failures remain visible after fixes.

## Introduction

BetterWill is a charity wishlist and donation application. This document records the software testing performed against the implemented features and the corresponding test evidence. It is intended for the project's tester and developers, with test results organized by feature and traceable to executable code, GitHub Actions runs and defect records.

The attached example uses the structure of a **Test Plan**. This document retains its formal headings where useful, but adapts them to a **Test Report**: individual test specifications, execution results, incident reports, and a procedure for future revisions are included.

**Scope:** Testing work only; unfinished features are **NOT TESTED**, never automatically FAIL. **Last completed executions (December 3):** [frontend 47174897206](https://github.com/cam-brown0/Giving-Bridge/actions/runs/47174897206) **53/53 PASS** and [backend 47174847194](https://github.com/cam-brown0/Giving-Bridge/actions/runs/47174847194) **25 PASS / 3 FAIL** out of 28. These separate jobs do not constitute an end-to-end run. **On December 7, 58 additional case definitions were committed; their queued and startup-failed GitHub Actions attempts have not produced test results.**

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

The **executed December 3 baseline** exercises backend registration, authentication, JWT and database-health checks, plus frontend login/registration forms, dashboard/logout, token storage and API-helper request/error behavior with mocked network boundaries. These outcomes are historical evidence for those specific commits, **not a pass for the newer December 7 implementation**. New, *authored but not yet executed*, frontend cases cover cart/checkout display, need cards, wishlist rendering, navigation, settings and routes; new backend cases target role enforcement, database-session lifecycle, registration races, JWT and CORS; five schema tests now live in `test/database`. Real browser, live API integration and payment settlement have not been verified.

**Latest independently verified backend execution:** [GitHub Actions run 47174847194](https://github.com/cam-brown0/Giving-Bridge/actions/runs/47174847194), **December 3, 2026 at approximately 12:32 CST**, commit `1b32f58e2a6fed8b32234b28c23a683115684528`: **28 tests collected; 25 PASS, 3 FAIL, 1 warning (7.52s)**. Failures: whitespace-only first name (`BE-020`, HTTP 201 vs expected 422), whitespace-only last name (`BE-021`, 201 vs 422), and JWT without `exp` (`BE-026`, 200 vs proposed 401). This result predates the 14 newly added backend test cases. Earlier [RUN-013](https://github.com/cam-brown0/Giving-Bridge/actions/runs/47174030579) provides measured backend coverage.

**Branch structure:** The `Backend` development branch now contains only `tests/KNOWN_ISSUES.md` as QA-related content; all runnable backend tests, fixtures, and pytest configuration remain on `test/api-auth`. Original files were preserved in the `Tests/archive/` before cleanup. See [BRANCH_TESTING_STRUCTURE.md](BRANCH_TESTING_STRUCTURE.md).

## Items Not Tested / Deferred

- **BE-022 — role `org_admin` self-registration:** intentionally excluded from the next testing batch by decision; the separate `SEC-AUTH-001` concern remains under investigation until role-approval requirements are defined.
- **New frontend feature coverage:** 39 December 7 tests have been **authored but not executed**. Real-browser validation/visual rendering, live backend integration, accessibility, responsive layout, genuine checkout/payment, wishlist search and end-to-end workflows remain NOT TESTED. The previous 53 login/registration/dashboard/API component tests passed on December 3, before the latest source changes.
- **Cart and checkout:** rendering, cart quantities and displayed totals now have unexecuted component test definitions. **Clicking Complete Purchase only navigates to `/thank-you`; no validated payment or transaction settlement is implemented in the inspected frontend code.** Wishlist search, saved settings, real donation funding and checkout integration await implementation and agreed acceptance criteria.
- **Further backend checks:** 14 new unexecuted cases address role enforcement, session lifecycle, duplicate registration rollback, malformed bcrypt/JWT inputs, foreign keys and CORS. Database-outage health checks, migrations, rate limiting and performance/load testing remain outstanding; none was part of the verified 28-test execution.
- **Database schema branch checks:** five source/DDL checks have been written in `test/database` and a disposable MySQL workflow added. The new workflow **failed at startup before test execution**; known static SQL issues remain source findings, not observed test results from that workflow.

## Approach

**Type:** Automated functional, negative-input, boundary, API security and database verification tests, with future regression and frontend testing planned.

**Execution:** The [backend workflow](https://github.com/cam-brown0/Giving-Bridge/blob/test/api-auth/.github/workflows/api-tests.yml) uses Python 3.13, pytest with `--cov=app --cov-branch`, and disposable MySQL 8.4, retaining JUnit and coverage reports even when assertions fail. Its newer configuration also includes an independent schema-test job checking out `test/database`. The [frontend workflow](https://github.com/cam-brown0/Giving-Bridge/blob/test/frontend-ui/.github/workflows/frontend-tests.yml) uses Node 22, `npm ci`, Vitest/V8 coverage and a Vite production build. A [standalone database workflow](https://github.com/cam-brown0/Giving-Bridge/blob/test/database/.github/workflows/database-schema-tests.yml) was added December 7. **The most recent attempts have not initialized runners**, so the new suites have no confirmed outcomes. All CI artifacts are temporary; this page preserves the dated results.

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

**Historical measurement only.** The percentages below were collected **December 3**, before the large December 7 frontend code additions and additional test files. Do **not** present them as current coverage of the 139-case repository. New coverage is **unmeasured** until a successful test job produces fresh artifacts. See [CODE_COVERAGE_REPORT.md](CODE_COVERAGE_REPORT.md).

**Original measured per-file breakdown:** [CODE_COVERAGE_REPORT.md](CODE_COVERAGE_REPORT.md).

| Source | Statement / line coverage | Branch coverage | Function coverage | Evidence |
|---|---:|---:|---:|---|
| Backend Python `app/` | **152/166 statements = 91.57%**; coverage.py combined metric 91.01% | **10/12 = 83.33%** | Not measured | [RUN-013](https://github.com/cam-brown0/Giving-Bridge/actions/runs/47174030579) |
| Frontend JS/JSX `src/` | **76/101 instrumented lines = 75.24%** | **42/48 = 87.50%** | **21/39 = 53.84%** | [RUN-014](https://github.com/cam-brown0/Giving-Bridge/actions/runs/47174370528) |

Backend functional results remain **25 PASS / 3 FAIL**; frontend component/API suite has **53 PASS / 0 FAIL** with a successful production Vite build. High statement coverage does not imply correct behavior. The biggest actual gaps are frontend reusable UI components (13.33% line coverage), `Wishlists.jsx` (0%), and backend `get_db`, `require_role`, duplicate-signup rollback and malformed-hash handling. SQL schema/migrations, actual browsers, CSS/assets and real frontend/backend transactions are outside these code-coverage metrics.

## Current Verification Dashboard — December 7, 2026

**Source of truth:** [latest GitHub Actions runs](https://github.com/cam-brown0/Giving-Bridge/actions), actual job logs, and current test files. **Authored cases are not the same as successfully executed tests.**

| Suite | Currently authored | Last completed verified execution | Newly added but unexecuted | Most recent CI attempt |
|---|---:|---|---:|---|
| [Frontend](https://github.com/cam-brown0/Giving-Bridge/tree/test/frontend-ui/src/tests) | **92** | **53 PASS / 0 FAIL** on [Dec 3 run 47174897206](https://github.com/cam-brown0/Giving-Bridge/actions/runs/47174897206) (also production build PASS) | **39** | [47900957684](https://github.com/cam-brown0/Giving-Bridge/actions/runs/47900957684) — **startup_failure**, 0 jobs |
| [Backend](https://github.com/cam-brown0/Giving-Bridge/tree/test/api-auth/tests) | **42** | **25 PASS / 3 FAIL**, 28 collected, on [Dec 3 run 47174847194](https://github.com/cam-brown0/Giving-Bridge/actions/runs/47174847194) | **14** | [47900943574](https://github.com/cam-brown0/Giving-Bridge/actions/runs/47900943574) — **startup_failure**, 0 jobs |
| [Database schema](https://github.com/cam-brown0/Giving-Bridge/tree/test/database/tests) | **5** | **No executed CI result recorded** | **5** | [47900654408](https://github.com/cam-brown0/Giving-Bridge/actions/runs/47900654408) — **startup_failure**, 0 jobs |
| **All suites** | **139** | **81 executed in last verified baseline: 78 PASS / 3 FAIL** | **58** | **No new runnable job finished December 7** |

**Existing failed backend assertions (reproduced December 3):** `BE-020` whitespace-only first name (201 vs 422), `BE-021` whitespace-only last name (201 vs 422), and `BE-026` non-expiring signed JWT (200 vs proposed 401). The third is still subject to approval of the expiration policy. These are **not newly discovered on December 7**.

**Open source-review findings:** [ACTIVE_ISSUES.md](ACTIVE_ISSUES.md) currently tracks **12 open findings** across implementation branches (three confirmed failed backend assertions plus nine other investigations/source findings). New frontend concerns include **FE-005** (`ThankYou` import casing), **FE-006** (header links to unregistered routes), and **FE-010** (cart toggle lacks an accessible name). The December 7 tests for route correctness have **not executed yet**. Checkout currently navigates to a confirmation page without a verified payment flow; wishlist search and settings persistence are incomplete, not passed release features.

**Current coverage:** Unmeasured for December 7 code; only the **historical December 3** coverage figures below are verified. No runtime or test-result metrics should be inferred from queued workflows or `startup_failure`.

## Test Execution Summary

| Run | When (CST) | Environment | Tests | Passed | Failed | Notes / evidence |
|---|---|---|---:|---:|---:|---|
| RUN-001 | 2026-11-28 (time not logged) | Earlier local SQLite reproduction | 10 | 10 | 0 | Preliminary, no preserved CI log |
| RUN-002 | 2026-11-28 (time not logged) | Earlier local SQLite reproduction | 21 | 19 | 2 | Preliminary, not MySQL verification |
| RUN-003 | 2026-11-28 17:43 | GitHub Actions + disposable MySQL 8.4 | 21 | 19 | 2 | [Verified run](https://github.com/cam-brown0/Giving-Bridge/actions/runs/46202957910) |
| RUN-004 | 2026-11-28 18:03 | GitHub Actions + disposable MySQL 8.4 | 28 | 25 | 3 | [Verified run](https://github.com/cam-brown0/Giving-Bridge/actions/runs/46204528627); 1 warning |
| RUN-005 | 2026-11-28 18:05 | GitHub Actions + disposable MySQL 8.4 | 28 | 25 | 3 | [Prior verified run](https://github.com/cam-brown0/Giving-Bridge/actions/runs/46204672156); 1 warning; 8.69 s |
| RUN-008 | 2026-11-30 13:56 | GitHub Actions + disposable MySQL 8.4, after cache cleanup | 28 | 25 | 3 | [Historical verified backend run](https://github.com/cam-brown0/Giving-Bridge/actions/runs/46500625916); 1 warning; 9.47 s |
| RUN-009 | 2026-12-03 11:54 | GitHub Actions Node 22 / Vitest / jsdom; initial complete frontend suite | 53 | 52 | 1 | [Run 47167732997](https://github.com/cam-brown0/Giving-Bridge/actions/runs/47167732997); FE-R07 jsdom minlength mismatch, not confirmed product bug |
| RUN-010 | 2026-12-03 11:55 | GitHub Actions Node 22 / Vitest / jsdom, corrected component-only FE-R07 | 53 | 53 | 0 | [Prior verified frontend run](https://github.com/cam-brown0/Giving-Bridge/actions/runs/47167989984); 5 files, 3.80s |
| RUN-011 | 2026-12-03 11:56 | GitHub Actions Node 22 / Vitest / jsdom after test-doc edits | 53 | 53 | 0 | [Prior verified frontend run](https://github.com/cam-brown0/Giving-Bridge/actions/runs/47168200132); 5 files, 5.32s |
| RUN-012 | 2026-12-03 12:02 | GitHub Actions Node 22 / Vitest / jsdom with synced App, Header and Wishlists | 53 | 53 | 0 | [Historical verified frontend run](https://github.com/cam-brown0/Giving-Bridge/actions/runs/47169321287); 5 files; Vite production build also PASS |
| RUN-013 | 2026-12-03 12:28 | GitHub Actions Python 3.13 / disposable MySQL 8.4, pytest-cov | 28 | 25 | 3 | [Backend coverage](https://github.com/cam-brown0/Giving-Bridge/actions/runs/47174030579); 91.57% statements, 83.33% branches |
| RUN-014 | 2026-12-03 12:29 | GitHub Actions Node 22 / Vitest V8; locked npm dependencies | 53 | 53 | 0 | [Frontend coverage](https://github.com/cam-brown0/Giving-Bridge/actions/runs/47174370528); 75.24% lines, 87.50% branches; build PASS |

The original 28 backend case rows below retain their **verified RUN-008 / December 3 baseline outcomes**; the later December 3 backend run [47174847194](https://github.com/cam-brown0/Giving-Bridge/actions/runs/47174847194) reproduced the same three failures. The previously documented 53 frontend case outcomes remain **verified on December 3 only** (latest [47174897206](https://github.com/cam-brown0/Giving-Bridge/actions/runs/47174897206)). The **58 newly defined cases are NOT RUN**, not PASS or FAIL. Backend, frontend and schema CI are separate executions.

### December 7 GitHub Actions attempts (not test runs)

| Run | Branch | GitHub status at review | Test-job outcome |
|---|---|---|---|
| [47900419133](https://github.com/cam-brown0/Giving-Bridge/actions/runs/47900419133) | `test/frontend-ui` | Queued | **0 jobs; NOT RUN** |
| [47900450810](https://github.com/cam-brown0/Giving-Bridge/actions/runs/47900450810) | `test/frontend-ui` | Queued | **0 jobs; NOT RUN** |
| [47900487601](https://github.com/cam-brown0/Giving-Bridge/actions/runs/47900487601) | `test/api-auth` | Queued | **0 jobs; NOT RUN** |
| [47900654408](https://github.com/cam-brown0/Giving-Bridge/actions/runs/47900654408) | `test/database` | `startup_failure` | **0 jobs; NOT RUN** |
| [47900756032](https://github.com/cam-brown0/Giving-Bridge/actions/runs/47900756032) | `test/frontend-ui` | `startup_failure` | **0 jobs; NOT RUN** |
| [47900943574](https://github.com/cam-brown0/Giving-Bridge/actions/runs/47900943574) | `test/api-auth` | `startup_failure` | **0 jobs; NOT RUN** |
| [47900957684](https://github.com/cam-brown0/Giving-Bridge/actions/runs/47900957684) | `test/frontend-ui` | `startup_failure` | **0 jobs; NOT RUN** |

These GitHub statuses describe workflow initialization, **not application test assertions**. Do not assign numbered RUN IDs, PASS totals, FAIL totals, or new coverage to these attempts until a job log proves execution. Historical completed runs remain listed above; [TEST_RUN_HISTORY.md](TEST_RUN_HISTORY.md) remains append-only.


## Test Case Specifications and Current Results

The initial **28 executed backend cases** have unique reporting IDs. The first 21 legacy tests received **BE-001 through BE-021** here without renaming source functions. The original seven security/database tests use BE IDs in source; **BE-022 was intentionally excluded**. A further **14 tests (BE-038 through BE-051)** were added December 7 and appear under the new-case section with **NOT RUN** status. The old per-case PASS/FAIL rows refer to their documented completed runs and must not be mistaken for the new suite.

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

**Historical verification update:** [RUN-012 / 47169321287](https://github.com/cam-brown0/Giving-Bridge/actions/runs/47169321287) passed 53 tests and built the **December 3 version** of the frontend after the then-current source sync. A still later completed [December 3 run 47174897206](https://github.com/cam-brown0/Giving-Bridge/actions/runs/47174897206) also passed 53 and built successfully. **Neither checks the expanded December 7 code or its new route/import issues.**

**Important qualifications:** UI tests are jsdom component tests with mocked `api()` and token helpers; API utility tests execute `api.js` but mock `fetch`. **No real browser, running backend, cross-service integration, donation checkout or live user data was tested.** FE-R07 checks only the declared `minlength=8`; real-browser enforcement is pending.

**Prior failed harness runs:** See [RUN-009](TEST_RUN_HISTORY.md) (52 pass / 1 failed FE-R07 using an unsupported jsdom native-`minlength` expectation) and interim incremental CI runs linked there. The corrected test limits its assertion to component markup; **the earlier test failure is preserved** and is not presented as evidence of a product defect. **As of that December 3 test milestone**, no new frontend product defect had been confirmed. The December 7 audit subsequently identified source-level FE-005, FE-006 and FE-010, which have not yet been verified by completed tests. FE-001 still awaits browser asset verification.

## New test-case specifications — December 7, 2026

**GitHub changes:** 39 newly authored frontend cases on [`test/frontend-ui`](https://github.com/cam-brown0/Giving-Bridge/tree/test/frontend-ui/src/tests), 14 backend cases on [`test/api-auth`](https://github.com/cam-brown0/Giving-Bridge/blob/test/api-auth/tests/test_coverage_paths.py), and 5 schema checks on [`test/database`](https://github.com/cam-brown0/Giving-Bridge/blob/test/database/tests/test_schema.py). **58 new test cases total; 139 cases across the three working suites (92 frontend / 42 backend / 5 database).**

**Execution status (rechecked December 7):** All 58 new cases remain **NOT RUN** in a completed CI job. GitHub reports **`startup_failure` with zero jobs** for [frontend 47900957684](https://github.com/cam-brown0/Giving-Bridge/actions/runs/47900957684), [backend 47900943574](https://github.com/cam-brown0/Giving-Bridge/actions/runs/47900943574) and [database 47900654408](https://github.com/cam-brown0/Giving-Bridge/actions/runs/47900654408); earlier [frontend 47900450810](https://github.com/cam-brown0/Giving-Bridge/actions/runs/47900450810) and [backend 47900487601](https://github.com/cam-brown0/Giving-Bridge/actions/runs/47900487601) attempts remain queued with zero jobs. **A workflow startup failure is not a failed application test.** Source-confirmed FE-005/FE-006 import/navigation mismatches are covered by FE-RT01/FE-RT02 but **no executed assertion has yet confirmed their outcome**. The SQL schema has known source findings, not new observed MySQL failures.

| Test ID | Test branch / source file | Procedure or condition | Status |
|---|---|---|---|
| **FE-C01** | `test/frontend-ui / CartCheckout.test.jsx` | starts with an empty cart | **NOT RUN — CI not started** |
| **FE-C02** | `test/frontend-ui / CartCheckout.test.jsx` | adds a complete item with initial quantity one | **NOT RUN — CI not started** |
| **FE-C03** | `test/frontend-ui / CartCheckout.test.jsx` | increases quantity instead of duplicating an existing name | **NOT RUN — CI not started** |
| **FE-C04** | `test/frontend-ui / CartCheckout.test.jsx` | stores different items as separate entries | **NOT RUN — CI not started** |
| **FE-C05** | `test/frontend-ui / CartCheckout.test.jsx` | removes only the selected item and retains the other | **NOT RUN — CI not started** |
| **FE-C06** | `test/frontend-ui / CartCheckout.test.jsx` | removing a nonexistent item leaves the empty cart unchanged | **NOT RUN — CI not started** |
| **FE-CK01** | `test/frontend-ui / CartCheckout.test.jsx` | shows empty-cart copy and hides payment fields | **NOT RUN — CI not started** |
| **FE-CK02** | `test/frontend-ui / CartCheckout.test.jsx` | totals two separate need prices correctly | **NOT RUN — CI not started** |
| **FE-CK03** | `test/frontend-ui / CartCheckout.test.jsx` | multiplies quantity into totals without duplicating display rows | **NOT RUN — CI not started** |
| **FE-CK04** | `test/frontend-ui / CartCheckout.test.jsx` | shows card-input placeholders and navigates to success when clicked | **NOT RUN — CI not started** |
| **FE-TY01** | `test/frontend-ui / CartCheckout.test.jsx` | lists saved items with recipient, impact and quantity | **NOT RUN — CI not started** |
| **FE-TY02** | `test/frontend-ui / CartCheckout.test.jsx` | returns home from the thank-you page | **NOT RUN — CI not started** |
| **FE-TY03** | `test/frontend-ui / CartCheckout.test.jsx` | displays existing confirmation UI with an empty cart | **NOT RUN — CI not started** |
| **FE-W01** | `test/frontend-ui / WishlistNeed.test.jsx` | renders all four distinct need categories | **NOT RUN — CI not started** |
| **FE-W02** | `test/frontend-ui / WishlistNeed.test.jsx` | renders all 22 published needs with one add button per card | **NOT RUN — CI not started** |
| **FE-W03** | `test/frontend-ui / WishlistNeed.test.jsx` | displays representative needs from different category groups | **NOT RUN — CI not started** |
| **FE-W04** | `test/frontend-ui / WishlistNeed.test.jsx` | gives need photos descriptive alternative text | **NOT RUN — CI not started** |
| **FE-W05** | `test/frontend-ui / WishlistNeed.test.jsx` | exposes a search field but does not claim unimplemented filtering | **NOT RUN — CI not started** |
| **FE-W06** | `test/frontend-ui / WishlistNeed.test.jsx` | adding the first need persists its correct details in the cart | **NOT RUN — CI not started** |
| **FE-W07** | `test/frontend-ui / WishlistNeed.test.jsx` | repeated selection increments the existing need quantity | **NOT RUN — CI not started** |
| **FE-W08** | `test/frontend-ui / WishlistNeed.test.jsx` | distinct needs remain distinct cart entries | **NOT RUN — CI not started** |
| **FE-N01** | `test/frontend-ui / WishlistNeed.test.jsx` | displays a card's exact organization, impact, price and image alt | **NOT RUN — CI not started** |
| **FE-N02** | `test/frontend-ui / WishlistNeed.test.jsx` | calculates a percentage bar from funded and goal | **NOT RUN — CI not started** |
| **FE-N03** | `test/frontend-ui / WishlistNeed.test.jsx` | adds the displayed card to cart via its real context action | **NOT RUN — CI not started** |
| **FE-N04** | `test/frontend-ui / WishlistNeed.test.jsx` | carousel renders supplied cards and handles an empty item list | **NOT RUN — CI not started** |
| **FE-H01** | `test/frontend-ui / HeaderHomeSettings.test.jsx` | includes expected main navigation destinations | **NOT RUN — CI not started** |
| **FE-H02** | `test/frontend-ui / HeaderHomeSettings.test.jsx` | opens and closes the empty cart panel | **NOT RUN — CI not started** |
| **FE-H03** | `test/frontend-ui / HeaderHomeSettings.test.jsx` | displays a new cart line, price and calculated total | **NOT RUN — CI not started** |
| **FE-H04** | `test/frontend-ui / HeaderHomeSettings.test.jsx` | aggregates repeated additions in the cart panel | **NOT RUN — CI not started** |
| **FE-H05** | `test/frontend-ui / HeaderHomeSettings.test.jsx` | removes the item from the visible panel and resets the total | **NOT RUN — CI not started** |
| **FE-HOME01** | `test/frontend-ui / HeaderHomeSettings.test.jsx` | renders current landing-page sections without throwing | **NOT RUN — CI not started** |
| **FE-HOME02** | `test/frontend-ui / HeaderHomeSettings.test.jsx` | renders the current homepage with nonempty visible text | **NOT RUN — CI not started** |
| **FE-S01** | `test/frontend-ui / HeaderHomeSettings.test.jsx` | renders current profile, password and preferences sections | **NOT RUN — CI not started** |
| **FE-S02** | `test/frontend-ui / HeaderHomeSettings.test.jsx` | includes the current inputs and save/action buttons | **NOT RUN — CI not started** |
| **FE-S03** | `test/frontend-ui / HeaderHomeSettings.test.jsx` | toggles the existing appearance switch's visual class | **NOT RUN — CI not started** |
| **FE-S04** | `test/frontend-ui / HeaderHomeSettings.test.jsx` | renders nine selectable notification/interest checkboxes | **NOT RUN — CI not started** |
| **FE-RT01** | `test/frontend-ui / RouteContracts.test.js` | uses resolvable case-exact local imports | **NOT RUN — CI not started** |
| **FE-RT02** | `test/frontend-ui / RouteContracts.test.js` | does not link to nonexistent main application routes | **NOT RUN — CI not started** |
| **FE-RT03** | `test/frontend-ui / RouteContracts.test.js` | registers current checkout, thank-you and settings routes | **NOT RUN — CI not started** |
| **BE-038** | `test/api-auth / test_coverage_paths.py` | require role accepts authorized donor | **NOT RUN — CI not started** |
| **BE-039** | `test/api-auth / test_coverage_paths.py` | require role denies unapproved role | **NOT RUN — CI not started** |
| **BE-040** | `test/api-auth / test_coverage_paths.py` | require role accepts either approved role | **NOT RUN — CI not started** |
| **BE-041** | `test/api-auth / test_coverage_paths.py` | original get db yields and closes session | **NOT RUN — CI not started** |
| **BE-042** | `test/api-auth / test_coverage_paths.py` | original get db closes session when consumer errors | **NOT RUN — CI not started** |
| **BE-043** | `test/api-auth / test_coverage_paths.py` | duplicate registration race rolls back and returns 409 | **NOT RUN — CI not started** |
| **BE-044** | `test/api-auth / test_coverage_paths.py` | malformed stored bcrypt hash is safely rejected | **NOT RUN — CI not started** |
| **BE-045** | `test/api-auth / test_coverage_paths.py` | valid bcrypt format must not accept wrong password | **NOT RUN — CI not started** |
| **BE-046** | `test/api-auth / test_coverage_paths.py` | jwt missing subject rejected even when correctly signed | **NOT RUN — CI not started** |
| **BE-047** | `test/api-auth / test_coverage_paths.py` | jwt nonnumeric subject rejected even with valid signature | **NOT RUN — CI not started** |
| **BE-048** | `test/api-auth / test_coverage_paths.py` | unknown subject is not an authenticated user | **NOT RUN — CI not started** |
| **BE-049** | `test/api-auth / test_coverage_paths.py` | foreign key prevents orphan role in disposable mysql | **NOT RUN — CI not started** |
| **BE-050** | `test/api-auth / test_coverage_paths.py` | frontend origin cors preflight accepts configured origin | **NOT RUN — CI not started** |
| **BE-051** | `test/api-auth / test_coverage_paths.py` | cors preflight does not authorize unapproved origin | **NOT RUN — CI not started** |
| **DB-T01** | `test/database / test_schema.py` | schema declares expected project tables | **NOT RUN — CI not started** |
| **DB-T02** | `test/database / test_schema.py` | no blank fk constraint or empty column list | **NOT RUN — CI not started** |
| **DB-T03** | `test/database / test_schema.py` | foreign key constraint identifiers are unique | **NOT RUN — CI not started** |
| **DB-T04** | `test/database / test_schema.py` | ddl builds from scratch on disposable mysql | **NOT RUN — CI not started** |
| **DB-T05** | `test/database / test_schema.py` | transaction amount and item price are declared numeric | **NOT RUN — CI not started** |

**Scope:** React tests use real cart/checkout/wishlist/header/settings code in jsdom but no real payment or network service. Backend tests cover new security and database-session paths in disposable MySQL or controlled mocks. Database tests verify source contracts and attempt actual SQL import in disposable MySQL when CI can run.

**Outstanding release behavior:** Real payment settlement/refunds, responsive/keyboard accessibility audits, actual browser routes, API integration, saved settings and live wishlist search remain not implemented or unverified. Navigating to `/thank-you` is **not evidence of a completed payment**. The existing open [PR #1](https://github.com/cam-brown0/Giving-Bridge/pull/1) is marked unmergeable with conflicts; do not merge it merely to run QA.

## Incident and Defect Reports

### BUG-AUTH-001 — Registration accepts whitespace-only first name

- **First found:** 2026-11-28; expanded `test_auth_extended.py` negative-input case and code review. **Confirmed again:** [December 3 run 47174847194](https://github.com/cam-brown0/Giving-Bridge/actions/runs/47174847194), in addition to earlier RUN-003, RUN-004, RUN-005 and RUN-008.
- **Reproduction:** POST `/auth/register` with otherwise valid details and `"first_name": "   "`.
- **Expected:** HTTP 422 validation error, with no account created.
- **Actual:** HTTP **201**, assertion `201 == 422` failed.
- **Relevant code:** `UserCreate.first_name` validates raw length; registration strips whitespace only afterward.
- **Severity / status:** Proposed minor (S3); **OPEN — confirmed, no verified fix**.
- **Evidence:** [RUN-005](https://github.com/cam-brown0/Giving-Bridge/actions/runs/46204672156); `BE-020`.
- **Next action:** Validate the trimmed value before persistence, then rerun BE-020 and the full suite. Backend owner/fix date: **not assigned/recorded**.

### BUG-AUTH-002 — Registration accepts whitespace-only last name

- **First found:** 2026-11-28; expanded `test_auth_extended.py` negative-input case and code review. **Confirmed again:** [December 3 run 47174847194](https://github.com/cam-brown0/Giving-Bridge/actions/runs/47174847194), in addition to earlier RUN-003, RUN-004, RUN-005 and RUN-008.
- **Reproduction:** POST `/auth/register` with otherwise valid details and `"last_name": "   "`.
- **Expected:** HTTP 422; no account created.
- **Actual:** HTTP **201**, assertion `201 == 422` failed.
- **Relevant code:** same trim-after-validation pattern in `last_name`.
- **Severity / status:** Proposed minor (S3); **OPEN — confirmed, no verified fix**.
- **Evidence:** [RUN-005](https://github.com/cam-brown0/Giving-Bridge/actions/runs/46204672156); `BE-021`.
- **Next action:** Apply central trimmed-name validation and retest both name cases. Backend owner/fix date: **not assigned/recorded**.

### SEC-AUTH-002 — JWT without an expiration claim is accepted

- **First identified:** 2026-11-28 by inspection of JWT decoding logic and addition of BE-026. **Confirmed test failure again:** [December 3 run 47174847194](https://github.com/cam-brown0/Giving-Bridge/actions/runs/47174847194), following RUN-004, RUN-005 and RUN-008.
- **Reproduction:** Register a test user, construct a correctly signed JWT with a valid `sub` but **no `exp`**, then GET `/users/me` with that token.
- **Expected by proposed security policy:** HTTP **401** for a token lacking an expiration claim.
- **Actual:** HTTP **200**, assertion `200 == 401` failed.
- **Severity / status:** **OPEN — verified failed security-hardening test; security requirement approval pending.** This alone does not prove unauthorized signing or a real-world compromise.
- **Evidence:** [RUN-005](https://github.com/cam-brown0/Giving-Bridge/actions/runs/46204672156); `BE-026`.
- **Next action:** Confirm that all accepted access tokens must contain `exp`; if adopted, enforce required JWT claims and rerun BE-026. Backend owner/fix date: **not assigned/recorded**.

### FE-005 — Case-sensitive Thank You module import (OPEN, source verified)

- **First reviewed:** 2026-12-07 against the current `Frontend` branch.
- **Source:** `src/App.jsx` imports `./pages/ThankYou`, while the tracked module is `src/pages/Thankyou.jsx`. This case mismatch is relevant on Linux/case-sensitive systems.
- **Expected:** Local import resolves with exact filename capitalization and the frontend builds.
- **Test added:** `FE-RT01` on `test/frontend-ui`. **NOT RUN**; the latest workflow returned `startup_failure` before any job began. No claim is made that a December 7 build actually failed.
- **Next:** Correct import casing on the development branch through normal review; verify Vite build and route test with a completed CI run.

### FE-006 — Navigation links missing registered routes (OPEN, source verified)

- **Source:** `src/components/Header.jsx` links to `/how-it-works` and `/impact`, but current `src/App.jsx` declares no matching route paths.
- **Expected:** Links resolve to implemented destinations or approved redirects.
- **Test added:** `FE-RT02` in `RouteContracts.test.js`, **NOT RUN** due to CI initialization blocker.
- **Next:** Implement intended routes or adjust navigation and retest with an actual browser.

### FE-010 — Shopping cart icon lacks accessible name (OPEN, source concern)

- **Source:** `Header.jsx` renders an icon-only cart toggle without a descriptive accessible name.
- **Expected:** Keyboard and assistive-technology users can identify its action.
- **Current evidence:** Source inspection only; no axe/real-browser accessibility run yet.
- **Next:** Add a meaningful accessible name, check keyboard focus/state and test with an accessibility tool.

### Other findings and incomplete features — do not count as failing tests

- **FE-001:** Missing login illustration asset is a source finding pending browser confirmation.
- **FE-007, FE-008 and FE-009:** Checkout/payment settlement, wishlist search and settings save/persistence remain unfinished or awaiting acceptance criteria. The new UI tests do **not** establish that donations were charged or that user settings were persisted.
- **Database:** DB-001/DB-002 are existing SQL-source findings; the new 5-case MySQL suite is **NOT RUN** because its CI job did not initialize. MAIN-001/MAIN-002 are tracked separately for the `main` branch.
- **Backend role policy:** `SEC-AUTH-001` (`org_admin` self-registration) is an **unexecuted requirements investigation**, not BE-022.
- **Automation blocker:** December 7 GitHub Actions `startup_failure` returned **zero jobs** for all three test branches' latest workflow attempts. There is **no test traceback** proving why initialization failed; investigate workflow registration/runner status rather than reporting a new application assertion failure.

See [ACTIVE_ISSUES.md](ACTIVE_ISSUES.md) for all 12 open findings and [ISSUE_HISTORY.md](ISSUE_HISTORY.md) for the immutable discovery/follow-up history.

## Test Deliverables

| Deliverable | Status | Location / purpose |
|---|---|---|
| Test Plan | Draft prepared separately | Scope, methodology, responsibilities, approvals; not the execution record |
| **Master Test Reports (this file)** | **ACTIVE** | `Tests/TEST_REPORTS.md`; all test cases and latest outcome |
| Automated backend API test suite | **42 authored; 28 previously executed (25 PASS / 3 FAIL), 14 new NOT RUN** | [`test/api-auth/tests/`](https://github.com/cam-brown0/Giving-Bridge/tree/test/api-auth/tests) |
| CI workflow / machine-readable report | Configured; December 7 runs not starting | Backend and frontend GitHub Actions with JUnit / coverage artifacts when jobs execute; separate disposable MySQL schema workflow |
| Historical test runs | Active | [TEST_RUN_HISTORY.md](TEST_RUN_HISTORY.md), append-only results |
| Historical bugs and status changes | Active | [ISSUE_HISTORY.md](ISSUE_HISTORY.md), append-only defect lifecycle |
| Branch-local known issues | Active | `Backend/tests/KNOWN_ISSUES.md`, `test/api-auth/tests/KNOWN_ISSUES.md`, etc. |
| Archived copies of test code | Active | [archive/backend-api](archive/backend-api/) |
| Frontend login/token tests | 16 previously PASS in December 3 baseline | [`test/frontend-ui/src/tests/`](https://github.com/cam-brown0/Giving-Bridge/tree/test/frontend-ui/src/tests) and [run 47174897206](https://github.com/cam-brown0/Giving-Bridge/actions/runs/47174897206) |
| Frontend registration/dashboard/API tests | 37 previously PASS in December 3 baseline | [`test/frontend-ui/src/tests/`](https://github.com/cam-brown0/Giving-Bridge/tree/test/frontend-ui/src/tests) and [run 47174897206](https://github.com/cam-brown0/Giving-Bridge/actions/runs/47174897206) |
| New frontend cart/wishlist/checkout/home/settings/route tests | **39 authored, NOT RUN** | [`test/frontend-ui/src/tests/`](https://github.com/cam-brown0/Giving-Bridge/tree/test/frontend-ui/src/tests); CI starts are blocked |
| Dedicated database SQL/schema tests | **5 authored, NOT RUN** | [`test/database/tests/test_schema.py`](https://github.com/cam-brown0/Giving-Bridge/blob/test/database/tests/test_schema.py); [startup-failed workflow](https://github.com/cam-brown0/Giving-Bridge/actions/runs/47900654408) |
| Browser / frontend-backend integration tests | NOT RUN | Browser validation, live API, accessibility and genuine payment flows still pending |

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
| 1.6 | 2026-12-07 | Cataloged 58 new authored frontend, backend and schema test cases; marked them unverified while GitHub Actions was queued or failing at startup |
| **1.7** | **2026-12-07** | **Re-audited active branches and GitHub Actions job logs; published 139-author / 81-verified distinction, corrected latest December 3 CI links, documented startup failures with zero jobs, dated coverage as historical, refreshed deliverables and open issues** |

**Maintenance rule:** This Markdown document is the editable **source of truth** on the `Tests` branch. Older outcomes remain preserved in `TEST_RUN_HISTORY.md` and `ISSUE_HISTORY.md`; do not replace historical failures with only the newest status.
