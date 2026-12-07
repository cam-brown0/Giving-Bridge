# BetterWill — Central Testing Archive

This is the **`Tests` branch** for **BetterWill** (technical GitHub repository: [cam-brown0/Giving-Bridge](https://github.com/cam-brown0/Giving-Bridge)). It is the permanent record of test development and past defects across the team's component branches.

**Initialized:** 2026-11-28 (America/Chicago).
**Scope:** copies of test files and automation, dated test-result history, and all documented bugs/known gaps. Nothing here automatically synchronizes with the source branches.

## Where to look

| Document / folder | Purpose |
|---|---|
| **[BRANCH_TESTING_STRUCTURE.md](BRANCH_TESTING_STRUCTURE.md)** | **Which branches hold test code vs only known issues, exact cleanup commits, and preservation rules** |
| **[TEST_PLAN.md](TEST_PLAN.md)** | **BetterWill Testing Document and Specification: Test Plan (v0.6), editable project plan** |
| **[CODE_COVERAGE_REPORT.md](CODE_COVERAGE_REPORT.md)** | **Measured December 3 Python/React coverage plus explicit warning that December 7 code remains unmeasured** |
| **[TEST_REPORTS.md](TEST_REPORTS.md)** | **Living master report: all test case specifications, latest results, failures, and actions** |
| **[ACTIVE_ISSUES.md](ACTIVE_ISSUES.md)** | **Current unresolved issues only, organized by affected branch; remove issues here when verified fixed** |
| [ISSUE_HISTORY.md](ISSUE_HISTORY.md) | Permanent issue/bug register: first date, discovery method, status, evidence, and later fixes/retests |
| [TEST_RUN_HISTORY.md](TEST_RUN_HISTORY.md) | Append-only test execution history with result counts and verification status |
| [Original test-plan sample](references/Testing_Document_and_Specification_Sample.md) | Readable reference based on the uploaded five-page Word example |
| [SNAPSHOT_MANIFEST.md](SNAPSHOT_MANIFEST.md) | Exact source branch/path/blob SHA for every archived file |
| [archive/backend-original/](archive/backend-original/) | Preserved original Backend `conftest.py` and a map of relocated test sources |
| [archive/known-issues/](archive/known-issues/) | Snapshots of Backend and main development-branch known-issue files |
| [archive/backend-api/tests/COVERAGE_GUIDE.md](archive/backend-api/tests/COVERAGE_GUIDE.md) | Original/backend coverage CI instrumentation, measured lines/branches, missing paths |
| [archive/backend-api/](archive/backend-api/) | Copy of 10 original, 11 expanded, and 7 security/database pytest cases, fixtures, pytest configuration, CI workflow, and local open issues |
| [archive/frontend/src/tests/](archive/frontend/src/tests/) | Exact snapshots of 92 authored frontend tests; **39 new cases are not yet CI-verified** |
| [archive/database/tests/test_schema.py](archive/database/tests/test_schema.py) | New 5-case source/real MySQL Workbench DDL test suite; current CI startup has not executed it |
| [archive/backend-api/tests/test_coverage_paths.py](archive/backend-api/tests/test_coverage_paths.py) | 14 new backend access, DB session, hash, JWT, CORS and integrity tests |
| [archive/frontend/tests/FRONTEND_TEST_GUIDE.md](archive/frontend/tests/FRONTEND_TEST_GUIDE.md) | All 53 frontend test IDs, expectations, run instructions, and limitations |
| [archive/frontend/KNOWN_ISSUES.md](archive/frontend/KNOWN_ISSUES.md) | Snapshot of current frontend source-review findings |
| [archive/database/KNOWN_ISSUES.md](archive/database/KNOWN_ISSUES.md) | Snapshot of current database DDL issues |

## Live branches

- [Backend](https://github.com/cam-brown0/Giving-Bridge/tree/Backend/tests): **only `tests/KNOWN_ISSUES.md`** remains as testing-related material. Executable tests and pytest configuration were moved/preserved on `test/api-auth`; tracked `.pyc` caches were removed.
- [test/api-auth](https://github.com/cam-brown0/Giving-Bridge/tree/test/api-auth/tests): executable expanded pytest suite and GitHub Actions configuration.
- [Frontend](https://github.com/cam-brown0/Giving-Bridge/tree/Frontend/tests): live developer branch (unchanged by tests), including source-review issues.
- [test/frontend-ui](https://github.com/cam-brown0/Giving-Bridge/tree/test/frontend-ui): independent React testing branch now holding **92 authored** cases; the **original 53** are the latest independently verified tests. New cart, needs, checkout, settings and route tests are awaiting CI execution.
- [Database](https://github.com/cam-brown0/Giving-Bridge/tree/Database): SQL and branch-specific `KNOWN_ISSUES.md`.
- [test/database](https://github.com/cam-brown0/Giving-Bridge/tree/test/database): dedicated new five-test schema suite and disposable MySQL workflow; **no completed verification yet**.

- [main](https://github.com/cam-brown0/Giving-Bridge/blob/main/KNOWN_ISSUES.md): **`KNOWN_ISSUES.md` only**, recording open main-specific source findings, with no test code.

The `Docs` and `scripts` branches currently have no test suites or identified testing code. The development branches are organized consistently, while `test/api-auth` and `test/frontend-ui` retain working tests.

## Repository cleanup (2026-11-30)

- [Backend cleanup](https://github.com/cam-brown0/Giving-Bridge/commit/444f99f0db96cdc8d8112b9fe17d7fc1897a5d93): removed 18 committed Python cache files and 3 pytest source/config files **after verifying test copies**, added `.gitignore`, and moved pytest-only dependencies out of the development-branch requirements.
- [Backend test-branch cleanup](https://github.com/cam-brown0/Giving-Bridge/commit/bb18f25d073595a8362b483d4a3fd3a086ab0a82): removed the 18 inherited cache files from `test/api-auth` but **kept all 28 executable backend tests and the workflow**.
- Original `conftest.py` remains preserved in [archive/backend-original/tests/conftest.py](archive/backend-original/tests/conftest.py); matching copies of original `test_auth.py` and `pytest.ini` remain in the active test branch and archive. Full file map: [BRANCH_TESTING_STRUCTURE.md](BRANCH_TESTING_STRUCTURE.md).

**Working-branch source synchronization:** The 2026-12-03 Frontend updates to `src/App.jsx`, `src/components/Header.jsx` and `src/pages/Wishlists.jsx` were copied to `test/frontend-ui` before the successful Vite build. No application code was changed on `Frontend` by our test work. Future changes still need re-synchronization.

**FE-R07 jsdom testing boundary:** Early runs expected native HTML `minlength` to be enforced by jsdom and failed; the unit case now only verifies the attribute declaration. All failing runs and the correction are preserved in [TEST_RUN_HISTORY.md](TEST_RUN_HISTORY.md) and [ISSUE_HISTORY.md](ISSUE_HISTORY.md). A real browser check is still required; no application defect has been established.

## Rules for maintaining history

1. Each new bug gets a stable ID, first-discovered date, discovery method, expected vs actual, affected branch, status, and reproduction/evidence link.
2. Document new or unresolved issues next to the relevant code in the component branch's `KNOWN_ISSUES.md`.
3. Copy the relevant test and issue file to `Tests/archive/`. Add new dated changes to `ISSUE_HISTORY.md` and `TEST_RUN_HISTORY.md`; **do not delete failed-test history after a fix**.
4. Distinguish confirmed CI failures from previous isolated results and unexecuted source-review findings. Mark unfinished features `Not ready`, not `Failed`.
5. After a fix, record the fix commit/PR, exact retest date, actual observed result, CI evidence, and status `Verified fixed`.
6. Run destructive test fixtures only on disposable test databases. Do not run archived files as a substitute for the active source branch.

## December 7 source audit and newly authored tests

- **58 new tests committed:** 39 frontend, 14 backend and 5 database. Working total is **139 test definitions** (92 FE / 42 BE / 5 DB). **These new tests are NOT YET VERIFIED**; GitHub Actions reported queued and startup-failed attempts without job/test output. The prior verified 53-pass frontend and 25-pass/3-fail backend results date to December 3.
- **New development:** CartContext, Checkout, Thankyou, Settings, NeedCard/NeedCarousel and revised wishlist/header/App/Home/main were discovered on `Frontend` and synchronized into `test/frontend-ui`. Backend code matched existing test branch.
- **New findings:** case mismatch in `App.jsx` importing `ThankYou` vs tracked `Thankyou.jsx` (FE-005), dead Header routes (FE-006), cart icon accessible naming (FE-010). Checkout payment processing, wishlist search and Settings persistence are still incomplete features, not claimed tested successfully.
- **Open pull request:** [PR #1](https://github.com/cam-brown0/Giving-Bridge/pull/1) from `test/api-auth` to `main` has merge conflicts; no action taken on that PR.
- **Evidence:** [58 new cases with their verification status](TEST_REPORTS.md), [CI attempts](TEST_RUN_HISTORY.md), [source and issue history](ISSUE_HISTORY.md), and [outdated December 3 coverage baseline caveat](CODE_COVERAGE_REPORT.md).

## Current baseline

- **Latest measured code coverage:** Backend **91.57% statements / 83.33% branches** (25/28 tests passed), frontend **75.24% lines / 87.50% branches / 53.84% functions** (53/53 tests passed). Source-accurate metrics and missing paths: [CODE_COVERAGE_REPORT.md](CODE_COVERAGE_REPORT.md). Backend SQL migration and real browser/E2E coverage is not included.

- **Latest frontend suite:** 53 tests (FE-L01–L12, FE-A01–A04, FE-R01–R15, FE-D01–D10, FE-API01–API12), **53 PASS / 0 FAIL** and **production Vite build PASS** in [RUN-012 / GitHub Actions 47169321287](https://github.com/cam-brown0/Giving-Bridge/actions/runs/47169321287) on 2026-12-03. The testing branch was synchronized with the current `Frontend` App/Header/Wishlists source. This remains unit/component/API-helper and build smoke testing; real-browser, end-to-end and cross-service integration remain pending.

- Original backend suite: 10 tests.
- Expanded backend suite: +11 earlier tests and +7 new security/database tests, **28 tests in total**.
- **Verified MySQL CI baseline:** RUN-003 completed 2026-11-28 with 19 passed / 2 failed (both whitespace-only name validation).
- **Post-cleanup backend verification:** RUN-008 completed on 2026-11-30 after cleaning both Backend and test/api-auth caches: **28 collected / 25 passed / 3 failed**, matching the three previously known failures. [Verified CI](https://github.com/cam-brown0/Giving-Bridge/actions/runs/46500625916). Nothing in application logic was changed. All 28 cases and the historical RUN-003 through RUN-008 results are recorded in [TEST_REPORTS.md](TEST_REPORTS.md), [TEST_RUN_HISTORY.md](TEST_RUN_HISTORY.md) and [ISSUE_HISTORY.md](ISSUE_HISTORY.md).
- BE-022 (org_admin registration) is excluded from the new batch.

When frontend or backend tests change, archive their source and CI workflows here and refresh the manifest, while leaving application-development branches test-free.

**CI status note (December 7):** Recent workflow attempts include `startup_failure` before test execution on [frontend](https://github.com/cam-brown0/Giving-Bridge/actions/runs/47900957684), [backend](https://github.com/cam-brown0/Giving-Bridge/actions/runs/47900943574), and [database](https://github.com/cam-brown0/Giving-Bridge/actions/runs/47900654408). Startup failures cannot be interpreted as test case failures or successful coverage measurements. The last completed and verified baseline remains December 3; inspect [TEST_RUN_HISTORY.md](TEST_RUN_HISTORY.md) for the full status.
