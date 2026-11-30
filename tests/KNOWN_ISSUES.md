# Frontend Testing — Known Issues and Open Checks

Last reviewed: 2026-11-30 (America/Chicago)
Branch: `test/frontend-ui` (created from `Frontend`; application code is unchanged)
Location: `tests/KNOWN_ISSUES.md`. The first login/component and token-storage tests now exist on this testing branch.

**Status key:** `Open — source verified` = visible in repository source but not yet reproduced in a running browser; `Not ready` = feature is unfinished, not a failed test; `Investigating` = needs defined expected behavior. None of these items has a verified GitHub Actions browser-test failure.

| ID | Area | Status | Found | How discovered |
|---|---|---|---|---|
| FE-001 | Login illustration path | Open — source verified, UI retest pending | 2026-11-28 | Source review of `src/pages/Login.jsx` and repository `public/` tree |
| FE-002 | Donate button | Not ready — implementation incomplete | 2026-11-28 | Source review of `src/pages/Dashboard.jsx` |
| FE-003 | Donation statistics | Not ready — mock data explicitly labeled | 2026-11-28 | Source review of `src/pages/Dashboard.jsx` |
| FE-004 | Frontend test coverage beyond login | Coverage gap — **login milestone completed**; other features remain untested | 2026-11-28 | Frontend tree review; 16 login/token tests verified on 2026-11-30 |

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

## FE-004 — login milestone complete; other frontend tests still needed

- **Current evidence:** The separate `test/frontend-ui` branch contains `src/tests/Login.test.jsx` (12 tests) and `src/tests/auth.test.js` (4 tests), executed with Vitest 5 and React Testing Library in GitHub Actions.
- **Verified result:** **16 passed / 0 failed** in [run 46497779403](https://github.com/cam-brown0/Giving-Bridge/actions/runs/46497779403), using Node.js 22 and `npm ci` with a committed lockfile, 2026-11-30.
- **Status:** Login and token utility coverage has begun and passed; registration, dashboard, and full browser/end-to-end coverage are still gaps, **not failed tests**.
- **Next:** Expand tests when ready. Bring updates from the `Frontend` development branch into `test/frontend-ui` without overwriting teammates' code.

## Test workflow

When tests are added, document failures here with: test ID, exact steps, expected/actual, severity, link to CI run, date found, owner, fix commit, retest evidence and status. Copy each finding and its follow-up events to the permanent `Tests` branch `ISSUE_HISTORY.md`. Keep historical failures even after resolution.

No application code was changed by creating this file.

## Frontend login test execution — 2026-11-30

- **Automated test cases:** FE-L01–FE-L12 (login component), FE-A01–FE-A04 (token storage), **16 total**. All have descriptive comments and are listed in [FRONTEND_TEST_GUIDE.md](FRONTEND_TEST_GUIDE.md).
- **Confirmed successful CI:** [run 46497779403](https://github.com/cam-brown0/Giving-Bridge/actions/runs/46497779403), 16 PASS / 0 FAIL, 2 test files, Node.js 22, locked dependencies via `npm ci`.
- **No new application defects** were found by these unit/component tests.
- **Limitations:** API responses are mocked and DOM behavior runs in jsdom. FE-001 (image file absent from source) still needs a real browser check before calling it a verified UI failure. No integration, screenshot, accessibility audit, or real-server tests have been executed.

### Historical frontend testing infrastructure incidents (resolved)

- **TEST-INFRA-FE-001 (2026-11-30):** An initial [CI run 46497100723](https://github.com/cam-brown0/Giving-Bridge/actions/runs/46497100723) did not collect tests because Vitest 4.0.0 was incompatible with Vite 8 (`Unknown method: getBuiltins. Expected "fetchModule"`). A shell pipeline initially hid the failing exit code. **Resolved:** use Vitest 5.1.2 and `set -o pipefail`; 16 tests executed and passed.
- **TEST-INFRA-FE-002 (2026-11-30):** Intermediate [run 46497249242](https://github.com/cam-brown0/Giving-Bridge/actions/runs/46497249242) and [run 46497445386](https://github.com/cam-brown0/Giving-Bridge/actions/runs/46497445386) failed during `npm install` with npm's `edgesOut` dependency-resolution error; **no application tests ran**. **Resolved:** Vitest 5.1.2, regenerated/committed lockfile, and `npm ci`. The stable run above passes.
- Both were **test-environment setup problems, not product bugs**. Preserve these events in central history, but do not include them in the active product-issue dashboard.
