"""
BetterWill Database schema QA — isolated MySQL 8.4, source Database/schema.sql.

DB-T01–DB-T05 test the real Workbench DDL, not SQLAlchemy's separate Users
ORM metadata. Every execution runs only against a disposable GitHub Actions
MySQL service database. Never point this suite at an existing/shared schema.

IMPORTANT: Known DB-001 / DB-002 defects are intentionally asserted as
failures. CI must stay red until the SQL implementation is corrected.
"""
import os
import re
from pathlib import Path

import pymysql
import pytest

SOURCE = Path(__file__).resolve().parents[1] / "schema.sql"
DDL = SOURCE.read_text(encoding="utf-8")
EXPECTED_TABLES = ("Users", "Organziations", "Roles", "Transactions", "Wishlist")


def test_db_t01_schema_declares_expected_project_tables():
    """Static contract: original file still declares its five current tables."""
    for table in EXPECTED_TABLES:
        assert re.search(rf"CREATE\s+TABLE\s+IF\s+NOT\s+EXISTS\s+`{table}`", DDL, re.I), table


def test_db_t02_no_blank_fk_constraint_or_empty_column_list():
    """DB-001: empty FOREIGN KEY () / CONSTRAINT `` must never ship."""
    assert not re.search(r"CONSTRAINT\s+``", DDL, re.I), "DB-001: blank constraint identifier"
    assert not re.search(r"FOREIGN\s+KEY\s*\(\s*\)", DDL, re.I), "DB-001: empty FK column list"


def test_db_t03_foreign_key_constraint_identifiers_are_unique():
    """DB-002: MySQL FK names must not be reused across schema tables."""
    names = re.findall(r"CONSTRAINT\s+`([^\`]*)`", DDL, re.I)
    assert len(names) == len(set(names)), f"DB-002: repeated names {names}"


def test_db_t04_ddl_builds_from_scratch_on_disposable_mysql():
    """
    Run actual DDL, preserving MySQL parser errors instead of guessing.
    The schema contains Workbench SET commands plus CREATE TABLE statements;
    no user data exists on the CI service.
    """
    conn = pymysql.connect(
        host=os.environ.get("QA_MYSQL_HOST", "127.0.0.1"),
        port=int(os.environ.get("QA_MYSQL_PORT", "3306")),
        user=os.environ.get("QA_MYSQL_USER", "qa_user"),
        password=os.environ.get("QA_MYSQL_PASSWORD", "qa_password"),
        database=os.environ.get("QA_MYSQL_DATABASE", "betterwill_qa"),
        autocommit=True,
    )
    try:
        with conn.cursor() as cursor:
            for number, statement in enumerate(DDL.split(";"), start=1):
                statement = statement.strip()
                if not statement:
                    continue
                try:
                    cursor.execute(statement)
                except pymysql.MySQLError as err:
                    pytest.fail(f"Schema SQL statement {number} failed: {err}", pytrace=False)
    finally:
        conn.close()


def test_db_t05_transaction_amount_and_item_price_are_declared_numeric():
    """Static assurance for money fields; precision policy still needs review."""
    assert re.search(r"`Amount`\s+DECIMAL", DDL, re.I)
    assert re.search(r"`Price`\s+DECIMAL", DDL, re.I)
