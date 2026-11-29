"""
Extended API tests for Giving-Bridge / BetterWill authentication.

PURPOSE
-------
These tests check behavior that happens at the API boundary: what the server
accepts, what it rejects, and whether protected user data is accessible only
with a valid login token. They complement the original tests/test_auth.py.

HOW TO READ THESE TESTS
-----------------------
* Every function starting with "test_" is discovered automatically by pytest.
* The "client" parameter comes from tests/conftest.py. It is a FastAPI
  TestClient that makes HTTP requests to the app without opening a browser.
* The fixture resets tables before each test using a separate test database.
  NEVER point this suite at production or a database containing real data.
* Each test follows Arrange -> Act -> Assert:
    Arrange = prepare the input and any required user/account.
    Act     = send a request to the API.
    Assert  = compare the actual response with the expected behavior.
* Common HTTP status codes:
    200 = success; 201 = record created; 401 = unauthorized;
    422 = request validation failed.

RUNNING
-------
From the backend project directory, with a disposable charity_test database:
    python -m pytest -v tests/test_auth.py tests/test_auth_extended.py

Two tests below are intentional bug-reproduction tests ("KNOWN DEFECT").
They currently expect valid behavior that the implementation does not enforce,
so a failure is useful evidence of a defect rather than a broken test suite.

This file contains test code only. It does not fix or alter the application.
"""

# The datetime utilities let us create deliberately expired or still-valid
# JSON Web Tokens (JWTs) to check how the API validates authentication tokens.
from datetime import datetime, timedelta, timezone

# PyJWT signs the test tokens with a secret, just like the application's
# authentication code. Tokens constructed here are synthetic test data.
import jwt

# Use the app's configured algorithm and secret for tests that need a token
# that could pass signature verification. No real password/token is stored.
from app.config import settings


def register(client, **changes):
    """
    Reusable helper for sending a registration request.

    Using the same default valid user avoids repeating the full JSON body
    in every test. Individual tests override one or more fields with
    **changes so they can check a particular rule or edge case.

    The mixed-case email deliberately checks email normalization in one test.
    This helper itself is not a test: it does not start with "test_".
    """
    # ARRANGE: Start with registration fields that should be accepted.
    user = {
        "email": "Test.User@EXAMPLE.COM",
        "password": "password123",
        "first_name": "Test",
        "last_name": "User",
    }
    # Replace specified fields for negative/boundary tests (for example,
    # register(client, email="not-an-email")).
    user.update(changes)

    # ACT: Send JSON to the same endpoint used by the registration page.
    # Return the entire response so each test can inspect status and data.
    return client.post("/auth/register", json=user)


def test_invalid_email_is_rejected(client):
    """
    Invalid-input test: registration must reject a malformed email address.
    Expected response: 422 Unprocessable Content (request validation error).
    """
    # ARRANGE + ACT: Change only the email, keeping other fields valid.
    response = register(client, email="not-an-email")

    # ASSERT: The API should not accept an invalid email or create the user.
    assert response.status_code == 422


def test_missing_required_first_name_is_rejected(client):
    """
    Required-field test: first_name is mandatory for new user accounts.
    Expected response: 422, instead of silently accepting missing data.
    """
    # ACT: Deliberately omit first_name from an otherwise valid JSON body.
    response = client.post("/auth/register", json={
        "email": "test@example.com", "password": "password123", "last_name": "User"
    })

    # ASSERT: Pydantic/FastAPI must reject a missing required field.
    assert response.status_code == 422


def test_password_longer_than_maximum_is_rejected(client):
    """
    Boundary-value test: the API schema limits registration passwords to
    a maximum of 64 characters. We submit 65 to test just beyond the limit.
    """
    # ACT: "x" * 65 makes a 65-character password.
    response = register(client, password="x" * 65)

    # ASSERT: Above-maximum password length must be a validation error.
    assert response.status_code == 422


def test_registration_normalizes_email_and_uses_donor_role(client):
    """
    Successful-registration test: check both email normalization and the
    default role assigned when no role is supplied in the request.
    Expected response: 201 with a lowercase email and role "donor".
    """
    # ACT: Register the default user, whose email includes uppercase letters.
    response = register(client)

    # ASSERT: Creation worked; returned data matches account rules.
    assert response.status_code == 201
    # The API should store/return email in lowercase for consistent lookup.
    assert response.json()["email"] == "test.user@example.com"
    # Without a requested role, users should be ordinary donors.
    assert response.json()["role"] == "donor"


