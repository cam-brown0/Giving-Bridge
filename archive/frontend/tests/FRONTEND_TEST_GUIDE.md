# BetterWill — Frontend Login Test Guide

**Working branch:** `test/frontend-ui` (created from `Frontend`)  
**Scope:** Login page component + token-storage utilities only.  
**Status:** **VERIFIED — all 16 frontend login/token tests PASS** in [GitHub Actions run 46497779403](https://github.com/cam-brown0/Giving-Bridge/actions/runs/46497779403), 2026-11-30.  
**No live backend is required:** API responses are simulated in component tests.

## Files and what they do

- `src/tests/Login.test.jsx`: 12 thoroughly commented React Testing Library tests (FE-L01–FE-L12).
- `src/tests/auth.test.js`: 4 tests for actual browser token storage (FE-A01–FE-A04).
- `src/tests/setup.js`: extra DOM assertion matchers.
- `vite.config.js`: Vitest jsdom configuration.
- `.github/workflows/frontend-tests.yml`: automated CI execution on test/frontend-ui and relevant PRs.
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

## First verified outcome

- **2026-11-30:** 12 login form tests and 4 token storage tests, **16 PASS, 0 FAIL** on [run 46497779403](https://github.com/cam-brown0/Giving-Bridge/actions/runs/46497779403).
- **Important limitation:** No actual backend communication or real browser rendering occurs in these tests; the API is mocked and the UI runs in jsdom.
- **Previous CI bootstrap failures** were dependency/tool setup problems and are preserved in this branch's `KNOWN_ISSUES.md` and the central `Tests/TEST_RUN_HISTORY.md`; no login application defect was confirmed.
