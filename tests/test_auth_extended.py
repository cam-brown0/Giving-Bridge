"""Additional Giving-Bridge API tests for Backend branch.

Run alongside the existing tests/test_auth.py, using a disposable test DB.
Tests marked 'DEFECT' intentionally fail until the identified validation
issue is fixed. Do not run against a shared or production database.
"""

from datetime import datetime, timedelta, timezone

import jwt

from app.config import settings


def register(client, **changes):
    user = {
        "email": "Test.User@EXAMPLE.COM",
        "password": "password123",
        "first_name": "Test",
        "last_name": "User",
    }
    user.update(changes)
    return client.post("/auth/register", json=user)


def test_invalid_email_is_rejected(client):
    response = register(client, email="not-an-email")
    assert response.status_code == 422


def test_missing_required_first_name_is_rejected(client):
    response = client.post("/auth/register", json={
        "email": "test@example.com", "password": "password123", "last_name": "User"
    })
    assert response.status_code == 422


def test_password_longer_than_maximum_is_rejected(client):
    response = register(client, password="x" * 65)
    assert response.status_code == 422


def test_registration_normalizes_email_and_uses_donor_role(client):
    response = register(client)
    assert response.status_code == 201
    assert response.json()["email"] == "test.user@example.com"
    assert response.json()["role"] == "donor"


def test_login_email_is_case_insensitive(client):
    assert register(client).status_code == 201
    response = client.post("/auth/login", json={
        "email": "TEST.USER@example.com", "password": "password123"
    })
    assert response.status_code == 200


def test_login_returns_bearer_token_type(client):
    assert register(client).status_code == 201
    response = client.post("/auth/login", json={
        "email": "test.user@example.com", "password": "password123"
    })
    assert response.status_code == 200
    assert response.json()["token_type"] == "bearer"


def test_expired_token_is_rejected(client):
    token = jwt.encode({
        "sub": "1", "exp": datetime.now(timezone.utc) - timedelta(minutes=1)
    }, settings.jwt_secret, algorithm=settings.jwt_algorithm)
    response = client.get("/users/me", headers={"Authorization": f"Bearer {token}"})
    assert response.status_code == 401


def test_token_signed_with_wrong_secret_is_rejected(client):
    token = jwt.encode({
        "sub": "1", "exp": datetime.now(timezone.utc) + timedelta(minutes=10)
    }, "wrong-secret-not-used-by-the-app-with-32-characters", algorithm=settings.jwt_algorithm)
    response = client.get("/users/me", headers={"Authorization": f"Bearer {token}"})
    assert response.status_code == 401


def test_token_for_nonexistent_user_is_rejected(client):
    token = jwt.encode({
        "sub": "99999999", "exp": datetime.now(timezone.utc) + timedelta(minutes=10)
    }, settings.jwt_secret, algorithm=settings.jwt_algorithm)
    response = client.get("/users/me", headers={"Authorization": f"Bearer {token}"})
    assert response.status_code == 401


def test_whitespace_only_first_name_is_rejected(client):
    # DEFECT: Backend currently strips the name *after* Pydantic validates it.
    response = register(client, first_name="   ")
    assert response.status_code == 422


def test_whitespace_only_last_name_is_rejected(client):
    # DEFECT: Backend currently strips the name *after* Pydantic validates it.
    response = register(client, last_name="   ")
    assert response.status_code == 422
