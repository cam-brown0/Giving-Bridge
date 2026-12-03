# Frontend Testing — Known Issues and Open Checks

Last reviewed: 2026-12-03 (America/Chicago)
Branch: `test/frontend-ui` (created from `Frontend`; application code is unchanged)
Location: `tests/KNOWN_ISSUES.md`. The frontend suite now includes login, token storage, registration, dashboard, and API utility tests (53 total).

**Status key:** `Open — source verified` = visible in repository source but not yet reproduced in a running browser; `Not ready` = feature is unfinished, not a failed test; `Investigating` = needs defined expected behavior. None of these items has a verified GitHub Actions browser-test failure.

| ID | Area | Status | Found | How discovered |
|---|---|---|---|---|
| FE-001 | Login illustration path | Open — source verified, UI retest pending | 2026-11-28 | Source review of `src/pages/Login.jsx` and repository `public/` tree |
| FE-002 | Donate button | Not ready — implementation incomplete | 2026-11-28 | Source review of `src/pages/Dashboard.jsx` |
| FE-003 | Donation statistics | Not ready — mock data explicitly labeled | 2026-11-28 | Source review of `src/pages/Dashboard.jsx` |
| FE-004 | Frontend test coverage beyond login | Coverage gap — **53 component/API tests completed**; real browser, integration and other features remain | 2026-11-28 | Verified 53-test frontend CI on 2026-12-03 |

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

## FE-004 — 53 component/API tests complete; browser/integration gaps remain

- **Current evidence:** The separate `test/frontend-ui` branch contains `src/tests/Login.test.jsx` (12 tests) and `src/tests/auth.test.js` (4 tests), executed with Vitest 5 and React Testing Library in GitHub Actions.
- **Verified result:** **53 passed / 0 failed** in [run 47167989984](https://github.com/cam-brown0/Giving-Bridge/actions/runs/47167989984), using Node.js 22 and `npm ci` with a committed lockfile, 2026-11-30.
- **Status:** Login, token storage, registration, dashboard, and API utility component/unit coverage has passed. Real browser, end-to-end, live-backend integration, and donation workflow remain untested, **not failed tests**.
- **Next:** Next add actual browser and full integration tests as features mature. Sync developer updates from `Frontend` into `test/frontend-ui` without overwriting teammates' code.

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

## Frontend registration/dashboard/API milestone — 2026-12-03

- **Run:** [GitHub Actions 47167989984](https://github.com/cam-brown0/Giving-Bridge/actions/runs/47167989984), **53 passing / 0 failing** across 5 test files, including 37 new cases (FE-R01–FE-R15, FE-D01–FE-D10, FE-API01–FE-API12). The prior 16 login/token cases also passed.
- **New confirmed application defects:** **none** from this component/API-unit milestone.
- **Current scope:** registration validates form requirements and sequential registration/login, the dashboard verifies token and profile access plus logout, and the API client verifies JSON/authorization/error behavior through a mocked fetch boundary.
- **Still requires actual browser confirmation:** native password minimum-length enforcement (FE-R07), image loading (FE-001), responsive display and end-to-end flow. FE-R07 verifies the declared `minlength=8` in code, not Chrome/Firefox execution.
- **Feature scope still incomplete:** donation button and prototype figures (FE-002 and FE-003), wishlist workflows and API integration. Do not label unfinished feature code as confirmed bugs.

### Historical test-harness issue — FE-R07 (RESOLVED FOR UNIT SUITE)

- **2026-12-03:** Early integration of the 37 new tests showed **52 pass / 1 fail** on [run 47167732997](https://github.com/cam-brown0/Giving-Bridge/actions/runs/47167732997). FE-R07 expected jsdom to reject a seven-character password by the browser's `minlength` constraint; jsdom did not produce `validity.tooShort` and allowed submission. The source component did declare `minLength={8}`.
- **Resolution:** The component unit test was corrected to verify the declared boundary without relying on jsdom to emulate browser constraint validation. In [run 47167989984](https://github.com/cam-brown0/Giving-Bridge/actions/runs/47167989984) **all 53 tests passed**. A real-browser boundary test remains needed. This is a **test-environment mismatch, not proof of a user-facing application defect**.
- **Test files contain inline notes**, and the permanent [Tests test-run history](https://github.com/cam-brown0/Giving-Bridge/blob/Tests/TEST_RUN_HISTORY.md) keeps the failed attempt rather than hiding it.
