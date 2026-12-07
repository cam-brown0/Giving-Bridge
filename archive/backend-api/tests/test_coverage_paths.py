"""
BetterWill backend QA: previously uncovered execution paths (BE-038–BE-050).

Tests use the existing isolated charity_test fixtures, direct dependency
checks, and controlled mock failure paths. No production code is changed.
The role authorization checks are performed on require_role() itself because
the current API has no endpoint that attaches this dependency yet.

This file intentionally does NOT test org_admin self-registration (BE-022).
"""
from datetime import datetime, timedelta, timezone
from types import SimpleNamespace
from unittest.mock import Mock

import jwt
import pytest
from fastapi import HTTPException
from fastapi.security import HTTPAuthorizationCredentials
from sqlalchemy.exc import IntegrityError

import app.database as database
from app.config import settings
from app.dependencies import get_current_user, require_role
from app.models.user import UserRole
from app.routers.auth import register
from app.schemas.user import UserCreate
from app.services.security import decode_access_token, verify_password


def test_be_038_require_role_accepts_authorized_donor():
    """ARRANGE donor -> ACT checker -> ASSERT same user is returned."""
    user = SimpleNamespace(role="donor")
    checker = require_role("donor")
    assert checker(user=user) is user


def test_be_039_require_role_denies_unapproved_role():
    """ARRANGE donor -> ACT admin-only checker -> ASSERT HTTP 403."""
    checker = require_role("org_admin")
    with pytest.raises(HTTPException) as exc:
        checker(user=SimpleNamespace(role="donor"))
    assert exc.value.status_code == 403
    assert "permission" in exc.value.detail.lower()


def test_be_040_require_role_accepts_either_approved_role():
    """The OR-style roles list should allow any explicitly listed role."""
    checker = require_role("donor", "org_admin")
    user = SimpleNamespace(role="donor")
    assert checker(user=user) is user


def test_be_041_original_get_db_yields_and_closes_session(monkeypatch):
    """
    Original get_db() is overridden by TestClient fixtures. Test its real
    generator lifecycle directly with a fake local session object.
    """
    session = Mock()
    monkeypatch.setattr(database, "SessionLocal", lambda: session)
    generator = database.get_db()
    assert next(generator) is session
    with pytest.raises(StopIteration):
        next(generator)
    session.close.assert_called_once_with()


def test_be_042_original_get_db_closes_session_when_consumer_errors(monkeypatch):
    """The finally block must close sessions even after exceptions."""
    session = Mock()
    monkeypatch.setattr(database, "SessionLocal", lambda: session)
    generator = database.get_db()
    assert next(generator) is session
    with pytest.raises(RuntimeError, match="simulated consumer failure"):
        generator.throw(RuntimeError("simulated consumer failure"))
    session.close.assert_called_once_with()


def test_be_043_duplicate_registration_race_rolls_back_and_returns_409():
    """
    Simulate a duplicate-row race AFTER the initial availability check.
    The normal successful path is already tested with real MySQL.
    Do not create an actual concurrent destructive transaction here.
    """
    class RacingDB:
        def __init__(self):
            self.rollback_calls = 0
            self.added = None
        def scalar(self, query):
            return None  # The initial preflight check finds no user.
        def add(self, user):
            self.added = user
        def commit(self):
            raise IntegrityError("INSERT INTO Users", {}, Exception("duplicate key"))
        def rollback(self):
            self.rollback_calls += 1
        def refresh(self, user):
            raise AssertionError("Must never refresh after failed commit")

    db = RacingDB()
    payload = UserCreate(
        email="race-case@example.com", password="Password123!",
        first_name="Race", last_name="Case",
    )
    with pytest.raises(HTTPException) as exc:
        register(payload, db=db)
    assert exc.value.status_code == 409
    assert db.rollback_calls == 1
    assert db.added.email == "race-case@example.com"


def test_be_044_malformed_stored_bcrypt_hash_is_safely_rejected():
    """Invalid stored hash must not become an uncaught login exception."""
    assert verify_password("TestPassword", "not-a-bcrypt-hash") is False


def test_be_045_valid_bcrypt_format_must_not_accept_wrong_password():
    """This complements registration hashing by verifying denial."""
    from app.services.security import hash_password
    good_hash = hash_password("OneValidPassword!")
    assert verify_password("DifferentPassword!", good_hash) is False


def test_be_046_jwt_missing_subject_rejected_even_when_correctly_signed():
    """Missing sub is independent of the pending expiration-policy BE-026."""
    payload = {"exp": datetime.now(timezone.utc) + timedelta(minutes=5)}
    token = jwt.encode(payload, settings.jwt_secret, algorithm=settings.jwt_algorithm)
    assert decode_access_token(token) is None


def test_be_047_jwt_nonnumeric_subject_rejected_even_with_valid_signature():
    """The sub claim must be an integer-like user ID."""
    payload = {"sub": "not-a-user-id", "exp": datetime.now(timezone.utc) + timedelta(minutes=5)}
    token = jwt.encode(payload, settings.jwt_secret, algorithm=settings.jwt_algorithm)
    assert decode_access_token(token) is None


def test_be_048_unknown_subject_is_not_an_authenticated_user():
    """Valid signature + unknown account must return 401, not allow access."""
    from app.services.security import create_access_token
    creds = HTTPAuthorizationCredentials(scheme="Bearer", credentials=create_access_token(987654321))
    db = SimpleNamespace(get=lambda model, uid: None)
    with pytest.raises(HTTPException) as exc:
        get_current_user(creds=creds, db=db)
    assert exc.value.status_code == 401
    assert exc.value.headers["WWW-Authenticate"] == "Bearer"


def test_be_049_foreign_key_prevents_orphan_role_in_disposable_mysql(db_session):
    """Foreign-key protection should reject a role for a missing account."""
    db_session.add(UserRole(user_id=987654321, role="donor"))
    with pytest.raises(IntegrityError):
        db_session.flush()
    db_session.rollback()


def test_be_050_frontend_origin_cors_preflight_accepts_configured_origin(client):
    """Approved frontend must be allowed to POST /auth/login."""
    response = client.options("/auth/login", headers={
        "Origin": settings.frontend_origin,
        "Access-Control-Request-Method": "POST",
    })
    assert response.status_code == 200
    assert response.headers.get("access-control-allow-origin") == settings.frontend_origin


def test_be_051_cors_preflight_does_not_authorize_unapproved_origin(client):
    """Unapproved origins must NOT receive an Access-Control-Allow-Origin."""
    response = client.options("/auth/login", headers={
        "Origin": "https://unapproved-example.invalid",
        "Access-Control-Request-Method": "POST",
    })
    assert "access-control-allow-origin" not in response.headers
