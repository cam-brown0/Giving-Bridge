# BetterWill — Known Issues on `main`

**Last reviewed:** 2026-11-30 (America/Chicago)  
**Scope:** Source-level findings affecting `main`, not a record of automated tests executed on this branch.  
**Testing structure:** The `main` branch contains application code and this issue report only; executable tests belong on dedicated `test/*` branches, with permanent history on `Tests`.

| Issue ID | Finding | Status | First found | Next verification |
|---|---|---|---|---|
| **MAIN-001** | Import casing mismatch in `src/App.jsx` | **Open — source inspection; build check pending** | 2026-11-28 | Run `npm run build` on a case-sensitive runner |
| **MAIN-002** | Malformed foreign key in `schema.sql` (`FOREIGN KEY ()`) | **Open — source defect; MySQL execution pending** | 2026-11-28 | Execute schema against a disposable MySQL database |

## MAIN-001 — Dashboard import casing mismatch

- **Evidence:** `src/App.jsx` imports `./pages/dashboard`, but the tracked component filename is `src/pages/Dashboard.jsx` (capital **D**).
- **Expected:** Module imports use the exact filename casing so builds succeed across Windows and Linux.
- **Status:** Source mismatch independently verified on `main` 2026-11-30. Do not claim a failed build without a build log.
- **Next:** Run the build on a case-sensitive system, update the import through normal frontend review, and record a passing retest.

## MAIN-002 — Invalid `Users` foreign key

- **Evidence:** `main/schema.sql` includes an empty constraint name and `FOREIGN KEY () REFERENCES Users ()`. This duplicates the type of DDL issue tracked as DB-001 in the separate `Database` branch.
- **Expected:** The approved schema creates tables successfully in an isolated test database.
- **Status:** Source defect confirmed by inspection 2026-11-30. The exact MySQL error has not been recorded.
- **Next:** Test against disposable MySQL 8.4, reconcile with the latest approved schema, and capture fix/retest evidence.

## Issue management policy

- Keep **only issue documentation**, not test scripts, pytest configuration, JUnit results, cache files, or test suites, on the main development branch.
- Run tests from appropriate `test/*` branches and preserve outcomes in the central [Tests master records](https://github.com/cam-brown0/Giving-Bridge/tree/Tests).
- When a finding is fixed, preserve the history in `Tests/ISSUE_HISTORY.md`; update or remove the entry here once a successful retest confirms closure.
- See [ACTIVE_ISSUES.md](https://github.com/cam-brown0/Giving-Bridge/blob/Tests/ACTIVE_ISSUES.md) for all currently open findings grouped by source branch.