def test_login_email_is_case_insensitive(client):
    """
    Login behavior test: an existing account should be found regardless
    of whether the email entered at login uses uppercase/lowercase letters.
    """
    # ARRANGE: First create an account (this step must succeed).
    assert register(client).status_code == 201

    # ACT: Log in with the same email in a different case.
    response = client.post("/auth/login", json={
        "email": "TEST.USER@example.com", "password": "password123"
    })

    # ASSERT: Normalized email matching should allow the correct password.
    assert response.status_code == 200


def test_login_returns_bearer_token_type(client):
    """
    Response-format test: a successful login must explicitly label the
    returned access token type as "bearer", which the frontend expects.
    """
    # ARRANGE: The user must exist before we can log in.
    assert register(client).status_code == 201

    # ACT: Request a login using the account's original password.
    response = client.post("/auth/login", json={
        "email": "test.user@example.com", "password": "password123"
    })

    # ASSERT: Login succeeds and returns the correct authentication scheme.
    assert response.status_code == 200
    assert response.json()["token_type"] == "bearer"


def test_expired_token_is_rejected(client):
    """
    Security test: protected account data must not be available when a
    JWT's expiry ("exp") is in the past. Expected response: 401.
    """
    # ARRANGE: Make a correctly signed JWT for user ID 1, but set the
    # expiration time to one minute ago (in UTC).
    token = jwt.encode({
        "sub": "1", "exp": datetime.now(timezone.utc) - timedelta(minutes=1)
    }, settings.jwt_secret, algorithm=settings.jwt_algorithm)

    # ACT: Send this expired token as if it were a logged-in user's token.
    response = client.get("/users/me", headers={"Authorization": f"Bearer {token}"})

    # ASSERT: Even a valid signature cannot override an expired token.
    assert response.status_code == 401


def test_token_signed_with_wrong_secret_is_rejected(client):
    """
    Security test: a token that has a future expiry but was signed using a
    different secret must NOT authenticate. Expected response: 401.
    """
    # ARRANGE: The expiry is valid, but the signature is deliberately wrong.
    # This checks signature verification separately from expiration.
    token = jwt.encode({
        "sub": "1", "exp": datetime.now(timezone.utc) + timedelta(minutes=10)
    }, "wrong-secret-not-used-by-the-app-with-32-characters", algorithm=settings.jwt_algorithm)

    # ACT: Try to access a protected API endpoint using the forged token.
    response = client.get("/users/me", headers={"Authorization": f"Bearer {token}"})

    # ASSERT: The server must not trust a token signed with an unknown secret.
    assert response.status_code == 401


def test_token_for_nonexistent_user_is_rejected(client):
    """
    Authorization test: a correctly signed, unexpired JWT is not sufficient
    if its user ID does not exist in the database. Expected response: 401.
    """
    # ARRANGE: Create a valid-looking token for an account that is absent
    # from the fresh test database. No user registration is performed.
    token = jwt.encode({
        "sub": "99999999", "exp": datetime.now(timezone.utc) + timedelta(minutes=10)
    }, settings.jwt_secret, algorithm=settings.jwt_algorithm)

    # ACT: Request the current user's protected profile.
    response = client.get("/users/me", headers={"Authorization": f"Bearer {token}"})

    # ASSERT: The application should look up the user and reject missing IDs.
    assert response.status_code == 401


def test_whitespace_only_first_name_is_rejected(client):
    """
    KNOWN DEFECT / negative-input test:
    A name consisting only of spaces should count as empty and be rejected.

    Current backend behavior: Pydantic checks the raw string's length first.
    The API later calls .strip(), turning "   " into "", but only after
    validation. The current implementation may return 201 instead of 422.

    This test is intentionally written against DESIRED behavior. Its failure
    helps document a bug that the backend developers can fix later.
    """
    # ACT: Attempt to register with a first name containing spaces only.
    response = register(client, first_name="   ")

    # ASSERT: A blank first name must not be accepted as a valid account name.
    assert response.status_code == 422


def test_whitespace_only_last_name_is_rejected(client):
    """
    KNOWN DEFECT / negative-input test:
    A last name consisting only of spaces should count as empty and be
    rejected, just like a blank first name.

    Current backend behavior: stripping whitespace happens after schema
    validation, so the resulting saved name can be an empty string.
    The test is expected to fail until this behavior is corrected.
    """
    # ACT: Attempt to register with a last name containing spaces only.
    response = register(client, last_name="   ")

    # ASSERT: A blank last name must be rejected by the registration API.
    assert response.status_code == 422
