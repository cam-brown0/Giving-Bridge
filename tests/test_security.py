"""
Giving-Bridge: additional SECURITY and AUTHENTICATION tests (BE-023 to BE-027).

All tests use pytest's fixtures defined in tests/conftest.py, including an
isolated MySQL test database. They do NOT modify application source code.

Each test follows Arrange -> Act -> Assert:
  Arrange: create the data or token needed for the scenario.
  Act: perform the API call or inspect the stored database record.
  Assert: check the expected security property.

Test BE-026 is a proposed token-expiration security requirement. The current
JWT decoder does not explicitly require the "exp" claim, so that test may
expose a defect. Its result must be verified in GitHub Actions, and the
team should agree that all access tokens must expire before finalizing it.

BE-022 (organization administrator self-registration) is intentionally NOT
included in this batch.
"""

# json.dumps converts a structured login response to text so we can check
# whether the original password accidentally appears anywhere in that data.
import json

# jwt lets us construct a correctly signed token with missing claims to
# check whether the server enforces token validation as intended.
import jwt

# SQLAlchemy's mapped User model represents the database row created by
# the registration endpoint. The db_session fixture reads from charity_test.
from app.models.user import User

# Application settings supply the signing key and algorithm used in the test
# environment; no real user credentials are involved.
from app.config import settings

# verify_password checks a plaintext test password against its stored bcrypt
# hash. Using the real helper confirms the stored value works for login.
from app.services.security import verify_password


def _register(client, email, password="SamplePassword123!", first_name="Test"):
    """
    Register a regular donor using the real HTTP endpoint.

    Reusing one valid request body keeps each security test focused on the
    SINGLE behavior it is trying to verify.
    """
    return client.post(
        "/auth/register",
        json={
            "email": email,
            "password": password,
            "first_name": first_name,
            "last_name": "Person",
        },
    )


def _login(client, email, password="SamplePassword123!"):
    """Send login credentials and return the server's HTTP response."""
    return client.post(
        "/auth/login",
        json={"email": email, "password": password},
    )


def test_be_023_registered_password_is_hashed_not_plaintext(client, db_session):
    """
    BE-023: A password must never be stored as readable plaintext.

    ARRANGE: Choose a known test password.
    ACT: Register through the public API and read the saved user record.
    ASSERT:
       - The registration request succeeded.
       - The database hash is NOT equal to the original password.
       - The stored hash uses the expected bcrypt format (starts with $2).
       - The application's password-verification function accepts the
         original password when checking against the stored hash.
    """
    password = "SecureTestPassword123!"

    # Register a user normally; the backend must hash the password before
    # writing the database record.
    response = _register(client, "be023@example.com", password=password)
    assert response.status_code == 201

    # Read only the test user's saved record from the disposable database.
    user = db_session.get(User, response.json()["id"])
    assert user is not None

    # Storing the raw password would expose accounts if the DB were leaked.
    assert user.password_hash != password

    # A bcrypt hash is encoded with a $2... prefix; this also catches
    # accidental storage of a plain SHA hash or an empty string.
    assert user.password_hash.startswith("$2")

    # A proper hash must still allow legitimate password verification.
    assert verify_password(password, user.password_hash) is True


def test_be_024_same_password_produces_different_salted_hashes(client, db_session):
    """
    BE-024: Two users who choose the SAME password should have DIFFERENT hashes.

    bcrypt creates a random salt for each password. If both database hashes
    are identical, the application might be using unsalted or fixed-salt
    hashing, which would weaken password protection.
    """
    shared_password = "BothUsersChooseThis123!"

    # ARRANGE: Create two distinct accounts with the same password.
    first = _register(client, "be024-a@example.com", password=shared_password)
    second = _register(client, "be024-b@example.com", password=shared_password)
    assert first.status_code == 201
    assert second.status_code == 201

    # ACT: Retrieve both stored password hashes.
    user_a = db_session.get(User, first.json()["id"])
    user_b = db_session.get(User, second.json()["id"])
    assert user_a is not None
    assert user_b is not None

    # ASSERT: Different salts produce different hashes even for the same
    # plaintext password; both hashes must still verify successfully.
    assert user_a.password_hash != user_b.password_hash
    assert verify_password(shared_password, user_a.password_hash) is True
    assert verify_password(shared_password, user_b.password_hash) is True


