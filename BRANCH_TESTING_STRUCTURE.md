# BetterWill — Branch Testing Organization

**Effective:** 2026-11-30 (America/Chicago)  
**Purpose:** Keep executable testing work out of active development branches while preserving original test source and a permanent testing history.

## Ownership and permitted testing files

| Git branch | Role | Testing-related content permitted |
|---|---|---|
| [Backend](https://github.com/cam-brown0/Giving-Bridge/tree/Backend) | Backend development | **Only `tests/KNOWN_ISSUES.md`**. Python bytecode and pytest-only files have been removed. |
| [Frontend](https://github.com/cam-brown0/Giving-Bridge/tree/Frontend) | Frontend development | **Only `tests/KNOWN_ISSUES.md`**. Its existing Vite development configuration is regular app infrastructure, not test code. |
| [Database](https://github.com/cam-brown0/Giving-Bridge/tree/Database) | Database development | **Only `KNOWN_ISSUES.md`**. No database test scripts currently exist here. |
| [main](https://github.com/cam-brown0/Giving-Bridge/tree/main) | Integration/development | **Only `KNOWN_ISSUES.md`** for branch-specific open findings. No executable tests were added. |
| [test/api-auth](https://github.com/cam-brown0/Giving-Bridge/tree/test/api-auth) | **Working backend testing branch** | Python pytest cases, `conftest.py`, `pytest.ini`, testing dependencies, GitHub Actions workflow, and known issues |
| [test/frontend-ui](https://github.com/cam-brown0/Giving-Bridge/tree/test/frontend-ui) | **Working frontend testing branch** | Vitest and React Testing Library cases, test setup/config, lockfile, GitHub Actions workflow, and known issues |
| [Tests](https://github.com/cam-brown0/Giving-Bridge/tree/Tests) | **Central permanent QA archive** | Test plan, live test reports, run history, active issues, permanent issue history, source snapshots, this policy |

Do not mistake a `test/*` **branch** for a directory inside its feature branch. Every working test branch is an independent Git branch with its own copy of the application code.

## Backend cleanup executed

**Backend cleanup commit:** [`444f99f0`](https://github.com/cam-brown0/Giving-Bridge/commit/444f99f0db96cdc8d8112b9fe17d7fc1897a5d93)

- Retained `Backend/tests/KNOWN_ISSUES.md`.
- Removed **18 tracked `.pyc` files** under various `__pycache__` folders (including the cached copies of `test_auth` and `conftest`).
- Removed `Backend/tests/test_auth.py`, `Backend/tests/conftest.py`, and `Backend/pytest.ini` **only after verifying the test branch contained their active equivalents**.
- Added `Backend/.gitignore` to exclude Python caches, pytest outputs, virtual environments, local secrets, and editor noise.
- Kept application Python source, database schema, migrations, Docker Compose, and application runtime dependencies intact. Removed the **pytest-only pinned dependencies** (`pytest`, `pluggy`, `iniconfig`) from the development-branch `requirements.txt`. Their original versions remain in `test/api-auth/requirements.txt`.

**Preservation of original test source:**

| Original file | Active testing copy | Archived version |
|---|---|---|
| `Backend/tests/test_auth.py` | `test/api-auth/tests/test_auth.py` — **exact original Git blob** | `Tests/archive/backend-api/tests/test_auth.py` |
| `Backend/tests/conftest.py` | `test/api-auth/tests/conftest.py` — **enhanced** with `db_session` fixture | `Tests/archive/backend-original/tests/conftest.py` — **exact original Git blob** |
| `Backend/pytest.ini` | `test/api-auth/pytest.ini` — **exact original Git blob** | `Tests/archive/backend-api/pytest.ini` |

**Testing branch cleanup commit:** [`bb18f25d`](https://github.com/cam-brown0/Giving-Bridge/commit/bb18f25d073595a8362b483d4a3fd3a086ab0a82) removed the same 18 inherited compiled-cache files from `test/api-auth` and added a `.gitignore` there, without removing any runnable tests or CI configuration.

**Verified post-cleanup backend test run:** [GitHub Actions 46500625916](https://github.com/cam-brown0/Giving-Bridge/actions/runs/46500625916) executed all **28 tests** on `test/api-auth` (Python 3.13, disposable MySQL 8.4). **25 passed, 3 failed, 1 warning** in 9.47s. The failures were exactly the previously documented BE-020, BE-021 and BE-026; no new failures occurred because of the cleanup. This confirmed run is recorded as RUN-008 in the central history.

## Local issue files on development branches

- [Backend known issues](https://github.com/cam-brown0/Giving-Bridge/blob/Backend/tests/KNOWN_ISSUES.md)
- [Frontend known issues](https://github.com/cam-brown0/Giving-Bridge/blob/Frontend/tests/KNOWN_ISSUES.md)
- [Database known issues](https://github.com/cam-brown0/Giving-Bridge/blob/Database/KNOWN_ISSUES.md)
- [main known issues](https://github.com/cam-brown0/Giving-Bridge/blob/main/KNOWN_ISSUES.md)

They document problems affecting each development branch, including confirmed findings and clearly labeled investigations. **Do not add test suites, run logs, snapshots, or CI workflows to these development branches.**

## Source of truth and workflow

1. **Start testing:** create or update tests on the appropriate `test/*` branch from the corresponding development code; do not overwrite teammates' feature implementation.
2. **Run tests:** use the working testing branch's CI workflow. For backend, only use the disposable MySQL `charity_test` environment. For frontend, use Vitest and mocked API responses until cross-component integration can run.
3. **Document issues:** put open findings in the affected development branch's `KNOWN_ISSUES.md` and in [ACTIVE_ISSUES.md](ACTIVE_ISSUES.md). Add date, test ID, expected/actual behavior, and evidence.
4. **Preserve history:** append actual outcomes to [TEST_RUN_HISTORY.md](TEST_RUN_HISTORY.md), full details to [TEST_REPORTS.md](TEST_REPORTS.md), and defect lifecycle events to [ISSUE_HISTORY.md](ISSUE_HISTORY.md).
5. **Archive work:** copy new or edited tests, configurations, and issue documents into [archive/](archive/) on the `Tests` branch and update [SNAPSHOT_MANIFEST.md](SNAPSHOT_MANIFEST.md). Archived code is not a runnable replacement for its working testing branch.
6. **Fix and retest:** code owners fix production issues on their development branches; sync those changes into testing branches, rerun relevant cases and the entire suite, and record passing evidence.
7. **Close:** remove an issue from [ACTIVE_ISSUES.md](ACTIVE_ISSUES.md) **only after verified correction**. Keep historical failures permanently.

**Important:** GitHub commits preserve previous file versions. The cleanup removed currently tracked cache files and test files from development branches, not their underlying Git history.
