# Giving-Bridge — Permanent Issue and Bug History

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
| BUG-AUTH-001 | Backend / test/api-auth | whitespace-only first name accepted | Open — needs MySQL CI verification | 2026-11-28 | Additional pytest check, earlier isolated failure, source inspection | Minor / S3 |
| BUG-AUTH-002 | Backend / test/api-auth | whitespace-only last name accepted | Open — needs MySQL CI verification | 2026-11-28 | Additional pytest check, earlier isolated failure, source inspection | Minor / S3 |
| SEC-AUTH-001 | Backend | `org_admin` allowed in public registration | Under investigation — expected role policy undefined | 2026-11-28 | Code review: `UserCreate.role` and `register()` | Undetermined |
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
