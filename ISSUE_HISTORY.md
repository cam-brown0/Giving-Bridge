# BetterWill — Permanent Issue and Bug History

**Central record on branch:** `Tests`
**Created:** 2026-11-28 (America/Chicago)
**Purpose:** Preserve each reported failure/defect and its later status changes, even after the code is fixed and the local branch's `KNOWN_ISSUES.md` is cleaned up.

## Evidence and status conventions

- **Previously reported isolated result**: an earlier local reproduction was described in the team's testing conversation using a disposable SQLite database; this is **not** a verified GitHub Actions/MySQL run.
- **Source-review finding**: detected by inspecting code/asset lists, not by executing a test.
- **Open — needs CI verification**: behavior is evidenced by source and/or preliminary reproduction, but the real environment has not confirmed it.
- **Under investigation**: requirements or reproduction are not yet settled.
- **Not ready / coverage gap**: unfinished features or missing test infrastructure; not automatically a product defect.
- **Verified fixed**: only use with a fix commit AND a successful retest, with evidence links.
- This document is **append-only for history**: keep the original "first discovered" entry; append new dated events when status changes. No GitHub Issues were created as part of this documentation.

## Current register (as of 2026-11-28)

| ID | Branch / feature | Issue / test | Current status | First observed | Discovered how | Proposed severity |
|---|---|---|---|---|---|---|
| BUG-AUTH-001 | Backend / test/api-auth | whitespace-only first name accepted | **Confirmed MySQL CI failure** (2026-11-28) | 2026-11-28 | Additional pytest check, earlier isolated failure, source inspection | Minor / S3 |
| BUG-AUTH-002 | Backend / test/api-auth | whitespace-only last name accepted | **Confirmed MySQL CI failure** (2026-11-28) | 2026-11-28 | Additional pytest check, earlier isolated failure, source inspection | Minor / S3 |
| SEC-AUTH-001 | Backend | `org_admin` allowed in public registration | Under investigation — expected role policy undefined | 2026-11-28 | Code review: `UserCreate.role` and `register()` | Undetermined |
| SEC-AUTH-002 | Backend / test/api-auth | BE-026: correctly signed JWT missing `exp` | **Confirmed failed test on MySQL CI; policy review pending** | 2026-11-28 | JWT decoder review, new negative test | Security policy to confirm |
| FE-001 | Frontend | `/donation-box.png` referenced but absent | Open — browser verification pending | 2026-11-28 | Source and repository-file review | Cosmetic / low |
| FE-002 | Frontend | Donation button has no action yet | Not ready — feature incomplete | 2026-11-28 | Source review of `Dashboard.jsx` | N/A |
| FE-003 | Frontend | Dashboard shows explicitly labeled sample counts | Not ready — mock data | 2026-11-28 | Source review of `Dashboard.jsx` | N/A |
| FE-004 | Frontend | No frontend automated test suite yet | Coverage gap | 2026-11-28 | Repository tree and `package.json` inspection | N/A |
| DB-001 | Database | Malformed `Users` foreign key | Open — static DDL defect, MySQL run pending | 2026-11-28 | SQL review of `Database/schema.sql` | High for schema setup if deployed |
| DB-002 | Database | Repeated foreign key constraint names | Under verification | 2026-11-28 | SQL review of `Database/schema.sql` | Undetermined |
| MAIN-001 | main | Dashboard import casing mismatch | Open — source verified, build verification pending | 2026-11-28 | Code review of `main/src/App.jsx` and filename | Build-blocking when case-sensitive |
| MAIN-002 | main | Malformed `Users` foreign key in main `schema.sql` | Open — static DDL defect, MySQL run pending | 2026-11-28 | SQL review of main schema | High for schema setup if deployed |

## Detailed event log (chronological; append retests below the relevant ID)

