# BetterWill — Backend Coverage Measurement

**Measured:** 2026-12-03 on `test/api-auth`, commit `494b38f3410b6dcb608e9f40767a2cc3dff04ed1`.  
**Verified evidence:** [GitHub Actions run 47174030579](https://github.com/cam-brown0/Giving-Bridge/actions/runs/47174030579) with attached `backend-api-pytest-results` artifact containing `backend-coverage.json`, `backend-coverage.xml`, and JUnit XML.

## Method

The GitHub Actions workflow installs pinned `pytest-cov==7.1.0` and runs all 28 tests against **disposable MySQL 8.4**, including the flags `--cov=app --cov-branch --cov-report=term-missing --cov-report=json:test-results/backend-coverage.json`.

The `app/` source tree is the coverage denominator, **not** SQL schema files, Alembic migrations, the `Backend` branch's stale code, or the frontend. The existing three failing pytest assertions do not prevent generation of the coverage reports. The workflow remains red until the existing application/requirements issues are addressed.

## Actual source coverage

- **152 of 166 Python statements executed:** **91.57% statement coverage**.
- **10 of 12 measurable branches traversed:** **83.33% branch coverage**.
- **Combined statement/branch coverage:** **91.01%**, displayed as **91%** by coverage.py.
- **Tests:** 28 collected, **25 PASS / 3 FAIL**, all three previously documented in `Tests/ACTIVE_ISSUES.md`.

| App source file | Statements executed / total | Line coverage | Missing statement lines | Coverage follow-up |
|---|---:|---:|---|---|
| `app/config.py` | 12/12 | 100% | — | Settings import executes; add explicit invalid/missing configuration tests |
| `app/database.py` | 8/12 | 66.67% | 12–16 (4 executable lines) | Test original `get_db()` lifecycle (overridden by test fixtures) |
| `app/dependencies.py` | 19/24 | 79.17% | 33–38 (5 lines) | `require_role()` must be tested with allowed/forbidden roles; 6/8 branches covered |
| `app/main.py` | 15/15 | 100% | — | Smoke endpoints execute; real CORS/browser interactions still untested |
| `app/models/user.py` | 19/19 | 100% | — | ORM class import/execution is not evidence that the separate SQL schema/migrations work |
| `app/routers/auth.py` | 29/32 | 90.63% | 34–36 | Simulate concurrent duplicate registration / `IntegrityError` rollback branch |
| `app/routers/users.py` | 8/8 | 100% | — | Expand permission cases and authorization integration |
| `app/schemas/user.py` | 22/22 | 100% | — | Two whitespace-only name tests still FAIL, despite full statement coverage |
| `app/services/security.py` | 19/21 | 90.48% | 16–17 | Exercise `verify_password` with malformed bcrypt hashes, ensure safe rejection |

The `app/models/__init__.py` has one executed statement; several other `__init__.py` files contain no executable statements. They are not meaningful targets for new test cases.

### Why coverage is not the same as correctness

- **100% source execution is not a PASS certificate.** Validation code is covered yet two actual test cases fail for whitespace-only names. A JWT without `exp` also passes validation against a proposed, not-yet-approved security requirement.
- **Coverage is only for `app/`.** `Database/schema.sql`, `main/schema.sql`, Alembic migration execution, direct production-network behavior, and the unfinished donation API are outside this measurement.
- **Branch coverage is 83.33%, not 100%.** The terminal table shows `Branch=12, BrPart=0`; `BrPart` means *partial* branches, not all missing branches. The JSON source of truth records **2 missing branches**, located in `app/dependencies.py`.

## Next backend test priorities

1. Role gate `require_role`: allowed role, forbidden role/HTTP 403, malformed/missing role policy after team clarification.
2. `get_db` session creation, yield, and closure in a disposable database; tests currently override this dependency.
3. Race-condition handling in `register` (`IntegrityError` -> rollback -> HTTP 409) using controlled transaction/stub; do not mutate shared databases.
4. Invalid stored password hash triggering `ValueError`; reject safely without exposing internals.
5. Resolve and retest existing BE-020, BE-021 and proposed BE-026 acceptance criteria; distinguish failing assertion from policy approval.
6. Add separate MySQL DDL/migration integration testing for `Database`/Alembic code (not part of the `app/` coverage percentage).

## Reproduce locally

Use a throwaway MySQL `charity_test` database **only**; the fixtures drop/recreate tables.

```bash
python -m pip install -r requirements.txt
python -m pytest -v -ra --cov=app --cov-branch --cov-report=term-missing --cov-report=json:test-results/backend-coverage.json tests/
```

Test failures leave a nonzero exit code while retaining the coverage report. The permanent high-level summary and links live at `Tests/CODE_COVERAGE_REPORT.md`.
