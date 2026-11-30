# Database Branch — Known Issues

Last reviewed: 2026-11-30 (America/Chicago)
Branch: `Database`
Scope: `schema.sql` in this branch. These findings are from **static SQL inspection**; no MySQL execution or migration-test results are claimed.

**Branch organization:** This is the only testing-related file on the `Database` development branch. SQL schema testing and future executable test suites belong on a dedicated `test/*` branch when created; permanent issue/test history belongs on [`Tests`](https://github.com/cam-brown0/Giving-Bridge/tree/Tests). These SQL findings are still source observations, not verified MySQL test failures.

| ID | Location | Status | First found | How |
|---|---|---|---|---|
| DB-001 | `schema.sql` > `Users` | Open — syntax defect visible in source; MySQL run pending | 2026-11-28 | Read DDL: empty `CONSTRAINT` name, `FOREIGN KEY ()`, `REFERENCES Users ()` |
| DB-002 | `schema.sql` > `Roles`/`Transactions`/`Wishlist` | Needs MySQL validation | 2026-11-28 | Repeated foreign-key constraint names (`UserID`, `Org`) and schema comparison |

## DB-001 — invalid foreign-key declaration

- **Repro:** Attempt to apply the `Database` branch's `schema.sql` to a disposable MySQL database, recording the line and server error.
- **Expected:** All schema tables create without SQL syntax errors.
- **Source observation:** `Users` contains `CONSTRAINT ``` and `FOREIGN KEY () REFERENCES Users ()`, which is not a valid MySQL foreign-key definition.
- **Status:** Open on code inspection; SQL execution in MySQL pending.
- **Fix suggestion for database owner:** Remove the malformed foreign key or replace with valid columns/target as specified by ER model, then rerun schema creation.

## DB-002 — duplicate constraint names

- **Source observation:** Multiple tables reuse explicit foreign-key names `UserID` and `Org`.
- **Risk:** MySQL/InnoDB enforces foreign-key constraint naming restrictions; the DDL may fail when applied.
- **Status:** Under verification. The exact failure depends on server version, collation, and schema creation order.
- **Next:** Run schema against a disposable MySQL 8.4 service and note any error; coordinate unique, descriptive constraint names with the database owner.

**Branch mismatch:** `Backend/db/schema.sql` is a *different* version from `Database/schema.sql` and includes fixes to several DDL statements. Do not assume the database-branch issues also exist in the Backend schema; compare before merging.

After retesting, record fix commit, outcome, date and CI run details. Keep all historical entries in the central `Tests` branch `ISSUE_HISTORY.md`. Do not use any shared or production database for these experiments.
