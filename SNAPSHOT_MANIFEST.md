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
| `archive/backend-api/tests/KNOWN_ISSUES.md` | `test/api-auth/tests/KNOWN_ISSUES.md` | `618bd178c481daff9cbedc57bbec943ab833ffcf` |
| `archive/frontend/KNOWN_ISSUES.md` | `Frontend/tests/KNOWN_ISSUES.md` | `12b853c400d25f3032d786cc0565a2808f9e84a8` |
| `archive/database/KNOWN_ISSUES.md` | `Database/KNOWN_ISSUES.md` | `e540a5a18ed8eb6d0cb792afb33d65f41696027b` |

## Future snapshots

When tests or bug reports change:
1. Update the live test file and local `KNOWN_ISSUES.md` on the relevant working branch.
2. Update its matching archived copy in `Tests/archive/`, preserving history via Git commits (or add a dated snapshot directory for milestone versions).
3. Append a new event in `ISSUE_HISTORY.md` and a new result in `TEST_RUN_HISTORY.md` with the run link and timestamp.
4. Update this manifest with the **new source SHA and snapshot date**. Never rewrite the discovery date of an existing defect.

Archived GitHub Actions workflow is deliberately under `archive/`, not `.github/workflows/`, so it does not run again merely because it is preserved here.
