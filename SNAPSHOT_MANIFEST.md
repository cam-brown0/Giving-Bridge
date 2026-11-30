# Testing Snapshot Manifest

**Snapshot date:** 2026-11-28 (America/Chicago)
**Central branch:** `Tests`
**Source project:** `cam-brown0/Giving-Bridge`

These are **copied snapshots for reference/history**, not a live synchronized branch and not necessarily a directly runnable checkout. The executable work remains in `test/api-auth` or the corresponding feature branch.

| Archived path in `Tests` | Original branch / path | Git blob SHA at snapshot |
|---|---|---|
| `archive/backend-api/tests/test_auth_extended.py` | `test/api-auth/tests/test_auth_extended.py` | `d9027f44229cabf1c146a08d64293dd67597b9eb` |
| `archive/backend-api/tests/test_auth.py` | `test/api-auth/tests/test_auth.py` | `67d51263a9e544cec9bc1756566c60a45ac996e5` |
| `archive/backend-api/tests/test_security.py` | `test/api-auth/tests/test_security.py` | `6faf652eab38f36e8fbf1785b4c4de6cfa3c6cef` |
| `archive/backend-api/tests/test_database.py` | `test/api-auth/tests/test_database.py` | `6b41642746a85961040381a2d4450248d41122de` |
| `archive/backend-api/tests/conftest.py` | `test/api-auth/tests/conftest.py` | `f9da460da9224a6043f850cadeb66beeeb8a4677` |
| `archive/backend-api/pytest.ini` | `test/api-auth/pytest.ini` | `7ad9b239bbe8ef698d801b957d1c9243286b996e` |
| `archive/backend-api/workflows/api-tests.yml` | `test/api-auth/.github/workflows/api-tests.yml` | `31dc0aea6263698fae4ebdab3470070d3cd5d52b` |
| `archive/backend-api/tests/KNOWN_ISSUES.md` | `test/api-auth/tests/KNOWN_ISSUES.md` | `a816839e8d1dcb744bb893f7d6fe4145d05ccfdd` |
| `archive/frontend/KNOWN_ISSUES.md` | `Frontend/tests/KNOWN_ISSUES.md` | `12b853c400d25f3032d786cc0565a2808f9e84a8` |
| `archive/database/KNOWN_ISSUES.md` | `Database/KNOWN_ISSUES.md` | `e540a5a18ed8eb6d0cb792afb33d65f41696027b` |

## Frontend login suite — verified 2026-11-30

The following source files were copied byte-for-byte after the first verified 16-test pass and CI setup corrections. The `Frontend` implementation branch is unchanged. Confirmed [run 46497779403](https://github.com/cam-brown0/Giving-Bridge/actions/runs/46497779403): 16 passed, 0 failed.

| Archived path on Tests | Original branch and path | Git blob SHA |
|---|---|---|
| `archive/frontend/src/tests/Login.test.jsx` | `test/frontend-ui/src/tests/Login.test.jsx` | `3ddd73716e4d3b6ea7fc5a2878220d59acce373d` |
| `archive/frontend/src/tests/auth.test.js` | `test/frontend-ui/src/tests/auth.test.js` | `658989315a95f4482f5b48227beedc6942ca6c73` |
| `archive/frontend/src/tests/setup.js` | `test/frontend-ui/src/tests/setup.js` | `e9915f557bc6c491c86e5e00ac91f0a0367b0060` |
| `archive/frontend/tests/FRONTEND_TEST_GUIDE.md` | `test/frontend-ui/tests/FRONTEND_TEST_GUIDE.md` | `0844376dd6956bd7ff79b1015e3bc822a3607207` |
| `archive/frontend/tests/KNOWN_ISSUES.md` | `test/frontend-ui/tests/KNOWN_ISSUES.md` | `45632b40d7b03ba80b634606281c7b0661e05e3b` |
| `archive/frontend/vite.config.js` | `test/frontend-ui/vite.config.js` | `93fed6caa653d41a7cfc825a52f30968963f0c87` |
| `archive/frontend/package.json` | `test/frontend-ui/package.json` | `1ea7ed4b3e1feabe7954510fdbcfdb6dff383356` |
| `archive/frontend/package-lock.json` | `test/frontend-ui/package-lock.json` | `5f6cc2717ddcad7a903f18d9b189413c83a303c2` |
| `archive/frontend/workflows/frontend-tests.yml` | `test/frontend-ui/.github/workflows/frontend-tests.yml` | `905fa6e600189095095aac1f8a8d703954b776f4` |

## Future snapshots

When tests or bug reports change:
1. Update the live test file and local `KNOWN_ISSUES.md` on the relevant working branch.
2. Update its matching archived copy in `Tests/archive/`, preserving history via Git commits (or add a dated snapshot directory for milestone versions).
3. Append a new event in `ISSUE_HISTORY.md` and a new result in `TEST_RUN_HISTORY.md` with the run link and timestamp.
4. Update this manifest with the **new source SHA and snapshot date**. Never rewrite the discovery date of an existing defect.

Archived GitHub Actions workflow is deliberately under `archive/`, not `.github/workflows/`, so it does not run again merely because it is preserved here.
