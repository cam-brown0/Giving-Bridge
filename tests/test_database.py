"""
Giving-Bridge: database-backed API tests (BE-034 and BE-037).

These tests examine the EXISTING backend only. No unfinished donation or
wishlist endpoints are assumed.

Fixtures (defined in tests/conftest.py):
- client: sends HTTP requests to the FastAPI app using TestClient.
- db_session: inspects real rows created in the disposable charity_test DB.
- fresh_tables: automatically clears and recreates TEST tables before each
  test. NEVER aim these fixtures at a shared or production database.

Each test is documented using Arrange -> Act -> Assert so a developer or
tester can understand both the reason and the expected outcome.
"""

# SQLAlchemy's select creates a safe ORM query; no manually built SQL strings
# are needed for checking the user and role records.
from sqlalchemy import select

# User and UserRole describe the two related database tables that the
# backend currently creates and writes when a donor registers.
from app.models.user import User, UserRole


def test_be_034_health_check_confirms_database_connection(client):
    """
    BE-034: GET /health should succeed only when the app can query the DB.

    ARRANGE: The CI/test fixture connects to a disposable MySQL instance.
    ACT: Call the backend's existing health-check endpoint.
    ASSERT: HTTP 200 and JSON {"status": "ok"}.

    The actual /health implementation executes SELECT 1 before replying.
    This test verifies the HEALTHY-database path, not the failure mode when
    MySQL is offline (that would require a separate controlled outage test).
    """
    # ACT: Make the same request a monitoring service could send.
    response = client.get("/health")

    # ASSERT: The service reports success and supplies its documented JSON.
    assert response.status_code == 200
    assert response.json() == {"status": "ok"}


def test_be_037_registration_persists_correct_user_and_role(client, db_session):
    """
    BE-037: Registration must save an account and its role as RELATED rows.

    Why: The API could return a success response while saving an incorrect
    role, leaving an orphaned role record, or changing the donor assignment.

    ARRANGE: Choose a unique test account.
    ACT: Register using POST /auth/register, then query Users and Roles in
         the disposable test database.
    ASSERT:
       1. The API returns HTTP 201 and a user ID.
       2. That User ID exists in the Users table.
       3. The saved email/name values match the submitted information.
       4. Exactly one UserRole belongs to the saved user.
       5. The role is "donor", which is the default for registration.
       6. User and UserRole records reference the SAME user ID.

    This test does not test org_admin registration (BE-022 is excluded).
    """
    # ARRANGE + ACT: Register a regular donor with a valid request body.
    response = client.post(
        "/auth/register",
        json={
            "email": "be037@example.com",
            "password": "ValidPassword123!",
            "first_name": "Database",
            "last_name": "Tester",
        },
    )

    # ASSERT: The HTTP response says a user was created.
    assert response.status_code == 201
    created_id = response.json()["id"]

    # ACT: Retrieve the exact row created by the API, using its ID.
    user = db_session.get(User, created_id)
    assert user is not None

    # ASSERT: The database persisted the account's expected values.
    assert user.email == "be037@example.com"
    assert user.first_name == "Database"
    assert user.last_name == "Tester"

    # ACT: Query Roles directly rather than trusting only the API response.
    rows = db_session.scalars(
        select(UserRole).where(UserRole.user_id == created_id)
    ).all()

    # ASSERT: A new donor should have one role with the matching foreign key.
    assert len(rows) == 1
    assert rows[0].user_id == user.id
    assert rows[0].role == "donor"

    # The ORM's computed user.role must agree with the saved Roles row.
    assert user.role == "donor"