### BUG-AUTH-001 — First name with spaces only
- **2026-11-28 — Discovered:** `test_auth_extended.py::test_whitespace_only_first_name_is_rejected` supplied `"first_name": "   "`; expected 422; previous isolated reproduction **reported** 201. Code review showed `Field(min_length=1)` before `payload.first_name.strip()`. **Status:** Open — needs MySQL CI verification.
- **Next action:** Run on the real `test/api-auth` MySQL workflow. Ask backend owner to trim/validate before save. Re-run the case and the full suite. Record GitHub Actions URL, fix commit, retest date.

### BUG-AUTH-002 — Last name with spaces only
- **2026-11-28 — Discovered:** `test_auth_extended.py::test_whitespace_only_last_name_is_rejected` supplied `"last_name": "   "`; expected 422; previous isolated reproduction **reported** 201. Same trim-after-validation mechanism. **Status:** Open — needs MySQL CI verification.
- **Next action:** Verify with MySQL CI; share same root-cause issue as BUG-AUTH-001 if the team prefers; keep separate test IDs and outcomes.

### SEC-AUTH-001 — Public role selection
- **2026-11-28 — Flagged for investigation:** `UserCreate.role` permits `"org_admin"`, and registration persists the requested role. There is no policy decision or executed failing authorization test yet. **Status:** Under investigation.
- **Next action:** Confirm whether approval is required; create a specific expected-result test; escalate severity only if unauthorized privilege is demonstrated.

### FE-001 — Missing login image
- **2026-11-28 — Source finding:** `Frontend/src/pages/Login.jsx` references `/donation-box.png`; it was not present in `Frontend/public/`. **Status:** Open — browser verification pending.
- **Next action:** Reproduce in browser, record screenshot/network request, ask frontend owner to correct image path/asset, retest.

### FE-002 — Donation button
- **2026-11-28 — Source finding:** `Frontend/src/pages/Dashboard.jsx` contains a "Make a Donation" button with no handler/route. **Status:** Not ready, not a failed test.
- **Next action:** Add functional acceptance test after donation workflow is implemented.

### FE-003 — Dashboard sample data
- **2026-11-28 — Source finding:** `Frontend/src/pages/Dashboard.jsx` explicitly identifies sample summary statistics. **Status:** Not ready, not a failed test.
- **Next action:** Test live donation totals when reporting API exists.

### FE-004 — Frontend coverage gap
- **2026-11-28 — Source finding:** No automated frontend test files or test scripts found in `Frontend`. **Status:** Coverage gap.
- **Next action:** Set up frontend test branch, Vitest/React Testing Library or Playwright, and CI.

### DB-001 — Invalid Users foreign key
- **2026-11-28 — Source finding:** `Database/schema.sql` defines an empty foreign-key declaration `FOREIGN KEY () REFERENCES Users ()`. This same malformed pattern is also present in `main/schema.sql` (MAIN-002). **Status:** Open, DB execution pending.
- **Next action:** Execute schema in disposable MySQL 8.4, record exact failure and test environment, coordinate corrected DDL, retest.

### DB-002 — Reused constraint names
- **2026-11-28 — Source finding:** Explicit constraint names `UserID` and `Org` occur across multiple tables in `Database/schema.sql`. **Status:** Under verification.
- **Next action:** Execute schema in disposable MySQL and verify names uniqueness according to server semantics.

### MAIN-001 — Dashboard import case
- **2026-11-28 — Source finding:** `main/src/App.jsx` imports `./pages/dashboard` but file is `src/pages/Dashboard.jsx`. Case-sensitive builds likely fail. The `Frontend` branch already uses `Dashboard` with matching casing. **Status:** Open on main; no build log attached.
- **Next action:** Validate `npm run build` on main, then apply the already-correct import from frontend through normal review.

### MAIN-002 — Invalid main schema
- **2026-11-28 — Source finding:** `main/schema.sql` contains the malformed Users foreign-key stub. **Status:** Open; overlaps DB-001 but affects main separately.
- **Next action:** Verify on isolated MySQL; align the approved schema before merging.

## Future event template

Copy this block under an existing issue for every status change; never delete the original discovery entry:

