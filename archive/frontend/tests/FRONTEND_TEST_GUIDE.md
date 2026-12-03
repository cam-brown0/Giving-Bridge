# BetterWill — Frontend Component and API Test Guide

**Working branch:** `test/frontend-ui` (created from `Frontend`)  
**Scope:** Login, registration, dashboard, authentication-token utilities, and API HTTP client.  
**Status:** **VERIFIED — 53 automated frontend tests PASS, 0 FAIL** in [GitHub Actions run 47167989984](https://github.com/cam-brown0/Giving-Bridge/actions/runs/47167989984), 2026-12-03.  
**No live backend is required:** API responses are simulated in component tests.

## Files and what they do

- `src/tests/Login.test.jsx`: 12 thoroughly commented React Testing Library tests (FE-L01–FE-L12).
- `src/tests/Register.test.jsx`: 15 registration component cases (FE-R01–FE-R15).
- `src/tests/Dashboard.test.jsx`: 10 authenticated dashboard/logout cases (FE-D01–FE-D10).
- `src/tests/api.test.js`: 12 real API-helper tests mocking only fetch (FE-API01–FE-API12).
- `src/tests/auth.test.js`: 4 tests for actual browser token storage (FE-A01–FE-A04).
- `src/tests/setup.js`: extra DOM assertion matchers.
- `vite.config.js`: Vitest jsdom configuration.
- `.github/workflows/frontend-tests.yml`: runs all 53 frontend tests **and a production Vite build smoke check** on test/frontend-ui and relevant PRs.
- `tests/KNOWN_ISSUES.md`: pending defects or failures specific to the frontend testing branch.

## Login test cases

| ID | What it verifies | Intended result |
|---|---|---|
| FE-L01 | Login fields, required controls, remember checkbox and Sign Up link | All accessible and correctly labeled |
| FE-L02 | Show/Hide password control | Toggles `password` ↔ `text` |
| FE-L03 | Missing email | Browser prevents request |
| FE-L04 | Missing password | Browser prevents request |
| FE-L05 | Malformed email | Browser prevents request |
| FE-L06 | Valid mocked credentials | POST to `/auth/login`, save token, navigate to dashboard |
| FE-L07 | Remember me selected | `saveToken` receives true |
| FE-L08 | Incorrect credentials | Error shown; no token stored |
| FE-L09 | Backend-unreachable simulated error | Friendly error shown; no token stored |
| FE-L10 | In-flight login request | Submit disabled and duplicate click blocked |
| FE-L11 | Retry after login failure | Second success navigates and stores token |
| FE-L12 | Sign Up navigation | Routes to /register |
| FE-A01 | Default login storage | Token saved in sessionStorage |
| FE-A02 | Remembered login storage | Token saved in localStorage |
| FE-A03 | Switching Remember me preference | Old token removed |
| FE-A04 | Clear token | Both storage locations emptied |

## Running tests

The frontend test dependencies are explicitly declared in `package.json`. In a checkout with Node.js 22:

```bash
npm ci
npm test
```

GitHub Actions installs dependencies reproducibly with `npm ci` from the committed lockfile, then runs the tests automatically when the branch is updated. The browser environment is **jsdom**, not Chrome/Firefox. These are unit/component tests, not a visual layout or full end-to-end test.

## Recording issues and future changes

- Run tests in GitHub Actions and record the exact passing/failing cases, time, source commit, and URL.
- Update this branch's `tests/KNOWN_ISSUES.md` for new unresolved findings.
- Copy test files to the central `Tests/archive/frontend/` folder.
- Append CI outcomes to `Tests/TEST_RUN_HISTORY.md`, defects to `Tests/ISSUE_HISTORY.md`, and update `Tests/TEST_REPORTS.md` and `Tests/ACTIVE_ISSUES.md`.
- **Do not mark source-only findings as browser-verified defects.** FE-001 (missing login image) remains pending actual browser verification.
- When frontend developers make changes, merge or rebase `Frontend` into `test/frontend-ui` carefully, rerun the suite and update documentation. Never overwrite their feature code to make a test pass.

## Original login milestone — 2026-11-30

- **2026-11-30:** 12 login form tests and 4 token storage tests, **16 PASS, 0 FAIL** on [run 46497779403](https://github.com/cam-brown0/Giving-Bridge/actions/runs/46497779403).
- **Important limitation:** No actual backend communication or real browser rendering occurs in these tests; the API is mocked and the UI runs in jsdom.
- **Previous CI bootstrap failures** were dependency/tool setup problems and are preserved in this branch's `KNOWN_ISSUES.md` and the central `Tests/TEST_RUN_HISTORY.md`; no login application defect was confirmed.

## Registration, dashboard and API tests (added 2026-12-03)

**Working branch:** `test/frontend-ui`. **All 37 new cases passed** in [CI run 47167989984](https://github.com/cam-brown0/Giving-Bridge/actions/runs/47167989984). The 16 earlier login/token tests also passed, for **53 total / 0 failed / 5 test files**.

| ID | What the test checks | CI |
|---|---|---|
| FE-R01 | Registration form accessibility and required fields | PASS |
| FE-R02 | Missing first name prevents submit | PASS |
| FE-R03 | Missing last name prevents submit | PASS |
| FE-R04 | Missing email prevents submit | PASS |
| FE-R05 | Malformed email prevents submit | PASS |
| FE-R06 | Missing password prevents submit | PASS |
| FE-R07 | Eight-character HTML password minimum is declared; browser enforcement unverified | PASS |
| FE-R08 | Eight-character password accepted in mocked registration flow | PASS |
| FE-R09 | Register donor then login and save token (call order and payload) | PASS |
| FE-R10 | Duplicate email 409 displays error; login not called | PASS |
| FE-R11 | Network-unreachable registration error | PASS |
| FE-R12 | Registration succeeds but automatic login fails | PASS |
| FE-R13 | Disable submit while registration request pending | PASS |
| FE-R14 | Clear earlier error on successful retry | PASS |
| FE-R15 | Navigate to login from registration | PASS |
| FE-D01 | Missing token redirects without API call | PASS |
| FE-D02 | Correct token passed to GET /users/me | PASS |
| FE-D03 | Loading state while profile request pending | PASS |
| FE-D04 | Displays returned user name and email | PASS |
| FE-D05 | Unauthorized profile clears token and redirects | PASS |
| FE-D06 | Network failure clears token and redirects | PASS |
| FE-D07 | Logout clears credentials and navigates | PASS |
| FE-D08 | Dashboard labels prototype statistics as Sample data | PASS |
| FE-D09 | HTML-like name safely displayed as text | PASS |
| FE-D10 | No previous user's profile survives a fresh mount | PASS |
| FE-API01 | Default GET URL, method, headers and response | PASS |
| FE-API02 | POST JSON body and Content-Type header | PASS |
| FE-API03 | Bearer token on authorized GET | PASS |
| FE-API04 | Bearer and JSON headers together | PASS |
| FE-API05 | Parsed successful JSON returned unchanged | PASS |
| FE-API06 | 401 detail and status forwarded | PASS |
| FE-API07 | Multiple FastAPI 422 validation messages formatted | PASS |
| FE-API08 | Generic fallback for errors without detail | PASS |
| FE-API09 | Fetch/network failure translated into clear message | PASS |
| FE-API10 | Empty successful JSON yields null | PASS |
| FE-API11 | Invalid JSON error response still preserves status | PASS |
| FE-API12 | Validation detail missing location handled safely | PASS |

### Boundaries and limits

- The registration and dashboard suites render actual React components inside `jsdom`, while **mocking** the API and token helper. These tests do not prove requests reach the live backend.
- The API helper suite executes the **real** `src/api.js` and replaces only global `fetch`. This checks request formatting and response/error handling, not real HTTP or CORS.
- **FE-R07:** jsdom does not reliably enforce native HTML `minlength` validation on submission. An initial test expected native blocking and failed in CI because jsdom dispatched the submit. The corrected test verifies the actual eight-character `minlength` declaration only. **Real-browser seven-character blocking is still unverified**, not an established application bug.
- `Register.jsx` performs two calls, register and then automatic login. FE-R12 documents the case where registration succeeds but automatic login fails; the current page displays an error. Reconciliation/UX for partial success may need team requirements, but this is **not** a confirmed defect.
- Donate-button behavior and sample donation figures are **unfinished features**, so these tests inspect presence/labeling only—not live donation functionality or count accuracy.
- Future layers: actual Chromium/Firefox/WebKit browser checks, real backend integration, wishlist flow, accessibility, responsive layout, and donation payment simulation. Do not mark these as passing or failed until implemented and executed.


## Synchronization and build verification — 2026-12-03

- As development continued, `Frontend/src/App.jsx`, `Frontend/src/components/Header.jsx`, and the newer `Frontend/src/pages/Wishlists.jsx` diverged from the testing branch. Their current source content was copied to `test/frontend-ui` **without changing the development branch**.
- GitHub Actions now runs `npm run build` after all 53 tests. The [post-sync CI run 47169161428](https://github.com/cam-brown0/Giving-Bridge/actions/runs/47169161428) passed **53/53 tests** and built the current frontend successfully.
- This smoke build validates route imports and bundling; it does NOT verify the new wishlist page's filtering, search behavior, images or navigation in an actual browser. Those remain future cases.
- Testing-only dependencies are tracked in this branch's own `package.json`/`package-lock.json` so the developers' install is not altered.

## Measured frontend line, branch and function coverage — 2026-12-03

**Verified measurement:** [GitHub Actions run 47174370528](https://github.com/cam-brown0/Giving-Bridge/actions/runs/47174370528), commit `3475a33f5443ae9bc4429afa5f2088e883d76d3a`. The workflow now runs `npm run test:coverage` and `npm run build`, using a pinned `@vitest/coverage-v8@5.1.2` provider installed through **npm ci** and a committed lockfile. It archives text output, `coverage-final.json`, `coverage-summary.json`, LCOV, and the browsable HTML coverage report.

| Metric (all `src/**/*.js` and `src/**/*.jsx`, excluding tests) | Actual |
|---|---:|
| Lines executed | **76 / 101 = 75.24%** |
| Statements executed | **80 / 105 = 76.19%** |
| Branches covered | **42 / 48 = 87.50%** |
| Functions executed | **21 / 39 = 53.84%** |
| Automated tests | **53 PASS / 0 FAIL** |
| Production frontend build | **PASS** |

| Area / file | Instrumented line coverage |
|---|---:|
| Pages as a group | **83.60%** |
| `pages/Login.jsx` | 21/21 = 100% |
| `pages/Register.jsx` | 16/16 = 100% |
| `pages/Dashboard.jsx` | 14/14 = 100% |
| `pages/Home.jsx` | 0/1 = 0% |
| `pages/Wishlists.jsx` | 0/9 = 0% |
| Reusable `components/` as a group | **13.33%** |
| `components/FormInput.jsx` | 2/2 = 100% |
| `components/Header.jsx` | 0/2 = 0% |
| `components/Stats.jsx` | 0/3 = 0% |
| `components/WishlistCard.jsx` | 0/2 = 0% |
| `components/Hero.jsx`, `Footer.jsx`, `CTASection.jsx`, `LoginForm.jsx`, `StorySection.jsx`, `WishlistSection.jsx` | 0/1 each = 0% |
| Root `src/` group | **92%** |
| `api.js` | 17/17 = 100% |
| `auth.js` | 6/6 = 100% |
| `App.jsx` and `main.jsx` | 0/1 each = 0% |

**Empty files:** `components/AuthCard.jsx` and `components/InputField.jsx` currently contain no executable lines, so their displayed 0% in the terminal table is **not an actionable missing-code percentage**. Confirm whether they are intentional placeholders before introducing tests.

**Coverage does NOT equal behavioral correctness:** The 100%-executed registration component has not been checked for native `minlength` enforcement in a real browser, and its backend requests were mocked. The production build succeeds but does not execute/render routes in tests. JSX rendering may consolidate multiple physical source lines into one instrumented executable line. CSS, images, full browser interactions and database SQL are not included.

### Highest-value frontend additions

1. `Wishlists.jsx`: initial six organizations/cards; all categories; selection and reset to All; category correctness, image alt text, and category-specific empty state. **Search** and "View Wishlist" action are currently unfinished; define expected behavior before making these acceptance tests fail.
2. `Header.jsx` and `App.jsx`: real route rendering, nav-link targets, active styles, login/register navigation and link accessibility. Routes like `/impact` and `/how-it-works` are linked but not implemented by `App.jsx`; investigate intended roadmap rather than automatically label as bugs.
3. `Home.jsx`, `Hero`, `Stats`, `WishlistSection`, `WishlistCard`, `CTASection`, `StorySection`, `Footer`: render/smoke checks, card values/progress bars and content, and keyboard/accessible controls.
4. Actual browser testing of registration's seven-character password input, login illustration image and navigation; use Playwright or comparable browser-based tooling.
5. Real `Frontend`↔`Backend` API integration using disposable data, then donation scenarios once the application implements those features.

### Reproduce and inspect

```bash
npm ci
npm run test:coverage
npm run build
```

Open `test-results/coverage/lcov-report/index.html` after test execution to see per-file highlighted lines. The CI artifact preserves the raw JSON/LCOV/HTML snapshot for the run. The central [coverage report](https://github.com/cam-brown0/Giving-Bridge/blob/Tests/CODE_COVERAGE_REPORT.md) retains an interpretable long-lived summary.
