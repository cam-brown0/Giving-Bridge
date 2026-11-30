# BetterWill — Central Testing Archive

This is the **`Tests` branch** for **BetterWill** (technical GitHub repository: [cam-brown0/Giving-Bridge](https://github.com/cam-brown0/Giving-Bridge)). It is the permanent record of test development and past defects across the team's component branches.

**Initialized:** 2026-11-28 (America/Chicago).
**Scope:** copies of test files and automation, dated test-result history, and all documented bugs/known gaps. Nothing here automatically synchronizes with the source branches.

## Where to look

| Document / folder | Purpose |
|---|---|
| **[TEST_PLAN.md](TEST_PLAN.md)** | **BetterWill Testing Document and Specification: Test Plan (v0.3), editable project plan** |
| **[TEST_REPORTS.md](TEST_REPORTS.md)** | **Living master report: all test case specifications, latest results, failures, and actions** |
| **[ACTIVE_ISSUES.md](ACTIVE_ISSUES.md)** | **Current unresolved issues only, organized by affected branch; remove issues here when verified fixed** |
| [ISSUE_HISTORY.md](ISSUE_HISTORY.md) | Permanent issue/bug register: first date, discovery method, status, evidence, and later fixes/retests |
| [TEST_RUN_HISTORY.md](TEST_RUN_HISTORY.md) | Append-only test execution history with result counts and verification status |
| [Original test-plan sample](references/Testing_Document_and_Specification_Sample.md) | Readable reference based on the uploaded five-page Word example |
| [SNAPSHOT_MANIFEST.md](SNAPSHOT_MANIFEST.md) | Exact source branch/path/blob SHA for every archived file |
| [archive/backend-api/](archive/backend-api/) | Copy of 10 original, 11 expanded, and 7 security/database pytest cases, fixtures, pytest configuration, CI workflow, and local open issues |
| [archive/frontend/src/tests/](archive/frontend/src/tests/) | Verified copies of 12 login UI and 4 token-storage frontend tests |
| [archive/frontend/tests/FRONTEND_TEST_GUIDE.md](archive/frontend/tests/FRONTEND_TEST_GUIDE.md) | Frontend login test IDs and how to run tests |
| [archive/frontend/KNOWN_ISSUES.md](archive/frontend/KNOWN_ISSUES.md) | Snapshot of current frontend source-review findings |
| [archive/database/KNOWN_ISSUES.md](archive/database/KNOWN_ISSUES.md) | Snapshot of current database DDL issues |

## Live branches

- [Backend](https://github.com/cam-brown0/Giving-Bridge/tree/Backend/tests): original pytest suite plus `tests/KNOWN_ISSUES.md`.
- [test/api-auth](https://github.com/cam-brown0/Giving-Bridge/tree/test/api-auth/tests): executable expanded pytest suite and GitHub Actions configuration.
- [Frontend](https://github.com/cam-brown0/Giving-Bridge/tree/Frontend/tests): live developer branch (unchanged by tests), including source-review issues.
- [test/frontend-ui](https://github.com/cam-brown0/Giving-Bridge/tree/test/frontend-ui): independent frontend login testing branch with Vitest/React Testing Library, 16 passing tests and GitHub Actions.
- [Database](https://github.com/cam-brown0/Giving-Bridge/tree/Database): SQL and branch-specific `KNOWN_ISSUES.md`.

The `Docs` and `scripts` branches have no test suite or identified test failures currently. The `main` branch is not modified by this documentation setup.

## Rules for maintaining history

1. Each new bug gets a stable ID, first-discovered date, discovery method, expected vs actual, affected branch, status, and reproduction/evidence link.
2. Document new or unresolved issues next to the relevant code in the component branch's `KNOWN_ISSUES.md`.
3. Copy the relevant test and issue file to `Tests/archive/`. Add new dated changes to `ISSUE_HISTORY.md` and `TEST_RUN_HISTORY.md`; **do not delete failed-test history after a fix**.
4. Distinguish confirmed CI failures from previous isolated results and unexecuted source-review findings. Mark unfinished features `Not ready`, not `Failed`.
5. After a fix, record the fix commit/PR, exact retest date, actual observed result, CI evidence, and status `Verified fixed`.
6. Run destructive test fixtures only on disposable test databases. Do not run archived files as a substitute for the active source branch.

## Current baseline

- **Verified frontend login suite:** 16 tests (FE-L01–FE-L12 and FE-A01–FE-A04) **all passed** with Node.js 22, Vitest 5.1.2 and committed npm lockfile in [run 46497779403](https://github.com/cam-brown0/Giving-Bridge/actions/runs/46497779403). Login component/API mocks only; other frontend components still pending.

- Original backend suite: 10 tests.
- Expanded backend suite: +11 earlier tests and +7 new security/database tests, **28 tests in total**.
- **Verified MySQL CI baseline:** RUN-003 completed 2026-11-28 with 19 passed / 2 failed (both whitespace-only name validation).
- **Verified 28-test runs:** RUN-004 and subsequent RUN-005 both completed 2026-11-28 with **25 passed / 3 failed**. Six of the seven newest tests passed. BE-026 failed because a JWT without an expiration claim was accepted. The latest results and all 28 cases appear in **[TEST_REPORTS.md](TEST_REPORTS.md)**; full history remains in ISSUE_HISTORY.md and TEST_RUN_HISTORY.md.
- BE-022 (org_admin registration) is excluded from the new batch.

When new frontend tests are implemented, archive their source and CI workflows here in the same way.
