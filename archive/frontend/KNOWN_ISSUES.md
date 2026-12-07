# Frontend Testing — Known Issues and Open Checks

Last reviewed: 2026-12-07 (America/Chicago)
Branch: `Frontend`
**Branch organization (2026-11-30):** The `Frontend` development branch stores only this file under `tests/`. The executable frontend tests live on [`test/frontend-ui`](https://github.com/cam-brown0/Giving-Bridge/tree/test/frontend-ui/src/tests); the expanded suite has **53 passing login, token-storage, registration, dashboard and API tests** in [GitHub Actions run 47167989984](https://github.com/cam-brown0/Giving-Bridge/actions/runs/47167989984). The source branch remains open to application development. Source-only FE-001 still needs real-browser confirmation; do not call it a failed component test.

Location: `tests/KNOWN_ISSUES.md` (development branch only; actual tests are on `test/frontend-ui`).

**Latest changes (2026-12-07):** The development branch now includes cart state, need cards/carousels, checkout, confirmation, settings and revised routes. Their executable tests are located only in `test/frontend-ui`. The previous 53-PASS baseline predates these changes; new tests have been committed but their CI results have not yet been verified.

**Status key:** `Open — source verified` = visible in repository source but not yet reproduced in a running browser; `Not ready` = feature is unfinished, not a failed test; `Investigating` = needs defined expected behavior. None of these items has a verified GitHub Actions browser-test failure.

| ID | Area | Status | Found | How discovered |
|---|---|---|---|---|
| FE-001 | Login illustration path | Open — source verified, UI retest pending | 2026-11-28 | Source review of `src/pages/Login.jsx` and repository `public/` tree |
| FE-002 | Donate button | Not ready — implementation incomplete | 2026-11-28 | Source review of `src/pages/Dashboard.jsx` |
| FE-003 | Donation statistics | Not ready — mock data explicitly labeled | 2026-11-28 | Source review of `src/pages/Dashboard.jsx` |
| FE-004 | Frontend automated tests | Coverage gap on development branch only; suite expanded on `test/frontend-ui` | 2026-11-28 | Review of `Frontend` file tree and `package.json` |
| FE-005 | Case-sensitive ThankYou import | **OPEN — exact source mismatch** | 2026-12-07 | `App.jsx` references `./pages/ThankYou`, tracked file is `Thankyou.jsx` |
| FE-006 | Header links without registered routes | **OPEN — exact source mismatch** | 2026-12-07 | `Header.jsx` links to `/how-it-works` and `/impact`, absent in `App.jsx` routes |
| FE-007 | Checkout confirmation without a transaction | **NOT READY / acceptance decision** | 2026-12-07 | `Checkout.jsx` button only navigates to `/thank-you` |
| FE-008 | Wishlist search | **NOT READY** | 2026-12-07 | Search input has no filter/update handler |
| FE-009 | Settings save actions | **NOT READY** | 2026-12-07 | Save Profile, Save Organization and Update Password have no handlers |
| FE-010 | Cart icon accessibility | **OPEN — source accessibility concern** | 2026-12-07 | Header cart toggle lacks accessible text/name; browser/axe check pending |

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

- **Source evidence:** No frontend test suite/test scripts appear in this development branch's current tree or `package.json`; the separate testing branch had 53 verified PASS as of 2026-12-03, and additional tests were added on 2026-12-07 pending CI verification.
- **Status:** Coverage gap, not a failing test.
- **Next:** The dedicated `test/frontend-ui` branch now has 53 passing Vitest/React Testing Library/API-client tests. Add real-browser verification and integration testing next.


## FE-005 — Thank You page case-sensitive import (new)

- **Source:** `Frontend/src/App.jsx` imports `./pages/ThankYou`; the actual filename is `src/pages/Thankyou.jsx` (lowercase `y`). Those are different Linux filenames.
- **Expected:** Import casing matches the tracked filename so production builds and route imports resolve on case-sensitive platforms.
- **Status:** OPEN — source mismatch independently verified 2026-12-07. A new strict route-contract test FE-RT01 was added; await CI before stating it actually failed in GitHub Actions.
- **Next:** Developer corrects import or filename consistently, then re-run `npm run build` and FE-RT01 on `test/frontend-ui`.

## FE-006 — Header navigation links to unregistered routes (new)

- **Source:** `Header.jsx` includes links to `/how-it-works` and `/impact`, but `App.jsx` currently has no matching `Route` entries.
- **Status:** OPEN — exact source mismatch; real-browser navigation behavior not yet measured. FE-RT02 now explicitly tests this contract.
- **Next:** Implement those routes or change links to existing destinations per product decision; confirm in a real browser.

## FE-007 / FE-008 / FE-009 — unfinished features, not payment or persistence test passes

- **Checkout:** `Checkout.jsx` currently calculates display totals and has payment-looking inputs, but `Complete Purchase` only navigates to `/thank-you`. No payment validation, transaction API, or confirmation record was found in the current component. The thank-you page can render with an empty cart. **Never describe a click as verified payment completion.**
- **Wishlist search:** Current `Wishlists.jsx` search input has no filtering handler; test the 22 need cards and cart behavior, but postpone search-result expectations until implemented.
- **Settings:** Save Profile, Save Organization and Update Password have no handlers. The dark-mode control changes its own appearance only; saved preference persistence is not present.
- **Classification:** Incomplete features / acceptance requirements. Test their implemented display behavior now, but do not call a mock checkout a real financial transaction.
- **Next:** Team defines and implements the actual API/persistence flows, then add live integration and security tests.

## FE-010 — Cart toggle lacks accessible name (new)

- **Source:** Cart-toggle `<button>` contains a shopping-cart SVG and count badge but no visible text or accessible label describing its action.
- **Status:** OPEN — source-level accessibility concern; browser/axe and keyboard verification pending.
- **Next:** Add a meaningful accessible name (e.g. `aria-label`), test keyboard/focus and announce cart state appropriately. Check `src/components/Header.jsx` in a real browser.

## Test workflow

When tests are added, document failures here with: test ID, exact steps, expected/actual, severity, link to CI run, date found, owner, fix commit, retest evidence and status. Copy each finding and its follow-up events to the permanent `Tests` branch `ISSUE_HISTORY.md`. Keep historical failures even after resolution.

No application code was changed by creating this file.

## Testing milestone — 2026-12-03

- [Frontend CI run 47167989984](https://github.com/cam-brown0/Giving-Bridge/actions/runs/47167989984): **53 passed, 0 failed**; 37 new test cases cover registration, dashboard, and the API client.
- No new application defect confirmed. FE-001 remains **OPEN, source verified / browser pending**.
- The registration form declares an eight-character password minimum, but a real browser must verify short-password blocking; jsdom could not reliably simulate native `minlength` behavior. This is a pending browser test, not a confirmed bug.
- FE-002 and FE-003 remain unfinished donation functionality/prototype data, **not test failures**.
- The `Frontend` development branch still contains only this `KNOWN_ISSUES.md` as testing-related material; all executable tests and CI setup remain on `test/frontend-ui`.
