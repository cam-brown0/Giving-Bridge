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
| RUN-009 | 2026-12-03 11:54 CST | Expanded 53-case frontend component/API suite, initial real execution | GitHub Actions Node.js 22 / Vitest 5.1.2 / jsdom / npm ci | **52 passed, 1 failed (FE-R07), 5 test files** | **Verified from GitHub Actions log; failure was jsdom's incomplete native minlength simulation** | [Run 47167732997](https://github.com/cam-brown0/Giving-Bridge/actions/runs/47167732997); commit `6d2ca7a6aace356e9df2aedc8a5d38df4a6cc7fb` |
| RUN-010 | 2026-12-03 11:55 CST | 53-case frontend component/API regression after correcting FE-R07's test scope | GitHub Actions Node.js 22 / Vitest 5.1.2 / jsdom / npm ci | **53 passed, 0 failed, 5 test files; 3.80s** | **Verified from GitHub Actions job log** | [Run 47167989984](https://github.com/cam-brown0/Giving-Bridge/actions/runs/47167989984); commit `0815e6a7393cf2b230d33e57f40082b4d42fc44b` |
| RUN-011 | 2026-12-03 11:56 CST | 53-case frontend suite rerun after guide and issue documentation edits (no product/test logic changes) | GitHub Actions Node.js 22 / Vitest 5.1.2 / jsdom / npm ci | **53 passed, 0 failed, 5 test files; 5.32s** | **Verified from GitHub Actions job log** | [Run 47168200132](https://github.com/cam-brown0/Giving-Bridge/actions/runs/47168200132); commit `12f8ec81523a50c8863d2a8fe2e8308f57f2141b` |
| RUN-012 | 2026-12-03 12:02 CST | Expanded frontend suite after syncing current App/Header/Wishlists sources; includes Vite production build | GitHub Actions Node.js 22 / Vitest 5.1.2 / jsdom / npm ci / Vite 8.4.0 | **53 passed, 0 failed, 5 test files; production build passed** | **Verified from GitHub Actions job log** | [Run 47169321287](https://github.com/cam-brown0/Giving-Bridge/actions/runs/47169321287); commit `05f6e325a5f50eee3895d999156ddf212afbc207` |
| RUN-013 | 2026-12-03 12:28 CST | 28-case backend MySQL regression with first actual Python coverage measurement | GitHub Actions Python 3.13 / MySQL 8.4 / pytest-cov 7.1.0 | **25 PASS, 3 FAIL; 152/166 statements (91.57%), 10/12 branches (83.33%); combined 91.01%** | **Verified from pytest log plus JSON artifact; existing failures unchanged** | [Run 47174030579](https://github.com/cam-brown0/Giving-Bridge/actions/runs/47174030579); commit `494b38f3410b6dcb608e9f40767a2cc3dff04ed1` |
| RUN-014 | 2026-12-03 12:29 CST | 53-case frontend Vitest V8 line/branch/function coverage and build using committed npm lockfile | GitHub Actions Node.js 22 / Vitest 5.1.2 + coverage-v8 5.1.2 / npm ci | **53 PASS / 0 FAIL; 76/101 instrumented lines (75.24%), 42/48 branches (87.50%), 21/39 functions (53.84%); build PASS** | **Verified from job log and coverage-summary.json artifact** | [Run 47174370528](https://github.com/cam-brown0/Giving-Bridge/actions/runs/47174370528); commit `3475a33f5443ae9bc4429afa5f2088e883d76d3a` |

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

## RUN-009 — First full expanded frontend milestone (FE-R07 test-harness mismatch)

- **Date:** 2026-12-03 ~11:54 CST; **branch:** `test/frontend-ui`.
- **Evidence:** [GitHub Actions run 47167732997](https://github.com/cam-brown0/Giving-Bridge/actions/runs/47167732997), source commit `6d2ca7a6aace356e9df2aedc8a5d38df4a6cc7fb`.
- **Executed:** 53 tests in 5 files; **52 passed, 1 failed**. All login, token-storage, dashboard, and API-client tests passed. Registration FE-R07 failed.
- **Expected vs actual within jsdom:** The initial FE-R07 test expected HTML input with `minLength=8` to block a seven-character password on submit. The HTML attribute existed, but jsdom did not set `validity.tooShort` and dispatched the mocked registration API requests. This is a mismatch between a native-browser expectation and jsdom's simulated constraint validation, **not a confirmed browser/application defect**.
- **Earlier incremental CI attempts, preserved:** [Run 47167576310](https://github.com/cam-brown0/Giving-Bridge/actions/runs/47167576310), **30 pass / 1 fail** out of 31 (registration added); [run 47167649569](https://github.com/cam-brown0/Giving-Bridge/actions/runs/47167649569), **40 pass / 1 fail** out of 41 (dashboard added); [run 47167712664](https://github.com/cam-brown0/Giving-Bridge/actions/runs/47167712664), **52 pass / 1 fail** out of 53 (API added). All had the same FE-R07 test-harness assertion failure, not independent product bugs.
- **Follow-up experiment:** [Run 47167864752](https://github.com/cam-brown0/Giving-Bridge/actions/runs/47167864752), 52 pass / 1 fail: verified the `minlength=8` attribute, but jsdom nevertheless invoked the API, confirming native length blocking cannot be proven in this simulated environment.
- **Disposition:** The component test was scoped to verifying the declared boundary, and a real-browser 7-character submission test was deferred. No application source was modified.

## RUN-010 — Verified complete frontend component/API suite

- **Date:** 2026-12-03 ~11:55 CST; **branch:** `test/frontend-ui`; **commit:** `0815e6a7393cf2b230d33e57f40082b4d42fc44b`.
- **Evidence:** [GitHub Actions run 47167989984](https://github.com/cam-brown0/Giving-Bridge/actions/runs/47167989984), [Vitest job](https://github.com/cam-brown0/Giving-Bridge/actions/runs/47167989984/job/144473259654).
- **Environment:** Node.js 22; `npm ci`; Vitest 5.1.2, React Testing Library and jsdom; UI API calls are mocked, API helper tests mock only `fetch`.
- **Result:** **53 PASS / 0 FAIL**, 5 test files, approximately 3.80 seconds.
- **Per area:** 12 login component tests (FE-L01–L12); 4 token-storage utility tests (FE-A01–A04); 15 registration tests (FE-R01–R15); 10 dashboard tests (FE-D01–D10); 12 API-client tests (FE-API01–API12).
- **Code scope:** No edits to the `Frontend` application components. No backend/database service or real browser was exercised.
- **Open coverage:** Real-browser form validation/asset checks, accessibility, responsive layout, live frontend/backend integration and unfinished wishlist/donation workflows. These gaps are not test failures.

## RUN-011 — Latest frontend rerun after documentation

- **Date/time:** 2026-12-03 ~11:56 CST; **branch:** `test/frontend-ui`; **commit:** `12f8ec81523a50c8863d2a8fe2e8308f57f2141b`.
- **Evidence:** [GitHub Actions run 47168200132](https://github.com/cam-brown0/Giving-Bridge/actions/runs/47168200132), [job 144474021222](https://github.com/cam-brown0/Giving-Bridge/actions/runs/47168200132/job/144474021222).
- **Result:** **53 PASS / 0 FAIL**, 5 files, 5.32s. The same 53 test cases passed after updating the guide and issue documentation.
- **Scope:** no frontend implementation changes; same unit/component/API helper coverage and real-browser/integration limitations as RUN-010.

## RUN-012 — Frontend source sync and build smoke verification

- **Date/time:** 2026-12-03 ~12:02 CST; **branch:** `test/frontend-ui`; **commit:** `05f6e325a5f50eee3895d999156ddf212afbc207`.
- **Evidence:** [GitHub Actions run 47169321287](https://github.com/cam-brown0/Giving-Bridge/actions/runs/47169321287), [job 144477995170](https://github.com/cam-brown0/Giving-Bridge/actions/runs/47169321287/job/144477995170).
- **Scope and change:** Compared against current `Frontend` application source and synchronized updated `src/App.jsx`, `src/components/Header.jsx` and newly added `src/pages/Wishlists.jsx` into the separate testing branch. No development-branch code was changed.
- **Test results:** **53 passed / 0 failed** in five test files; all previously passing frontend unit/component/API helper checks remained green.
- **New smoke build:** `npm run build` succeeded using Vite 8.4.0, confirming current frontend routes/imports can be bundled in CI.
- **CI progression:** [Run 47169161428](https://github.com/cam-brown0/Giving-Bridge/actions/runs/47169161428) first passed both the 53 tests and production build after source sync. RUN-012 reverified the same after the guide was updated.
- **Not tested:** Real browsers and server API integration; wishlist category search, images or navigation; donation transaction workflows; responsive/accessibility behavior. The build is not evidence those features operate correctly.

## RUN-013 — Measured backend code coverage

- **Date/time:** 2026-12-03 ~12:28 CST; `test/api-auth`, commit `494b38f3410b6dcb608e9f40767a2cc3dff04ed1`.
- **Evidence:** [GitHub Actions run 47174030579](https://github.com/cam-brown0/Giving-Bridge/actions/runs/47174030579), backend artifact `backend-api-pytest-results` containing `backend-coverage.json`, `backend-coverage.xml`, and JUnit XML.
- **Execution:** all 28 tests against disposable MySQL 8.4; **25 PASS / 3 FAIL**, same BE-020, BE-021, BE-026 failures from earlier runs.
- **Coverage:** all Python `app/` modules, **152/166 statements (91.57%)**, **10/12 branches (83.33%)**, combined `coverage.py` score **91.01%**. Actual missing execution is focused on original `get_db`, `require_role`, duplicate-registration `IntegrityError`, malformed bcrypt hash.
- **Interpretation:** Coverage reports generate even with failed assertions. A high executed-line percentage does not mean all test cases pass; database SQL/migrations are not in the scope. See [CODE_COVERAGE_REPORT.md](CODE_COVERAGE_REPORT.md).

## RUN-014 — Measured frontend code coverage

- **Date/time:** 2026-12-03 ~12:29 CST; `test/frontend-ui`, commit `3475a33f5443ae9bc4429afa5f2088e883d76d3a`.
- **Evidence:** [GitHub Actions run 47174370528](https://github.com/cam-brown0/Giving-Bridge/actions/runs/47174370528), `frontend-component-and-api-results` artifact with coverage summary/JSON/LCOV/HTML.
- **Environment:** pinned `@vitest/coverage-v8==5.1.2`, committed npm lockfile, `npm ci`; all JS/JSX source under `src/` included, test files excluded.
- **Results:** **53 PASS / 0 FAIL** in five test files and production Vite build success. **76/101 instrumented lines (75.24%)**, **80/105 statements (76.19%)**, **42/48 branches (87.50%)**, **21/39 functions (53.84%)**.
- **Large remaining gaps:** `components/` only 13.33% lines, `pages/Wishlists.jsx`, `pages/Home.jsx`, `Header.jsx` and `App.jsx` are each 0% in the measured unit suite; real browser and live API integration untested.
- **Interpretation:** Most login/registration/dashboard/API-helper instrumentation is 100%, but visual/behavioral correctness is not guaranteed by code coverage. See [CODE_COVERAGE_REPORT.md](CODE_COVERAGE_REPORT.md).


## December 7, 2026 — Newly committed suites: CI execution not established

These entries are **workflow attempts or queued requests**, **not new verified test runs**. No RUN-015 etc. identifier is assigned until a job log proves that test cases actually executed. The previous RUN-013/RUN-014 December 3 coverage results remain the most recent verified execution baselines.

| Workflow attempt | Branch | GitHub Actions status observed | Interpretation |
|---|---|---|---|
| [47900419133](https://github.com/cam-brown0/Giving-Bridge/actions/runs/47900419133) | `test/frontend-ui` | Queued, no jobs assigned at latest check | Partial frontend test expansion not executed |
| [47900450810](https://github.com/cam-brown0/Giving-Bridge/actions/runs/47900450810) | `test/frontend-ui` | Queued, no jobs assigned at latest check | More frontend tests not executed |
| [47900756032](https://github.com/cam-brown0/Giving-Bridge/actions/runs/47900756032) | `test/frontend-ui` | **startup_failure**, no jobs | Runner/workflow initialization failure, **not a unit-test result** |
| [47900487601](https://github.com/cam-brown0/Giving-Bridge/actions/runs/47900487601) | `test/api-auth` | Queued, no jobs assigned at latest check | New 14 backend cases not executed |
| [47900654408](https://github.com/cam-brown0/Giving-Bridge/actions/runs/47900654408) | `test/database` | **startup_failure**, no jobs | New 5 database tests NOT executed |

The active backend workflow was also updated with a separate job that checks out the exact dedicated `test/database` branch and uses an independent MySQL 8.4 service. This gives the database suite an additional CI execution path without moving SQL tests or test dependencies to the development `Database` branch.

**Do not record 92 frontend, 42 backend, or 5 schema cases as passing on the basis of their source files alone.** The current suite files contain those test definitions, but measured code coverage and results require an actual completed CI job. After CI becomes available, inspect logs, fix any test-harness errors, and append new numbered RUN entries including the commit, environment, passed/failed totals and coverage.

