# Testing Snapshot Manifest

**Initial snapshot:** 2026-11-28 (America/Chicago)  
**Last archive refresh:** 2026-12-07 (America/Chicago)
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
| `archive/backend-api/workflows/api-tests.yml` | `test/api-auth/.github/workflows/api-tests.yml` | `190bb6d7aa81a8637e2115147fab4f5dd8163b7d` |
| `archive/backend-api/requirements.txt` | `test/api-auth/requirements.txt` | `9802ee443a94f4141bfda7615b87e98403bfac7f` |
| `archive/backend-api/tests/COVERAGE_GUIDE.md` | `test/api-auth/tests/COVERAGE_GUIDE.md` | `5676d78ad2de03d87c10043e57a43b165d5a4b43` |
| `archive/backend-api/tests/KNOWN_ISSUES.md` | `test/api-auth/tests/KNOWN_ISSUES.md` | `a816839e8d1dcb744bb893f7d6fe4145d05ccfdd` |
| `archive/frontend/KNOWN_ISSUES.md` | `Frontend/tests/KNOWN_ISSUES.md` | `e40ce60cc3e45366ead3788fa2ce718358362c72` |
| `archive/database/KNOWN_ISSUES.md` | `Database/KNOWN_ISSUES.md` | `94da6c8837c860d85afaf60c34a6390954e20d1c` |

## Frontend suite — verified 2026-11-30 and expanded 2026-12-03