```text
- YYYY-MM-DD HH:MM TZ — EVENT (test run / confirmed / fix proposed / retest /
  resolved / reopened)
  Branch and commit:
  Test ID and command:
  Environment (DB version, Python/Node version):
  Expected:
  Actual:
  CI run / PR / GitHub Issue:
  Status after event:
  Owner / next action:
```

## Test-run evidence

See [TEST_RUN_HISTORY.md](TEST_RUN_HISTORY.md) for historical totals and whether each run is verified. See [archive/](archive/) for source-code snapshots and the captured workflow.

## 2026-11-28 — Verified CI failures and new test batch

### Verified MySQL retest of BUG-AUTH-001 and BUG-AUTH-002

- **2026-11-28 17:43 CST — Verified:** GitHub Actions [run 46202957910](https://github.com/cam-brown0/Giving-Bridge/actions/runs/46202957910), commit `45ab92bb430fa063df9b7a2553777e2eab52d448`, used Python 3.13, pytest 9.2.0 and disposable MySQL 8.4. **21 tests collected, 19 passed, 2 failed, 1 warning in 3.97s**. The failing assertions were specifically `assert 201 == 422` for both whitespace-only first name (BUG-AUTH-001) and whitespace-only last name (BUG-AUTH-002). Both remain **open/confirmed**, with no verified fix or successful retest.
- The source review and preliminary SQLite reproductions remain as the original discovery history above. This event adds independent CI evidence; it does not overwrite earlier reports.

### SEC-AUTH-002 — JWT expiration requirement (BE-026)

- **2026-11-28 — Test created:** `test/api-auth/tests/test_security.py::test_be_026_token_without_expiration_is_rejected`. Construct a correctly signed JWT with a real account ID but no `exp` claim. Expected result under the **proposed security requirement** is HTTP 401. The current decoder does not explicitly require `exp`. **No verified new-batch CI result yet at the time of this entry; status: pending.** Confirm the requirement with backend owner before labeling it as an exploitable security defect.
- **Evidence:** [test code](https://github.com/cam-brown0/Giving-Bridge/blob/test/api-auth/tests/test_security.py); future run to be added to `TEST_RUN_HISTORY.md`.

### Newly written tests — all initially pending CI verification

- BE-023 — Verify passwords stored as bcrypt hashes, not plaintext.
- BE-024 — Verify two users with equal passwords receive different salted hashes.
- BE-025 — Verify each JWT returns its own `/users/me` identity.
- BE-026 — Verify non-expiring JWTs are rejected (SEC-AUTH-002; proposed requirement).
- BE-027 — Verify login never returns the password or password hash.
- BE-034 — Verify `/health` returns OK while the test database is healthy.
- BE-037 — Verify registration persists the user and its donor role as consistent rows.
- **BE-022 is explicitly excluded**, though the historical SEC-AUTH-001 investigation stays in this register.

### RUN-004: verification of seven new tests (2026-11-28 18:03 CST)

- **GitHub Actions:** [run 46204528627](https://github.com/cam-brown0/Giving-Bridge/actions/runs/46204528627), commit `516a5fc17c344bde44ef2e5f9f123c04a4cbde36`, disposable MySQL 8.4, Python 3.13, pytest 9.2.0. **28 collected, 25 passed, 3 failed, 1 warning in 8.74s.** JUnit XML saved as an Actions artifact.
- **Passed (new):** BE-023, BE-024, BE-025, BE-027, BE-034, BE-037. No defect discovered by these six cases in this CI run.
- **Failed (new):** **BE-026** expected 401 for a correctly signed JWT with no `exp` but received 200 (`assert 200 == 401`). This **confirms failure of the proposed non-expiring-token rejection test**. The team must approve the security requirement before categorizing the behavior as a production defect. **SEC-AUTH-002 remains open for policy review and correction/retest as appropriate.**
- **Still failed:** BUG-AUTH-001 and BUG-AUTH-002 each returned 201 instead of the expected 422. No fix verified.
- **Not run:** BE-022 was deliberately omitted. SEC-AUTH-001 remains a historical investigation only.

### RUN-005 — additional confirmed regression (2026-11-28 approximately 18:05 CST)

- **Evidence:** [GitHub Actions run 46204672156](https://github.com/cam-brown0/Giving-Bridge/actions/runs/46204672156), commit `fbc8bf9e4e8d3fb2c8137ec012edc1844b54a5c6`.
- **Result:** 28 tests: **25 PASS, 3 FAIL, 1 warning** in 8.69 seconds.
- **BUG-AUTH-001 (BE-020):** still failed; observed HTTP 201 versus expected 422. **Status: OPEN/CONFIRMED.**
- **BUG-AUTH-002 (BE-021):** still failed; observed HTTP 201 versus expected 422. **Status: OPEN/CONFIRMED.**
- **SEC-AUTH-002 (BE-026):** still failed; observed HTTP 200 versus expected 401 for a JWT missing `exp`. **Status: FAILED SECURITY-HARDENING TEST / policy acceptance pending.**
- **Next:** Keep original discovery entries; append the fix commit and successful retest before closing anything. Full specifications are in [TEST_REPORTS.md](TEST_REPORTS.md).

## 2026-11-30 — Frontend login testing begins (test/frontend-ui)

- **Branch created:** `test/frontend-ui` from `Frontend`. No production app component was altered to make the tests pass.
- **New coverage:** 12 React login component cases (FE-L01–FE-L12) plus 4 token-storage cases (FE-A01–FE-A04). All 16 pass in [run 46497569599](https://github.com/cam-brown0/Giving-Bridge/actions/runs/46497569599) and the locked-dependency [run 46497779403](https://github.com/cam-brown0/Giving-Bridge/actions/runs/46497779403).
- **FE-004 (coverage gap) updated:** login testing is now implemented and verified, while registration, dashboard and real-browser/integration test coverage remain incomplete. This is a **coverage milestone**, not a product defect.
- **FE-001 remains open:** the login image file referenced by source is missing from the current frontend assets. This unit/component suite does not load assets from a real server; browser verification is still required. No new frontend product defect has been confirmed by the 16 tests.

### TEST-INFRA-FE-001 — Vitest/Vite mismatch (RESOLVED)

- **2026-11-30 ~13:36 CST — Detected:** [run 46497100723](https://github.com/cam-brown0/Giving-Bridge/actions/runs/46497100723) produced `Unknown method: getBuiltins. Expected "fetchModule"` before tests could be collected; initial shell pipeline masked the exit code and made the workflow appear successful. **Observed 0 tests executed**, not an application pass or fail.
- **2026-11-30 — Fixed:** Upgrade to Vitest 5.1.2 (supports Vite 8) and enable `set -o pipefail` so future assertion failures fail CI.
- **2026-11-30 ~13:40 CST — Retested:** 16 passing tests on [run 46497779403](https://github.com/cam-brown0/Giving-Bridge/actions/runs/46497779403). **Status: CLOSED — test infrastructure issue**.

### TEST-INFRA-FE-002 — npm dependency-resolution failure (RESOLVED)

- **2026-11-30 ~13:37–13:38 CST — Detected:** npm install failed with `Cannot read properties of null (reading 'edgesOut')` in [run 46497249242](https://github.com/cam-brown0/Giving-Bridge/actions/runs/46497249242) and [run 46497445386](https://github.com/cam-brown0/Giving-Bridge/actions/runs/46497445386). **No frontend tests were executed**, so this was not a login defect.
- **2026-11-30 — Fixed:** Switch from Vitest 4.1.x to Vitest 5.1.2, generate and commit `package-lock.json` on the testing branch, use `npm ci` in CI.
- **2026-11-30 ~13:40 CST — Retested:** [run 46497779403](https://github.com/cam-brown0/Giving-Bridge/actions/runs/46497779403), 16 passed / 0 failed. **Status: CLOSED — test infrastructure issue**.

**Historical evidence:** [TEST_RUN_HISTORY.md](TEST_RUN_HISTORY.md) tracks these bootstrap runs without confusing setup errors with failed test cases. [TEST_REPORTS.md](TEST_REPORTS.md) lists all FE test case IDs and results.


## 2026-11-30 — Backend development branch cleanup and test preservation

- **Cleanup, not an application fix:** `Backend` branch [commit 444f99f0](https://github.com/cam-brown0/Giving-Bridge/commit/444f99f0db96cdc8d8112b9fe17d7fc1897a5d93) removed compiled Python caches, `tests/test_auth.py`, `tests/conftest.py`, `pytest.ini`, and pytest-only dependencies from the development branch. `tests/KNOWN_ISSUES.md` remains. Application Python source was not modified.
- **Test source preservation verified before removal:** The original `test_auth.py` and `pytest.ini` match files on `test/api-auth` and their central archive. The original `conftest.py` (before its enhanced test-branch version) is archived at `Tests/archive/backend-original/tests/conftest.py`. No historical failure/test source was deleted from the testing archive.
- **Testing branch cleanup:** `test/api-auth` [commit bb18f25d](https://github.com/cam-brown0/Giving-Bridge/commit/bb18f25d073595a8362b483d4a3fd3a086ab0a82) removed 18 inherited `.pyc` files while preserving all 28 runnable tests and CI.
- **Post-cleanup retest (RUN-008):** [GitHub Actions run 46500625916](https://github.com/cam-brown0/Giving-Bridge/actions/runs/46500625916), 2026-11-30 13:56 CST: **25 PASS, 3 FAIL, 1 warning** in 9.47s. No new assertion failures appeared.
- **Existing issues still OPEN:** BUG-AUTH-001 and BUG-AUTH-002 still return HTTP 201 vs expected 422. SEC-AUTH-002 still returns 200 for a non-expiring JWT vs the proposed expected 401; acceptance of that security rule awaits team decision.
- **Main branch issue documentation:** Created `main/KNOWN_ISSUES.md` to document MAIN-001 and MAIN-002 on their affected source branch; no tests were added to main.
- **Organization policy:** [BRANCH_TESTING_STRUCTURE.md](BRANCH_TESTING_STRUCTURE.md) records the branch layout and preservation process.

## 2026-12-03 — Frontend registration, dashboard, and API-client testing milestone

- **New test coverage:** `test/frontend-ui` gained 15 registration cases (FE-R01–FE-R15), 10 dashboard/token-access cases (FE-D01–FE-D10), and 12 API-client/fetch cases (FE-API01–FE-API12). All include detailed inline test descriptions. No production frontend components were edited.
- **Verified passing milestone:** [RUN-010 / GitHub Actions 47167989984](https://github.com/cam-brown0/Giving-Bridge/actions/runs/47167989984), 2026-12-03 ~11:55 CST: **53 PASS / 0 FAIL**, including 37 new cases and all 16 earlier login/token cases.
- **Unresolved product defects:** No new product defect confirmed by these unit/component tests. The previously open frontend FE-001 (missing login illustration) remains open until an actual browser confirms it. FE-002 and FE-003 remain unfinished donation functionality/sample counts, **not failed tests**.
- **New untested requirement:** Native-browser enforcement of registration's eight-character password minimum remains unverified even though the HTML attribute is present. Future Playwright/real-browser case required; this is not an open bug without real-browser evidence.
- **Partial-success scenario tested:** FE-R12 verifies registration succeeds but the automatic follow-up login fails; the current page displays an error and stores no token. Whether a dedicated recovery workflow is required remains a team product decision, **not a confirmed bug**.

### TEST-INFRA-FE-003 — jsdom native minlength simulation mismatch (RESOLVED IN UNIT TEST)

- **First discovery:** 2026-12-03 ~11:53 CST, [incremental run 47167576310](https://github.com/cam-brown0/Giving-Bridge/actions/runs/47167576310): FE-R07 expected a seven-character password to be blocked by native HTML `minLength={8}`. In jsdom, the input reported `validity.tooShort=false`, contrary to actual-browser semantics assumed by the test. 30 tests passed and FE-R07 failed.
- **Subsequent reproduction:** [run 47167649569](https://github.com/cam-brown0/Giving-Bridge/actions/runs/47167649569) (40 PASS / 1 FAIL), [run 47167712664](https://github.com/cam-brown0/Giving-Bridge/actions/runs/47167712664) (52 PASS / 1 FAIL), and [RUN-009 / 47167732997](https://github.com/cam-brown0/Giving-Bridge/actions/runs/47167732997) (52 PASS / 1 FAIL). Same FE-R07 mismatch across expanding suites.
- **Follow-up experiment:** [run 47167864752](https://github.com/cam-brown0/Giving-Bridge/actions/runs/47167864752), 52 PASS / 1 FAIL; although `minlength=8` existed, jsdom dispatched the form submission and the API mock was called twice. This established the simulated environment cannot be used as evidence that the real browser accepts short passwords.
- **Fix/decision:** 2026-12-03 test-only commit [0815e6a7](https://github.com/cam-brown0/Giving-Bridge/commit/0815e6a7393cf2b230d33e57f40082b4d42fc44b): narrowed FE-R07 to assert `minlength=8` is declared and seven-character input is represented, **without pretending a native browser was exercised**. No application code was changed.
- **Retest:** [RUN-010 / 47167989984](https://github.com/cam-brown0/Giving-Bridge/actions/runs/47167989984), **53 PASS / 0 FAIL**. **Status: CLOSED — harness/assumption defect only**; real-browser short-password submission remains NOT TESTED.
- **Classification:** These CI failures were genuine test assertion failures but do not establish a BetterWill application defect. They are archived permanently here and in [TEST_RUN_HISTORY.md](TEST_RUN_HISTORY.md), not in the active product-issue dashboard.


## 2026-12-03 — Working frontend branch synchronization (no new defect)

- **Discovery:** During final source-parity inspection, `test/frontend-ui` had an older `src/App.jsx` and `src/components/Header.jsx` and lacked the new `src/pages/Wishlists.jsx`. These were **branch drift from ongoing development**, not a detected runtime defect.
- **Action:** Copied those three exact current `Frontend` implementation blobs into `test/frontend-ui` while preserving all test files and leaving `Frontend` untouched. See [SNAPSHOT_MANIFEST.md](SNAPSHOT_MANIFEST.md) for SHA evidence.
- **Verification:** [RUN-012 / GitHub Actions 47169321287](https://github.com/cam-brown0/Giving-Bridge/actions/runs/47169321287) at 2026-12-03 ~12:02 CST: **53 frontend tests passed / 0 failed** and `npm run build` succeeded. A preceding [run 47169161428](https://github.com/cam-brown0/Giving-Bridge/actions/runs/47169161428) first verified the test+build combination.
- **Status:** Development-source synchronization complete for those three files. New wishlist route behavior, its image loading and all actual browser/integration flows remain **NOT TESTED** and should be checked in future milestones, not counted as newly found product defects.

## 2026-12-07 — New feature-code re-audit and 58-case test expansion

### New frontend code discovered

- `Frontend` moved beyond the prior wishlist prototype: current source includes `src/pages/CartContext.jsx`, `Checkout.jsx`, `Thankyou.jsx`, `Settings.jsx`, `src/components/NeedCard.jsx` and `NeedCarousel.jsx`, plus updated App, Header, Home, main and Wishlists. The backend application Python code remains identical on `Backend` and `test/api-auth` as of this inspection.
- Synchronized 11 exact source files into `test/frontend-ui` while keeping the development `Frontend` branch unchanged; removed two obsolete testing-branch copies of old `WishlistCard.jsx` and `WishlistSection.jsx` no longer present on `Frontend`.
- Created 39 frontend unit/component/source-contract cases, 14 backend API/authorization/error-path tests, and 5 database DDL/integrity checks. All **58 newly committed cases are NOT YET VERIFIED** by CI. Historical verified counts (53/53 FE PASS and 25/28 BE PASS on 2026-12-03) remain the last verified execution totals.
- New working branch `test/database` holds source-based and disposable MySQL tests. The existing `test/api-auth` workflow includes an independent MySQL job checking out `test/database` because its brand-new standalone workflow has not yet provided a completed job.
- GitHub Actions observed as `queued` on new backend/frontend attempts; the new database workflow [run 47900654408](https://github.com/cam-brown0/Giving-Bridge/actions/runs/47900654408) and a frontend workflow [run 47900756032](https://github.com/cam-brown0/Giving-Bridge/actions/runs/47900756032) ended with **startup_failure**, with no executed test cases. These statuses are infrastructure execution blockers, not evidence of new application bugs.
- An existing open [PR #1 — test/api-auth -> main](https://github.com/cam-brown0/Giving-Bridge/pull/1) is presently marked **mergeable=false / mergeable_state=dirty**. No merge or repair was attempted. Test branches should not be merged wholesale into development branches without reviewing intended QA changes and conflicts.

### FE-005 — Case-sensitive Thank You page import (OPEN: source-confirmed)

- **Discovered:** 2026-12-07, `Frontend`.
- **Expected:** `App.jsx` imports a filename with identical casing.
- **Actual source:** `src/App.jsx` imports `./pages/ThankYou`; tracked file is `src/pages/Thankyou.jsx`. This mismatch is material on case-sensitive Linux and is expected to prevent the Vite production import from resolving. No current December 7 build log is available yet.
- **Test added:** FE-RT01 in `test/frontend-ui/src/tests/RouteContracts.test.js` checks exact-cased resolution without importing the broken App first.
- **Next:** Developer aligns case in application branch, then test `npm run build` plus route contract and real-browser navigation. Do not mark fixed until verified.

### FE-006 — Header links without registered routes (OPEN: source-confirmed)

- **Discovered:** 2026-12-07, `Frontend`.
- **Expected:** Each visible navigation destination resolves to an implemented route or an approved redirect.
- **Actual source:** `Header.jsx` links to `/how-it-works` and `/impact`, while no matching `Route` is defined in `App.jsx`.
- **Test added:** FE-RT02 checks link targets against declared App route paths, expected to expose the missing targets when tests execute.
- **Next:** Implement pages or revise links, then real-browser route test.

### FE-007 — Checkout and thank-you prototype lacks verified transaction (NOT READY)

- **Discovered:** 2026-12-07 source review.
- **Actual:** `Checkout.jsx` displays credit-card-looking inputs, calculates totals, and routes directly to `/thank-you` from a `type="button"` click. It does not call a payment processor, validate those inputs or persist a transaction in the current component. `Thankyou.jsx` also renders a confirmation heading if reached with an empty cart.
- **Tests:** FE-CK01–04 and FE-TY01–03 cover existing UI/cart calculations and route rendering; **do not label these as a verified transaction or payment test**.
- **Disposition:** Major unfinished feature / release acceptance blocker. No real payment credentials should be submitted or tested. Await payment-processing implementation and approval of requirements before end-to-end/negative payment tests.

### FE-008 and FE-009 — Wishlist search and Settings persistence (NOT READY)

- `Wishlists.jsx` exposes `Search needs...`, but no search/filter state or handler; FE-W05 tests only existence/input behavior.
- `Settings.jsx` displays action buttons with no save/update handlers. FE-S01–04 check current section/input and local toggle behavior, not persistence.
- **Next:** Add feature tests when respective teams implement the intended behavior. Do not count these as existing application regressions without approved requirements.

### FE-010 — Shopping cart button accessibility (OPEN: source finding)

- **Discovered:** 2026-12-07, `Header.jsx` icon button has no meaningful accessible name/aria-label; includes an icon and count.
- **Test:** FE-H01–05 cover cart panel mechanics. They intentionally use a scoped selector because the current icon button cannot be selected by a descriptive accessible name.
- **Next:** Correct accessible naming and run keyboard/screen-reader/axe checks. No completed browser audit yet.

**Database follow-up:** New DB-T02/03 explicitly check the malformed empty Users FK and repeated named constraints already recorded as DB-001 and DB-002. DB-T04 will execute the actual Workbench schema in a disposable MySQL service when CI becomes available. No MySQL execution failure has been recorded for the new suite yet, and the developer `Database` branch was not modified.