def test_be_025_each_token_returns_only_its_own_users_profile(client):
    """
    BE-025: A valid token must identify ONE account, not another user's data.

    The current backend has GET /users/me, not GET /users/{id}. We therefore
    test token-based identity isolation, not an unimplemented IDOR endpoint.
    """
    # ARRANGE: Create two users with different names and email addresses.
    first = _register(client, "be025-a@example.com", first_name="Alice")
    second = _register(client, "be025-b@example.com", first_name="Bob")
    assert first.status_code == 201
    assert second.status_code == 201

    # Log in as each account and keep its token separate.
    login_a = _login(client, "be025-a@example.com")
    login_b = _login(client, "be025-b@example.com")
    assert login_a.status_code == 200
    assert login_b.status_code == 200

    token_a = login_a.json()["access_token"]
    token_b = login_b.json()["access_token"]

    # ACT: Request the SAME endpoint with two different bearer tokens.
    profile_a = client.get(
        "/users/me", headers={"Authorization": f"Bearer {token_a}"}
    )
    profile_b = client.get(
        "/users/me", headers={"Authorization": f"Bearer {token_b}"}
    )

    # ASSERT: Both requests work, but each token selects its own user.
    assert profile_a.status_code == 200
    assert profile_b.status_code == 200
    assert profile_a.json()["id"] == first.json()["id"]
    assert profile_b.json()["id"] == second.json()["id"]
    assert profile_a.json()["email"] == "be025-a@example.com"
    assert profile_b.json()["email"] == "be025-b@example.com"
    assert profile_a.json()["first_name"] == "Alice"
    assert profile_b.json()["first_name"] == "Bob"


def test_be_026_token_without_expiration_is_rejected(client):
    """
    BE-026: Protected endpoints should reject JWTs with NO expiration claim.

    Why: A non-expiring bearer token may remain usable if copied or stolen.
    A valid signature alone should not bypass the proposed requirement to
    have an expiration time.

    ARRANGE: Register a real test account so failure cannot be attributed to
    an unknown user. Sign its token with the correct application secret, but
    intentionally OMIT the 'exp' claim.
    EXPECTED: HTTP 401 Unauthorized.

    NOTE: The current decoder may accept this token, because the jwt.decode()
    call does not require 'exp'. If GitHub Actions reports 200 here, record
    it as a confirmed security-hardening finding and agree on the policy
    with the backend developer before fixing the decoder.
    """
    created = _register(client, "be026@example.com")
    assert created.status_code == 201

    # Unlike an expired token, this token has no "exp" field whatsoever.
    # Its signature is valid and its "sub" identifies a real user.
    token_without_exp = jwt.encode(
        {"sub": str(created.json()["id"])},
        settings.jwt_secret,
        algorithm=settings.jwt_algorithm,
    )

    # ACT: Send the correctly signed but non-expiring token.
    response = client.get(
        "/users/me",
        headers={"Authorization": f"Bearer {token_without_exp}"},
    )

    # ASSERT: Enforce the desired security policy: every token must expire.
    assert response.status_code == 401


def test_be_027_login_does_not_expose_password_or_hash(client):
    """
    BE-027: Successful login responses must not return plaintext passwords
    or internal password hashes, either at the top level or inside 'user'.

    Access tokens are expected in a login response; password fields are NOT.
    """
    password = "SensitiveLoginPassword123!"
    email = "be027@example.com"

    # ARRANGE: Register a user so the subsequent login is valid.
    created = _register(client, email, password=password)
    assert created.status_code == 201

    # ACT: Log in and inspect the whole JSON response.
    response = _login(client, email, password=password)
    assert response.status_code == 200

    body = response.json()
    user_body = body["user"]

    # ASSERT: The token is returned as intended, but sensitive password
    # fields must never be sent back to the browser.
    assert body["access_token"]
    assert "password" not in body
    assert "password_hash" not in body
    assert "password" not in user_body
    assert "password_hash" not in user_body

    # Look inside all nested JSON data for the test password itself.
    # This prevents accidental leaks under an unexpected field name.
    assert password not in json.dumps(body)
