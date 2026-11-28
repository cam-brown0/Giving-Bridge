# Frontend Testing — Known Issues and Open Checks

Last reviewed: 2026-11-28 (America/Chicago)
Branch: `Frontend`
Location: `tests/KNOWN_ISSUES.md` (placeholder for the frontend automated test suite, which has not yet been added).

**Status key:** `Open — source verified` = visible in repository source but not yet reproduced in a running browser; `Not ready` = feature is unfinished, not a failed test; `Investigating` = needs defined expected behavior. None of these items has a verified GitHub Actions browser-test failure.

| ID | Area | Status | Found | How discovered |
|---|---|---|---|---|
| FE-001 | Login illustration path | Open — source verified, UI retest pending | 2026-11-28 | Source review of `src/pages/Login.jsx` and repository `public/` tree |
| FE-002 | Donate button | Not ready — implementation incomplete | 2026-11-28 | Source review of `src/pages/Dashboard.jsx` |
| FE-003 | Donation statistics | Not ready — mock data explicitly labeled | 2026-11-28 | Source review of `src/pages/Dashboard.jsx` |
| FE-004 | Frontend automated tests | Coverage gap — tests not yet created | 2026-11-28 | Review of `Frontend` file tree and `package.json` |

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

- **Source evidence:** No frontend test suite/test scripts appear in this branch's current tree or `package.json`.
- **Status:** Coverage gap, not a failing test.
- **Next:** Create a dedicated frontend testing branch from `Frontend`; add Vitest/React Testing Library tests (or Playwright tests) and GitHub Actions when selected.

## Test workflow

When tests are added, document failures here with: test ID, exact steps, expected/actual, severity, link to CI run, date found, owner, fix commit, retest evidence and status. Copy each finding and its follow-up events to the permanent `Tests` branch `ISSUE_HISTORY.md`. Keep historical failures even after resolution.

No application code was changed by creating this file.
