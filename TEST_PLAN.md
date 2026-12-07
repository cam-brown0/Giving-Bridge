# BetterWill — Testing Document and Specification: Test Plan

> Working testing-only plan, Version 0.6 (December 7, 2026). This GitHub-editable text version was adapted from the BetterWill Word draft, Version 0.2; tables are rendered as Markdown. The original Word document remains available in the conversation.

**Project:** BetterWill — Charity Wishlist Application
**Test scope:** automated backend tests, planned frontend/integration testing, regression testing, defect reporting, and test evidence.
**Status:** Draft — 53 frontend component/API tests verified, backend 28-test regression retained; browser/integration coverage and final release acceptance remain under review.


## Introduction


This document outlines software testing for BetterWill, a web application intended to connect donors with charitable organizations and support item-based wish lists, contributions, and donation tracking. The purpose of this Test Plan is to describe the testing responsibilities, methods, test evidence, defect reporting, and regression process used to verify implemented features against the agreed project requirements.

Unlike the sample plan, which emphasizes manual system testing, this project currently uses automated API and database-backed testing. The first phase uses pytest and FastAPI TestClient, executed by GitHub Actions against a disposable MySQL database. Later phases are expected to include React interface testing, integration testing, and browser-based end-to-end testing.

This is a testing-only plan. It covers the test activities the QA contributor will conduct or coordinate across existing backend, frontend, database, and integrated functionality as those features become available. It does not assign implementation, feature development, or overall project management responsibilities to the testing role. No real payment information will be used; financial test scenarios will use simulated data.


## Terminology


| Term | Definition |
| --- | --- |
| System | The BetterWill web application, API, database, and supporting components. |
| Donor | A registered user who can browse needs and contribute toward an item or goal once donation features exist. |
| Organization administrator | An account intended to manage an organization and its wish list. Registration approval rules are awaiting confirmation. |
| API | Backend HTTP endpoints used by the frontend, including /auth/register, /auth/login, /users/me, and /health. |
| Test case | A repeatable procedure with an input, expected behavior, and pass/fail assertion. |
| Regression test | A previously written test rerun after code changes to check that existing behavior still works. |
| CI / GitHub Actions | Automation that prepares the environment, executes tests, and records results on GitHub. |
| Defect | A reproducible difference between actual behavior and an agreed expected result. |


## Items Tested


