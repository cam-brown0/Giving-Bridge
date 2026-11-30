# Frontend Testing — Known Issues and Open Checks

Last reviewed: 2026-11-30 (America/Chicago)
Branch: `Frontend`
**Branch organization (2026-11-30):** The `Frontend` development branch stores only this file under `tests/`. The executable frontend tests live on [`test/frontend-ui`](https://github.com/cam-brown0/Giving-Bridge/tree/test/frontend-ui/src/tests); the completed first batch had **16 passing login/token-storage tests** in [GitHub Actions run 46497779403](https://github.com/cam-brown0/Giving-Bridge/actions/runs/46497779403). The source branch remains open to application development. Source-only FE-001 still needs real-browser confirmation; do not call it a failed component test.

Location: `tests/KNOWN_ISSUES.md` (development branch only; actual tests are on `test/frontend-ui`).

**Status key:** `Open — source verified` = visible in repository source but not yet reproduced in a running browser; `Not ready` = feature is unfinished, not a failed test; `Investigating` = needs defined expected behavior. None of these items has a verified GitHub Actions browser-test failure.

| ID | Area | Status | Found | How discovered |
|---|---|---|---|---|
| FE-001 | Login illustration path | Open — source verified, UI retest pending | 2026-11-28 | Source review of `src/pages/Login.jsx` and repository `public/` tree |
| FE-002 | Donate button | Not ready — implementation incomplete | 2026-11-28 | Source review of `src/pages/Dashboard.jsx` |
| FE-003 | Donation statistics | Not ready — mock data explicitly labeled | 2026-11-28 | Source review of `src/pages/Dashboard.jsx` |
| FE-004 | Frontend automated tests | Coverage gap on development branch only; 16 login/token tests on test branch | 2026-11-28 | Review of `Frontend` file tree and `package.json` |

## FE-001 — login illustration is missing

- **Steps to verify:** Run the frontend, open the login page, inspect whether the donation-box image loads, and check the browser network panel for `/donation-box.png`.
- **Expected:** The login page displays its intended illustration without a broken image request.
- **Source evidence:** `src/pages/Login.jsx` requests `/donation-box.png`; the `public/` folder does not contain that file.
- **Status:** Open — likely missing asset, browser verification not completed. Suggested severity: low / cosmetic.
- **Next:** Confirm actual browser behavior, then ask the frontend developer to add the intended image or update the path; retest.

## FE-002 — dashboard donation button not wired

- **Source evidence:** `src/pages/Dashboard.jsx` renders a "Make a Donation" button without an `onClick` handler or route.
- **Status:** Not ready (feature implementation still in progress), NOT a failed test.
- **Next:** When the donation workflow is ready, test that the button navigates or invokes the correct behavior.

## FE-003 — dashboard donation totals are sample values

- **Source evidence:** `Dashboard.jsx` displays fixed counts and explicitly labels them "Sample data".
- **Status:** Not ready for data-accuracy testing. Do not report this prototype state as a bug without agreement on acceptance criteria.
- **Next:** Test real counts once the backend reporting endpoint and UI integration exist.

## FE-004 — frontend automated coverage not yet established

- **Source evidence:** No frontend test suite/test scripts appear in this development branch's current tree or `package.json`; the separate testing branch now has 16 passing tests.
- **Status:** Coverage gap, not a failing test.
- **Next:** The dedicated `test/frontend-ui` branch is now created and running Vitest/React Testing Library CI. Expand coverage to registration and dashboard; consider real-browser testing later.

## Test workflow

When tests are added, document failures here with: test ID, exact steps, expected/actual, severity, link to CI run, date found, owner, fix commit, retest evidence and status. Copy each finding and its follow-up events to the permanent `Tests` branch `ISSUE_HISTORY.md`. Keep historical failures even after resolution.

No application code was changed by creating this file.
