# BetterWill — Measured Code Coverage & Testing Gaps

**Measurement date:** December 3, 2026 (America/Chicago)  
**Coverage scope:** Executable code on `test/api-auth` (FastAPI) and `test/frontend-ui` (React).  
**Source branches:** `Backend`, `Frontend` and `Database` remain development-only, with `KNOWN_ISSUES.md` as their only test-related file.  
**Evidence:** [Backend coverage run 47174030579](https://github.com/cam-brown0/Giving-Bridge/actions/runs/47174030579) | [Frontend coverage run 47174370528](https://github.com/cam-brown0/Giving-Bridge/actions/runs/47174370528). Each run includes a downloadable GitHub Actions coverage artifact.  
**Status:** **Actual measurements**, not estimates based on the number of passing tests. Each GitHub Actions run used disposable/test-only infrastructure.

## Summary

| Metric | Backend (`app/` Python) | Frontend (`src/**/*.js,jsx` excluding test files) |
|---|---:|---:|
| Executable statements covered | **152 / 166 (91.57%)** | **80 / 105 (76.19%)** |
| Instrumented lines covered | 152 / 166 statements | **76 / 101 (75.24%)** |
| Branches covered | **10 / 12 (83.33%)** | **42 / 48 (87.50%)** |
| Functions covered | Not separately measured | **21 / 39 (53.84%)** |
| Combined coverage.py weighted measure | **91.01%** (terminal shows 91%) | Not a frontend metric |
| CI tests | **25 PASS / 3 FAIL**, 28 total | **53 PASS / 0 FAIL**, 53 total |
| Build | Not part of this measurement | Production Vite build PASS |

**Do not average these two percentages**: Python and JS instrument coverage differently. Frontend "101 lines" means **instrumented executable lines**, not all physical JSX source lines. The Python combined score is a weighted line/branch score, while the frontend reported line score is distinct from its statement and function percentages.

### Backend module coverage

Measured with `pytest-cov==7.1.0`, `--cov=app --cov-branch`, Python 3.13 and isolated MySQL 8.4. The three existing failing tests still execute, and the coverage JSON/XML reports are generated even when pytest exits nonzero.

| Python module | Covered / executable statements | Statement / line % | Missing executable lines | What to test next |
|---|---:|---:|---|---|
| `app/config.py` | 12 / 12 | **100%** | — | Invalid or missing environment settings; 100% here largely reflects configuration import |
| `app/database.py` | 8 / 12 | **66.67%** | 12–16 | Original `get_db` session yield and cleanup; tests currently override dependency |
| `app/dependencies.py` | 19 / 24 | **79.17%** | 33–38 | `require_role` allows authorized role and rejects unauthorized with HTTP 403; **2 of its 8 instrumented branches remain uncovered** |
| `app/main.py` | 15 / 15 | **100%** | — | Real CORS/browser and service-failure behavior not established by import/health execution |
| `app/models/user.py` | 19 / 19 | **100%** | — | Schema/migration integrity and concurrent updates are not proven by ORM class execution |
| `app/routers/auth.py` | 29 / 32 | **90.63%** | 34–36 | Duplicate signup race / `IntegrityError` handling, rollback and HTTP 409 |
| `app/routers/users.py` | 8 / 8 | **100%** | — | Expanded access-control integration scenarios |
| `app/schemas/user.py` | 22 / 22 | **100%** | — | Whitespace-only name validation tests currently fail **despite full statement coverage** |
| `app/services/security.py` | 19 / 21 | **90.48%** | 16–17 | Malformed stored bcrypt hash triggers `ValueError`, safe login failure |

Small `__init__.py` modules have no executable code (or only an import) and are not separate actionable testing priorities. [Backend exact source/test guide](https://github.com/cam-brown0/Giving-Bridge/blob/test/api-auth/tests/COVERAGE_GUIDE.md).

**Backend evidence and open issues:** [MySQL coverage run](https://github.com/cam-brown0/Giving-Bridge/actions/runs/47174030579) collected all 28 tests and ended **25 PASS / 3 FAIL**. The open failures are BE-020/BUG-AUTH-001, BE-021/BUG-AUTH-002 and BE-026/SEC-AUTH-002 (the last is a proposed JWT expiration policy requiring team approval). Passing source coverage does **not** override these failures.

### Frontend coverage by folder

Vitest 5.1.2, V8 coverage provider 5.1.2 and `npm ci` with committed lockfile. Includes **all** application JS/JSX files (even modules no test imports), while excluding `src/tests/`.

| Source area | Line coverage | Branch coverage | Function coverage |
|---|---:|---:|---:|
| `src/` core / entry | **92%** | 100% | 87.5% |
| `src/pages/` | **83.60%** | 81.81% | 68.42% |
| `src/components/` | **13.33%** | 50% | 8.33% |
| **All included frontend source** | **75.24%** | **87.50%** | **53.84%** |

A displayed 100% branch value for a file that has **zero instrumented branches** means "no branches to measure"; it is not proof that its behavior is verified.

### Frontend file-by-file coverage

| JS / JSX source | Instrumented lines covered | Line % | What the gap means |
|---|---:|---:|---|
| `src/pages/Login.jsx` | 21/21 | **100%** | Still needs real-browser input validation, assets, routing and live API |
| `src/pages/Register.jsx` | 16/16 | **100%** | Still needs actual-browser 7-character password enforcement and live registration→login integration |
| `src/pages/Dashboard.jsx` | 14/14 | **100%** | Still needs real browser/data accuracy and implemented donation flow |
| `src/api.js` | 17/17 | **100%** | Fetch mocked; needs real CORS/HTTP/credential integration |
| `src/auth.js` | 6/6 | **100%** | Storage helpers tested; full browser/session and security review pending |
| `src/components/FormInput.jsx` | 2/2 | **100%** | Basic React input component exercised through registration tests |
| `src/pages/Wishlists.jsx` | 0/9 | **0%** | **Highest-priority missing feature coverage:** filtering, category reset, card display, image alt text; search/detail action unfinished |
| `src/pages/Home.jsx` | 0/1 | **0%** | No home/landing-page render smoke test |
| `src/components/Header.jsx` | 0/2 | **0%** | Nav-links, selected states and keyboard navigation untested |
| `src/App.jsx` | 0/1 | **0%** | No actual route-tree render test; production build still passes |
| `src/main.jsx` | 0/1 | **0%** | Entry/bootstrap not executed in unit tests |
| `src/components/Stats.jsx` | 0/3 | **0%** | Display and any dynamic behavior untested |
| `src/components/WishlistCard.jsx` | 0/2 | **0%** | Progress and goal handling untested |
| `src/components/CTASection.jsx` | 0/1 | **0%** | Not rendered in test |
| `src/components/Footer.jsx` | 0/1 | **0%** | Not rendered in test |
| `src/components/Hero.jsx` | 0/1 | **0%** | Not rendered in test |
| `src/components/LoginForm.jsx` | 0/1 | **0%** | Not rendered in test; confirm whether still used |
| `src/components/StorySection.jsx` | 0/1 | **0%** | Not rendered in test |
| `src/components/WishlistSection.jsx` | 0/1 | **0%** | Not rendered in test |

`src/components/AuthCard.jsx` and `src/components/InputField.jsx` are **currently empty** and have zero executable lines; their terminal table may show "0%" but this is **N/A**, not an actionable uncovered behavior.

**Frontend source note:** The tests' full 53-PASS and production build verification precedes the coverage instrumentation. The reproducible coverage run [47174370528](https://github.com/cam-brown0/Giving-Bridge/actions/runs/47174370528) also passed all 53 and built successfully.

## Testing work still missing — priority sequence

| Priority | Testing work | New coverage and critical behavior targeted | Readiness |
|---|---|---|---|
| 1 | **Wishlist tests** on `test/frontend-ui` | `Wishlists.jsx` 0%: all six categories, filters and reset, correct card content, accessibility; avoid treating unfinished search/detail button as bugs | **Ready for existing filtering/UI** |
| 2 | **Homepage and reusable component tests** | `Home`, `Header`, `Hero`, `Stats`, `WishlistSection/Card`, `CTASection`, `Footer` currently 0%; verify render, props/progress and nav links | **Ready for current UI** |
| 3 | **Routing and real-browser checks** | `App.jsx` 0%, `main.jsx` 0%; browser routes, login image, native minlength behavior, keyboard accessibility and responsive layouts | **Ready for initial test harness** |
| 4 | **Backend authorization and exception paths** | `require_role` 0 executed lines in nested checker, true/false role gate; duplicate-register `IntegrityError`, get_db session lifecycle, malformed bcrypt hash | **Ready on isolated MySQL / mocks** |
| 5 | **Database DDL and migrations** | `Database/schema.sql`, `main/schema.sql` and Alembic migrations were **not included in either coverage measurement**. Run creation, FK integrity, rollback/migration smoke tests on disposable MySQL. Existing source findings DB-001/DB-002/MAIN-002 need execution evidence | **Ready for separate database testing branch** |
| 6 | **Live integration + end-to-end** | Frontend↔backend register/login/user flows, CORS, expiry, signed JWT, real browser session handling | **Ready for partial workflow setup** |
| 7 | **Wishlist/donation transactions** | Data persistence, amounts, role authorization, duplicate/concurrent actions, payment failure/retry, accurate impact totals | **Awaiting feature implementation and approval of expected behavior** |

**Quality gates:** Avoid imposing a single percentage cutoff immediately. Prioritize all critical user journeys, exercise missing branches and fail on meaningful regressions. A possible target is **85%+ frontend line coverage**, with risk-based branch coverage and all critical authentication/integration scenarios executed, but a high percentage alone is not a release signoff.

## What is intentionally outside these percentages

- **SQL and migrations:** `Database/schema.sql`, `main/schema.sql`, `alembic/versions/*`. Statement coverage tools for Python/JS do not measure raw DDL execution correctness.
- **Static assets and CSS:** Image load failures, accessibility, responsive styling, broken links and CSS compatibility need browser/build and accessibility checks.
- **Real services:** Component tests mock backend requests; API-helper tests mock fetch. Neither proves production deployment/security or end-to-end data flow.
- **Unfinished features:** Search, wishlist detail/donation buttons, payment, actual dashboard totals remain NOT TESTED where implementation is incomplete.

## Reproducing and maintaining this baseline

**Backend (isolated MySQL only):** `python -m pytest -v --cov=app --cov-branch --cov-report=term-missing --cov-report=json:test-results/backend-coverage.json tests/` (fixtures drop/recreate the disposable `charity_test` tables).

**Frontend:** `npm ci && npm run test:coverage && npm run build` on `test/frontend-ui`.

Coverage reports attach to every relevant CI run; [backend coverage evidence](https://github.com/cam-brown0/Giving-Bridge/actions/runs/47174030579) and [frontend coverage evidence](https://github.com/cam-brown0/Giving-Bridge/actions/runs/47174370528) contain source-level JSON/XML or JSON/LCOV/HTML respectively. Artifacts have **90-day retention**, so this permanent Markdown summary records the measured snapshot and its test-source context.

**Historical note:** This document is a snapshot of source coverage at the listed commits. It must be regenerated and the coverage numbers updated after meaningful code/test changes. Keep prior measurements in [TEST_RUN_HISTORY.md](TEST_RUN_HISTORY.md); do not overwrite historical failed tests, unresolved issues, or old baseline evidence.

## December 7 update — Source changed; new coverage not measured

**Do not interpret the December 3 frontend 75.24% line score as current coverage of the December 7 code.** The `Frontend` branch now contains new cart/checkout/thank-you/settings and NeedCard/NeedCarousel code and updated App/Header/Home/Wishlists files. These were synchronized to `test/frontend-ui` on December 7; the denominator and behavior changed.

- **Frontend:** Added 39 new tests (cart/context, checkout UI, thank-you route UI, 22 need cards, homepage/header/settings, exact file imports and route contracts). The working `test/frontend-ui` branch now has 92 test definitions. The last **verified** frontend coverage report remains RUN-014 from December 3; the current 92-case results and revised coverage percentages are **NOT VERIFIED** because new GitHub Actions attempts are queued or have ended in startup_failure without jobs.
- **Backend:** Added 14 cases on `test/api-auth` covering `require_role`, real `get_db` generator lifecycle, duplicate-registration integrity rollback, malformed password-hash handling, malformed JWT subjects, orphan role FK and CORS. The working backend suite now has 42 test definitions. The last verified Python coverage report remains RUN-013; updated coverage not yet measured.
- **Database:** New separate `test/database` branch has 5 SQL schema tests, including a disposable MySQL import and named-FK checks. The new workflow has not produced a running test job. Raw schema correctness remains outside the December 3 Python/JS percentages.
- **Expected frontend test failures once execution is possible:** FE-RT01 checks `App.jsx` imports `./pages/ThankYou` when the filename is `Thankyou.jsx`; FE-RT02 checks `/how-it-works` and `/impact` links with no corresponding route. These are source-confirmed issues, not yet observed test-run failures.
- **Other material unimplemented behavior:** The checkout button navigates to `/thank-you` without charging or validating card details; the search input does not filter; settings buttons do not save. The new unit tests intentionally distinguish their available UI behavior from real integration/payment success.

**Follow-up coverage priorities:** First run current CI, correct any test-harness failures without hiding real product findings, then regenerate line/branch/function reports and update this document. Keep this old measured snapshot explicitly dated rather than overwriting it with fabricated current percentages. See [December 7 case definitions](TEST_REPORTS.md) and [CI attempt history](TEST_RUN_HISTORY.md).