The backend suite on `test/api-auth` consists of 28 automated tests; the verified latest run recorded **25 passed / 3 failed**. A separate frontend component/API suite on `test/frontend-ui` now contains **53 tests, all passed** in [GitHub Actions run 47167989984](https://github.com/cam-brown0/Giving-Bridge/actions/runs/47167989984), using Vitest 5.1.2, React Testing Library and `npm ci`. These two results are separate test executions and do not imply the complete application is ready.

| Feature / test group | Representative test IDs or examples | Current state |
| --- | --- | --- |
| Account registration | Existing auth tests; email, required fields, password limits, case normalization | Automated |
| Login and JWT validation | Valid/invalid login; expired/forged tokens; access to /users/me | Automated |
| Password security | BE-023 hashed storage; BE-024 different salted hashes | Automated |
| Account isolation / output security | BE-025 own-user profile; BE-027 no password/hash in response | Automated |
| Database-backed API checks | BE-034 /health; BE-037 persisted user and donor role | Automated |
| JWT expiration policy | BE-026 rejects token missing exp claim | Automated; currently failing |
| Name validation | Reject whitespace-only first and last names | Automated; currently failing |


### Planned testing once features are available


Frontend Login, Register, FormInput, and Dashboard components: input handling, error messages, routing, token storage, and logout.

Wishlist and donation workflows: item management, partial funding limits, authorization, and transaction integrity.

Cross-component integration: React forms to FastAPI endpoints and database persistence, followed by browser-based user journeys.

Accessibility and usability checks, using automated checks where possible and manual review for keyboard navigation.


### Current observed failures


| Issue | Expected / observed | Status |
| --- | --- | --- |
| BUG-AUTH-001 / 002 | Names consisting only of spaces: expected HTTP 422, observed HTTP 201 | Confirmed; unresolved |
| SEC-AUTH-002 / BE-026 | Correctly signed JWT without exp: expected HTTP 401, observed HTTP 200 | Failed test; confirm security policy |

Evidence: GitHub Actions run 46204528627, November 28, 2026 (25 passed; 3 failed). The exact run and issue history are preserved on the Tests branch.


## Items Not Tested


These areas are outside the present executable test scope. They are not automatically considered defects simply because their implementation or testing is incomplete.

BE-022: public self-registration with the org_admin role was deliberately excluded from the next backend test batch; the intended approval policy still needs team confirmation.

Wishlist creation, edits, deletion, partial donations, payment simulations, financial ledgers, and administrative reporting endpoints that have not yet been implemented and integrated.

Registration, dashboard, login, token-storage and API-client component/unit tests are implemented and CI-verified (53 PASS). Real-browser validation, responsive design, accessibility, end-to-end flows, live backend integration, and wishlist/donation behaviors remain pending.

Live payments, real financial accounts, production user records, and external production integrations. The project plan calls for simulated transactions only.

Formal performance/load testing and comprehensive cross-browser/accessibility audits; these can be scheduled after core functionality stabilizes.


## Approach


Automated API testing — Use pytest with FastAPI TestClient to send controlled HTTP requests, asserting status codes, JSON responses, and protection of sensitive fields. Include positive, negative, boundary-value, and security scenarios.

Database integration — Test selected API operations against disposable MySQL test tables using SQLAlchemy queries. The current fixture drops and recreates test tables before each test, so it must never point at shared or production data.

Continuous integration — GitHub Actions installs Python dependencies, provisions MySQL, discovers tests under tests/, and uploads a JUnit XML results artifact even when a test fails. A failing assertion produces a failed CI check.

Current frontend testing — Vitest 5.1.2, React Testing Library and jsdom now test login, registration, dashboard and token utilities with mocked API calls. The actual API helper is tested with a mocked fetch boundary. All 53 tests passed in GitHub Actions. Real-browser and live-backend integration tools remain to be selected.

Regression testing — Rerun existing tests when backend behavior changes; expand the suite as features become testable. New changes must not silently break previously working functionality.

Defect handling — Record issues next to active test code in KNOWN_ISSUES.md. Preserve all failed and subsequent successful results in the central Tests branch ISSUE_HISTORY.md and TEST_RUN_HISTORY.md; include run links and commit IDs.


## Item Pass/Fail Criteria


Each automated test passes when its observed response or database state matches all assertions in the corresponding test specification. If any required assertion differs, the test fails and the difference is investigated. A failed test is not automatically a confirmed product defect until test assumptions and requirements have been reviewed.

| Result classification | Criteria |
| --- | --- |
| Pass | All expected assertions pass in the designated test environment. |
| Fail | At least one assertion differs from the expected, approved behavior; evidence is retained. |
| Not Ready | An endpoint, UI feature, or required integration is not implemented; no pass/fail result is claimed. |
| Blocked | Test cannot run because of an environment, dependency, or configuration issue; cause is documented. |
| Pending decision | Expected behavior or acceptance rule is not yet approved by the team (e.g., role approval or required JWT expiration claim). |
| Verified fixed | A defect has a linked fix and a later passing retest with recorded CI evidence. |


### Proposed release / acceptance conditions (team approval needed)


No unresolved critical or high-severity confirmed defects for implemented core workflows at release.

All required implemented features have linked tests or documented manual verification; relevant regression checks pass.

Every open lower-severity defect has an owner, severity, workaround if relevant, and an agreed disposition.

No test is considered passed solely because it was skipped or could not be executed.


## Test Deliverables


The following outputs document not only the planned method but also the reproducible evidence of testing completed:

| Deliverable | Contents / location |
| --- | --- |
| Test Plan | This document: purpose, scope, approach, acceptance criteria, and tasks. |
| Test Specifications | Commented pytest test functions and, later, frontend test cases; expected outcomes traced by test ID. |
| Test Reports | GitHub Actions job logs, JUnit XML artifacts, and recorded pass/fail totals. |
| Defect / incident reports | Branch-local KNOWN_ISSUES.md and permanent Tests/ISSUE_HISTORY.md. |
| Historical record | Tests/TEST_RUN_HISTORY.md and Tests/archive/ snapshots of test files and workflows. |


## Testing Tasks


The work is divided by feature readiness rather than fixed dates. This avoids assigning completion dates to functionality that remains under development.

| Stage / task | Activities | Status |
| --- | --- | --- |
| 1. Requirements review | Compare test cases with project requirements and confirm unresolved policies. | In progress |
| 2. Backend baseline | Run original and extended auth suite in GitHub Actions; identify reproducible defects. | Completed; failing cases recorded |
| 3. Security / DB expansion | Add BE-023–027, BE-034, BE-037; run full 28-test suite and preserve JUnit results. | Completed; 25 pass / 3 fail |
| 4. Defect correction and retest | Coordinate fixes with developers; rerun exact failed tests and full regression suite. | Pending |
| 5. Frontend component tests | 53 Vitest/React Testing Library/API-client tests implemented and CI-verified, covering login, registration, dashboard, token storage and request/error formatting. | Component/API milestone complete; browser/integration pending |
| 6. End-to-end / integration | Validate cross-component donation and wishlist workflows after integration. | Not ready |
| 7. Final QA report | Summarize coverage, unresolved risks, defect history, and release recommendation. | Pending |


### Roles and reporting


The QA/testing contributor is responsible for designing and maintaining test cases, running automated and manual tests as applicable, collecting evidence, and maintaining historical defect records. Backend, frontend, and database developers retain responsibility for implementing fixes in their respective code. The QA contributor verifies those fixes through regression testing. Severity and final acceptance decisions should be reviewed with the project team; approvers have not yet been confirmed.


### Outstanding decisions for team review


Confirm the timing and priority of planned frontend, integration, and regression testing as additional features become available.

Vitest and React Testing Library component/API milestone complete (53 PASS). Confirm actual-browser coverage (Playwright or alternative), frontend-backend integration, accessibility and upcoming wishlist/donation functionality.

Confirm the rules for org_admin registration and whether missing JWT expiration is a release-blocking security requirement.

Provide any required test completion date, reporting cadence, reviewer/approver, and severity thresholds not yet specified.


### References and records


Project code repository: BetterWill on GitHub (source repository)

Central test history: Tests branch — ISSUE_HISTORY.md, TEST_RUN_HISTORY.md, and archive/.

Verified backend test evidence: GitHub Actions run 46204528627 (28 tests)

Verified expanded frontend evidence: GitHub Actions run 47167989984 (53 tests passed); initial FE-R07 jsdom-specific failing run and retest are retained in TEST_RUN_HISTORY.md.

Format basis: supplied five-page “Testing Document and Specification: Test Plan” sample (Pharmacy Team B, Version 3.0).


---

## Source and maintenance

- Source: BetterWill_Test_Plan_Draft_v0.2.docx (November 30, 2026).
- Update this plan when testing scope, methods, deliverables, or acceptance criteria change.
- For executed test outcomes, use [TEST_REPORTS.md](TEST_REPORTS.md).
- For current unresolved findings, use [ACTIVE_ISSUES.md](ACTIVE_ISSUES.md).
- For permanent evidence, use [ISSUE_HISTORY.md](ISSUE_HISTORY.md) and [TEST_RUN_HISTORY.md](TEST_RUN_HISTORY.md).

## Revision note — Version 0.3 (2026-11-30)

Frontend login testing was implemented on the separate `test/frontend-ui` branch. Twelve login component tests and four token-storage tests passed in [run 46497779403](https://github.com/cam-brown0/Giving-Bridge/actions/runs/46497779403). These tests do not require a live backend and do not replace planned registration, dashboard, browser, accessibility or end-to-end testing. Historical CI bootstrap errors and their resolution are preserved in the testing records.


## Revision note — Version 0.4 (2026-12-03)

- Added 37 thoroughly commented tests (FE-R01–R15, FE-D01–D10 and FE-API01–API12) on `test/frontend-ui`, retaining the 16 earlier FE-L/FE-A tests. **53 PASS / 0 FAIL** in [GitHub Actions 47167989984](https://github.com/cam-brown0/Giving-Bridge/actions/runs/47167989984).
- The three historical backend regressions are still unresolved; latest verified backend suite has 25 PASS / 3 FAIL out of 28 tests. No backend fixes were made during this milestone.
- **Scope limitation:** jsdom does not fully reproduce native browser length constraint behavior; FE-R07 now checks `minlength=8` exists, but actual 7-character input blocking remains an unexecuted browser test. See permanent issue/run history for test-harness failures and resolution.
- Next priorities are real-browser validation, explicit frontend/backend integration, database schema execution on disposable MySQL, and functionality tests as wishlist/donation features are completed. Unimplemented behavior must remain NOT RUN rather than FAIL.


## Revision note — Version 0.5 (2026-12-03)

**Code coverage now measured directly in CI:** `test/api-auth` runs `pytest-cov` on all `app/` Python code and records **152/166 executed statements (91.57%)** and **10/12 branches (83.33%)**. The existing backend suite remains **25 PASS / 3 FAIL**. `test/frontend-ui` runs Vitest V8 coverage on all application JS/JSX files, recording **76/101 instrumented lines (75.24%)**, **42/48 branches (87.50%)**, and **21/39 functions (53.84%)**, with all **53 tests passing** and the Vite production build succeeding.

**New coverage-based priorities:** (1) test current wishlist filters and cards (0%); (2) add home, header, App routes and reusable UI component smoke/behavior tests (components only 13.33% lines); (3) exercise backend `require_role`, original `get_db` lifecycle, `IntegrityError` rollback and malformed password-hash handling; (4) run disposable MySQL DDL/migration validation; (5) real browser and frontend↔backend integration; (6) donation scenarios after implementation.

**Interpretation:** High coverage is not evidence of complete software correctness. The coverage scope currently excludes raw SQL, Alembic migrations, CSS/assets, browser rendering, real network integration and unfinished features. The full per-file evidence and planned missing tests are in [CODE_COVERAGE_REPORT.md](CODE_COVERAGE_REPORT.md), with [RUN-013 and RUN-014](TEST_RUN_HISTORY.md) as immutable run records.

## Revision note — Version 0.6 (2026-12-07)

**New code reviewed:** Current `Frontend` has new cart/context, checkout, thank-you, settings and item-card/carousel functionality, as well as revised routes and homepage. The working frontend QA branch is now synchronized to these implementations while preserving existing test files. `Backend` application code remains matched to its test branch. The raw Workbench database schema is unchanged.

**Test additions:** 39 frontend unit/UI/source-contract tests (cart, checkout display, thank-you page, 22 need items, header/cart panel, home, settings and App import/router contracts); 14 backend authorization, database generator/rollback, JWT, malformed hash, FK and CORS checks; 5 database schema/source/MySQL tests on new `test/database`. Total source test definitions: **92 frontend + 42 backend + 5 database = 139**, of which **58 were newly added**.

**Verification limitation:** GitHub Actions has reported queued jobs and `startup_failure` without job execution for the new test commits, including [frontend run 47900957684](https://github.com/cam-brown0/Giving-Bridge/actions/runs/47900957684), [backend run 47900943574](https://github.com/cam-brown0/Giving-Bridge/actions/runs/47900943574) and [database run 47900654408](https://github.com/cam-brown0/Giving-Bridge/actions/runs/47900654408). **No new test pass/fail totals or new coverage percentages can be claimed** until jobs actually execute. Keep December 3 verified results intact as the most recent evidence.

**New source findings and release gaps:** FE-005 Thank You import casing, FE-006 unregistered Header links, FE-010 unnamed cart button; checkout provides UI navigation but no confirmed payment transaction; search and profile/settings save actions are still incomplete. An open [test/api-auth → main PR #1](https://github.com/cam-brown0/Giving-Bridge/pull/1) is currently unmergeable with conflicts; this is a separate integration issue, and no merge was attempted.

**Next acceptance steps:** Execute CI when runners are available; address real import/router issues in development code with team approval; regenerate coverage after the current code runs; add true browser/accessibility and frontend↔backend integration tests only after the app builds; add payment-processing and persisted settings tests once those functions actually exist. Defect and run history must never be erased.