The first 16 frontend test cases were verified on 2026-11-30. The suite was expanded to 53 passing cases on 2026-12-03. All archived source files match the current active test-branch blobs; changed docs and CI workflow snapshots were refreshed after the new [53-PASS run 47167989984](https://github.com/cam-brown0/Giving-Bridge/actions/runs/47167989984). The `Frontend` implementation branch remains free of executable testing code.

| Archived path on Tests | Original branch and path | Git blob SHA |
|---|---|---|
| `archive/frontend/src/tests/Login.test.jsx` | `test/frontend-ui/src/tests/Login.test.jsx` | `3ddd73716e4d3b6ea7fc5a2878220d59acce373d` |
| `archive/frontend/src/tests/auth.test.js` | `test/frontend-ui/src/tests/auth.test.js` | `658989315a95f4482f5b48227beedc6942ca6c73` |
| `archive/frontend/src/tests/setup.js` | `test/frontend-ui/src/tests/setup.js` | `e9915f557bc6c491c86e5e00ac91f0a0367b0060` |
| `archive/frontend/tests/FRONTEND_TEST_GUIDE.md` | `test/frontend-ui/tests/FRONTEND_TEST_GUIDE.md` | `567d59906411e1201bd91039be21ca21beacf66d` |
| `archive/frontend/tests/KNOWN_ISSUES.md` | `test/frontend-ui/tests/KNOWN_ISSUES.md` | `70c21ec2fef4163be40da6d55e5796d96e2f5622` |
| `archive/frontend/vite.config.js` | `test/frontend-ui/vite.config.js` | `03cfd956e26f84ad2c4be6c29d28e3cbd9125f4f` |
| `archive/frontend/package.json` | `test/frontend-ui/package.json` | `d4af5d7fee3cefd14040fa2e25beab75d330174a` |
| `archive/frontend/package-lock.json` | `test/frontend-ui/package-lock.json` | `e7412ce8e4512224ae31d1d01c95a39514ade4ae` |
| `archive/frontend/workflows/frontend-tests.yml` | `test/frontend-ui/.github/workflows/frontend-tests.yml` | `ea8f4b72aa4bbfa8d39ef0ed5bbce02db3cde702` |
| `archive/frontend/src/tests/Register.test.jsx` | `test/frontend-ui/src/tests/Register.test.jsx` | `d39365f7d37fbaf3bf0c7f7133acaf1edd114b21` |
| `archive/frontend/src/tests/Dashboard.test.jsx` | `test/frontend-ui/src/tests/Dashboard.test.jsx` | `38096dd8a312790b9fc72ccf2e4c82b67e7f8cce` |
| `archive/frontend/src/tests/api.test.js` | `test/frontend-ui/src/tests/api.test.js` | `ebdd6c55732f5eabfb05608d3eefa1ecb4251c84` |

## Development-branch cleanup snapshots — 2026-11-30

These preserve source content **before removal from development branches** and the current branch-level issue documents after the cleanup.

| Archived path on `Tests` | Original source / time | Exact Git blob SHA |
|---|---|---|
| `archive/backend-original/tests/conftest.py` | `Backend/tests/conftest.py` **before cleanup** (active `test/api-auth` uses an enhanced fixture) | `fcb4c175149f8dbb968e2566e1e0c2fddb3a03e0` |
| `archive/known-issues/Backend.md` | `Backend/tests/KNOWN_ISSUES.md` on 2026-11-30, including RUN-008 | `a06cea3463fc6a1b3e25a8d60b518361908cab2d` |
| `archive/known-issues/main.md` | `main/KNOWN_ISSUES.md` on 2026-11-30 | `dfcdbac167551aeee25737e4115b49ac4a95134a` |

**Already preserved as matching copies in the main archive:** original `Backend/tests/test_auth.py` (`67d51263a9e544cec9bc1756566c60a45ac996e5`) and original `Backend/pytest.ini` (`7ad9b239bbe8ef698d801b957d1c9243286b996e`). The current active enhanced `conftest.py` and all 28 backend cases remain on `test/api-auth`.

**Cleanup history:** [BRANCH_TESTING_STRUCTURE.md](BRANCH_TESTING_STRUCTURE.md) includes the precise commits and file movements. Python `.pyc` cache files were intentionally discarded; they are not source code and are recreated automatically.

## 2026-12-03 — Frontend development-source synchronization

To keep the working test branch current during development, the following **application source files** were copied from `Frontend` to `test/frontend-ui`, where they can be exercised without changing their originals:

| File synchronized from `Frontend` | Git blob SHA |
|---|---|
| `src/App.jsx` | `9cc71b88dba78003e0f474eba6c564011a11c66e` |
| `src/components/Header.jsx` | `ab363f6f26fed2e71f039c280f3670e91451e339` |
| `src/pages/Wishlists.jsx` | `b5986f77feea0c53e73be4f514a99a2cb71508d8` |

These application files are **not extra archived QA source files** on `Tests`; they live on the runnable test branch. The [source-sync and production build verification](https://github.com/cam-brown0/Giving-Bridge/actions/runs/47169321287) confirmed all **53 frontend tests passed** and `npm run build` succeeded. The new wishlist functionality itself is **not** functionally tested yet.

## 2026-12-03 — Coverage report files and tools

**Source-of-truth summary:** [CODE_COVERAGE_REPORT.md](CODE_COVERAGE_REPORT.md), measured from [Backend coverage run 47174030579](https://github.com/cam-brown0/Giving-Bridge/actions/runs/47174030579) and [Frontend coverage run 47174370528](https://github.com/cam-brown0/Giving-Bridge/actions/runs/47174370528).

- Backend coverage instrumentation: `pytest-cov==7.1.0`, reports `backend-coverage.json` and `backend-coverage.xml`. The backend test branch's current requirements, workflow and coverage guide are archived above.
- Frontend V8 coverage provider: `@vitest/coverage-v8==5.1.2`, pinned `package-lock.json`, `vite.config.js` and CI workflow are archived above. JSON/LCOV/HTML are attached to each run.
- CI coverage artifacts are retained for 90 days. Exact measured percentages, source gap descriptions, and links are kept in `CODE_COVERAGE_REPORT.md` permanently; raw artifacts can be downloaded from the cited runs during retention.

## December 7 — Full QA suite expansion and new Database testing branch

The current working test source files have been archived using **matching Git blob IDs** across branches. Tests were committed but CI execution was still queued or startup-failed at verification time; these are **source snapshots, not passing-test evidence**.

| Archived path on `Tests` | Source branch / path | Exact matching Git blob |
|---|---|---|
| `archive/frontend/src/tests/CartCheckout.test.jsx` | `test/frontend-ui/src/tests/CartCheckout.test.jsx` | `08a0103471d17981372c6a6d6c7e812cc5b85bb3` |
| `archive/frontend/src/tests/WishlistNeed.test.jsx` | `test/frontend-ui/src/tests/WishlistNeed.test.jsx` | `c2797cfeacff1206fe8d3855efbfbbf549340ec6` |
| `archive/frontend/src/tests/HeaderHomeSettings.test.jsx` | `test/frontend-ui/src/tests/HeaderHomeSettings.test.jsx` | `40b9b8fe92a64132d74adc7cc13e1fa1f7973b80` |
| `archive/frontend/src/tests/RouteContracts.test.js` | `test/frontend-ui/src/tests/RouteContracts.test.js` | `491a5ebe1223749d47ca862b6b78fe68da26af38` |
| `archive/backend-api/tests/test_coverage_paths.py` | `test/api-auth/tests/test_coverage_paths.py` | `7a7cd5c18e421645f3d0d4a4508157483e63ef7d` |
| `archive/database/tests/test_schema.py` | `test/database/tests/test_schema.py` | `48e82217f9956e752478700402ce028967af8cf4` |
| `archive/database/workflows/database-schema-tests.yml` | `test/database/.github/workflows/database-schema-tests.yml` | `121833b02889828387857a04af001a98bc7575c9` |
| `archive/database/schema.sql` | `Database/schema.sql` | `012a14082b16852d38d04ed950c5e2f8fbaecce9` |

**Frontend source synchronized onto testing branch only:** current App, Header, main, Home, Wishlists, NeedCard, NeedCarousel, CartContext, Checkout, Thankyou and Settings. The outdated WishlistCard and WishlistSection modules were removed from the **testing branch**, mirroring current `Frontend`. The development `Frontend` branch was not changed except for its permitted `tests/KNOWN_ISSUES.md`.

**Backend source parity:** all `app/` and `alembic/` Python code was already identical across `Backend` and `test/api-auth` at the 2026-12-07 re-audit.

**Database:** `test/database` uses the identical Workbench `schema.sql` from `Database`, plus five test cases. An independent MySQL test job was attached to the existing `test/api-auth` workflow for an additional execution route.

**CI evidence caveat:** see [TEST_RUN_HISTORY.md](TEST_RUN_HISTORY.md) and [TEST_REPORTS.md](TEST_REPORTS.md) for queued/startup-failed attempts and 58 case specifications. Do not label these source copies "passed" until completed runs exist.

## Future snapshots

When tests or bug reports change:
1. Update the live test file and local `KNOWN_ISSUES.md` on the relevant working branch.
2. Update its matching archived copy in `Tests/archive/`, preserving history via Git commits (or add a dated snapshot directory for milestone versions).
3. Append a new event in `ISSUE_HISTORY.md` and a new result in `TEST_RUN_HISTORY.md` with the run link and timestamp.
4. Update this manifest with the **new source SHA and snapshot date**. Never rewrite the discovery date of an existing defect.

Archived GitHub Actions workflow is deliberately under `archive/`, not `.github/workflows/`, so it does not run again merely because it is preserved here.
