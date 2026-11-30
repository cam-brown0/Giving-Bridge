# Original Backend testing files (pre-cleanup snapshot)

**Source branch:** `Backend` prior to the 2026-11-30 cleanup.
**Purpose:** Preserve the original test setup without leaving test code inside the development branch.

| Original Backend file | Where it is now | Exact source Git blob |
|---|---|---|
| `tests/test_auth.py` | [`test/api-auth/tests/test_auth.py`](https://github.com/cam-brown0/Giving-Bridge/blob/test/api-auth/tests/test_auth.py) and [central archive](../backend-api/tests/test_auth.py) | `67d51263a9e544cec9bc1756566c60a45ac996e5` |
| `tests/conftest.py` | **Original** preserved [here](tests/conftest.py). The active test branch uses an enhanced version with an extra `db_session` fixture: [test/api-auth](https://github.com/cam-brown0/Giving-Bridge/blob/test/api-auth/tests/conftest.py) | `fcb4c175149f8dbb968e2566e1e0c2fddb3a03e0` |
| `pytest.ini` | [`test/api-auth/pytest.ini`](https://github.com/cam-brown0/Giving-Bridge/blob/test/api-auth/pytest.ini) and [central archive](../backend-api/pytest.ini) | `7ad9b239bbe8ef698d801b957d1c9243286b996e` |

All original testing source/configuration is preserved either as an exact matching working copy or as an archived historical version. The generated Python `.pyc` caches are not original source and do not need to be archived.

The **authoritative runnable backend tests** are on `test/api-auth`. The `Tests` branch holds historical snapshots, reports, and issue records. The development `Backend` branch keeps only `tests/KNOWN_ISSUES.md` for QA-related documentation.
