/**
 * BetterWill - login page component tests.
 *
 * TESTING GOAL
 * ------------
 * Verify how the CURRENT login form behaves from the user's perspective.
 * We test the existing React component without requiring a working backend.
 *
 * HOW THIS TEST FILE WORKS
 * ------------------------
 * - React Testing Library renders the real Login component into a simulated
 *   browser DOM (jsdom).
 * - userEvent types and clicks like someone using the page.
 * - vi.mock replaces ONLY the network API and token-saving function so we
 *   control valid logins, invalid credentials, and network failures.
 * - MemoryRouter simulates navigation without opening a real browser.
 *
 * Each case follows ARRANGE -> ACT -> ASSERT and has a stable FE-L## ID.
 * These are COMPONENT tests, not actual end-to-end/browser or API tests.
 *
 * Run after installing test dependencies: npm test
 * Never use actual passwords or live account credentials in test data.
 */

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import Login from "../pages/Login";
import { api } from "../api";
import { saveToken } from "../auth";

// Replace API calls with a test-controlled mock. No real server request occurs.
vi.mock("../api", () => ({ api: vi.fn() }));

// Login calls saveToken after a successful request. Mocking this function lets
// us verify the correct token and Remember me value without touching storage.
vi.mock("../auth", () => ({ saveToken: vi.fn() }));

/**
 * Render the real login form inside a test-only router.
 * The two additional routes let us verify exactly where navigation goes:
 * successful login -> /dashboard, sign-up link -> /register.
 */
function renderLogin() {
  return render(
    <MemoryRouter initialEntries={["/login"]}>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<p>Dashboard test route</p>} />
        <Route path="/register" element={<p>Registration test route</p>} />
      </Routes>
    </MemoryRouter>,
  );
}

/**
 * Type valid sample credentials into the form.
 * This helper avoids repeating the same field lookups in every test.
 * These credentials are fictional and have no connection to actual users.
 */
async function enterCredentials(user) {
  await user.type(screen.getByRole("textbox", { name: "Email Address" }), "donor@example.com");
  await user.type(screen.getByLabelText("Password"), "SamplePassword123!");
}

describe("BetterWill login component", () => {
  beforeEach(() => {
    // Prevent test results or mock calls from bleeding into the next case.
    vi.resetAllMocks();
  });

  afterEach(() => {
    // Unmount the rendered component so every test begins with a clean DOM.
    cleanup();
  });

  it("FE-L01 displays the login fields and links", () => {
    /**
     * Goal: Make sure a visitor can see all the required controls.
     * ARRANGE: Render the login route.
     * ACT: Locate its accessible form elements.
     * ASSERT: Email, password, submit, Remember me, and Sign Up are present.
     */
    renderLogin();

    expect(screen.getByRole("heading", { name: "Welcome Back" })).toBeInTheDocument();
    expect(screen.getByRole("textbox", { name: "Email Address" })).toBeRequired();
    expect(screen.getByLabelText("Password")).toBeRequired();
    expect(screen.getByRole("button", { name: "Log In" })).toBeEnabled();
    expect(screen.getByRole("checkbox", { name: "Remember me" })).not.toBeChecked();
    expect(screen.getByRole("link", { name: "Sign Up" })).toHaveAttribute("href", "/register");
  });

  it("FE-L02 hides the password by default and toggles its visibility", async () => {
    /**
     * Goal: Users should be able to reveal and hide a typed password.
     * ARRANGE: Start from the default form.
     * ACT: Click Show password, then Hide password.
     * ASSERT: Input switches password -> text -> password.
     */
    const user = userEvent.setup();
    renderLogin();

    const field = screen.getByLabelText("Password");
    expect(field).toHaveAttribute("type", "password");

    await user.click(screen.getByRole("button", { name: "Show password" }));
    expect(field).toHaveAttribute("type", "text");

    await user.click(screen.getByRole("button", { name: "Hide password" }));
    expect(field).toHaveAttribute("type", "password");
  });

  it("FE-L03 does not submit when the email field is empty", async () => {
    /**
     * Goal: Browser-required validation must block requests without email.
     * ARRANGE: Enter a password but leave email blank.
     * ACT: Click Log In.
     * ASSERT: The email is invalid and the API is never called.
     */
    const user = userEvent.setup();
    renderLogin();

    await user.type(screen.getByLabelText("Password"), "SamplePassword123!");
    await user.click(screen.getByRole("button", { name: "Log In" }));

    expect(screen.getByRole("textbox", { name: "Email Address" }).validity.valueMissing).toBe(true);
    expect(api).not.toHaveBeenCalled();
  });

  it("FE-L04 does not submit when the password field is empty", async () => {
    /**
     * Goal: Prevent requests containing a blank password.
     * ARRANGE: Fill the email address, leaving password empty.
     * ACT: Click Log In.
     * ASSERT: The browser marks password required and no API request happens.
     */
    const user = userEvent.setup();
    renderLogin();

    await user.type(screen.getByRole("textbox", { name: "Email Address" }), "donor@example.com");
    await user.click(screen.getByRole("button", { name: "Log In" }));

    expect(screen.getByLabelText("Password").validity.valueMissing).toBe(true);
    expect(api).not.toHaveBeenCalled();
  });

  it("FE-L05 rejects a malformed email before contacting the API", async () => {
    /**
     * Goal: Basic email syntax is checked by the native input type=email.
     * ARRANGE: Enter invalid email text and a valid password.
     * ACT: Submit the form.
     * ASSERT: HTML validation blocks the request.
     */
    const user = userEvent.setup();
    renderLogin();

    await user.type(screen.getByRole("textbox", { name: "Email Address" }), "not-an-email");
    await user.type(screen.getByLabelText("Password"), "SamplePassword123!");
    await user.click(screen.getByRole("button", { name: "Log In" }));

    expect(screen.getByRole("textbox", { name: "Email Address" }).validity.typeMismatch).toBe(true);
    expect(api).not.toHaveBeenCalled();
  });

  it("FE-L06 logs in successfully and navigates to the dashboard", async () => {
    /**
     * Goal: A successful login passes the correct fields to the API and
     * stores the returned token with Remember me disabled by default.
     * ARRANGE: Make the fake API return a known test token.
     * ACT: Enter credentials and submit.
     * ASSERT: Correct endpoint/body, saveToken(token,false), dashboard route.
     */
    const user = userEvent.setup();
    api.mockResolvedValue({ access_token: "unit-test-token" });
    renderLogin();

    await enterCredentials(user);
    await user.click(screen.getByRole("button", { name: "Log In" }));

    expect(await screen.findByText("Dashboard test route")).toBeInTheDocument();
    expect(api).toHaveBeenCalledExactlyOnceWith("/auth/login", {
      method: "POST",
      body: { email: "donor@example.com", password: "SamplePassword123!" },
    });
    expect(saveToken).toHaveBeenCalledExactlyOnceWith("unit-test-token", false);
  });

  it("FE-L07 passes Remember me=true when the checkbox is selected", async () => {
    /**
     * Goal: Selecting Remember me requests persistent token storage.
     * ARRANGE: Make the fake login succeed.
     * ACT: Check Remember me, enter credentials, and log in.
     * ASSERT: saveToken receives true (storage behavior tested separately).
     */
    const user = userEvent.setup();
    api.mockResolvedValue({ access_token: "remembered-token" });
    renderLogin();

    await user.click(screen.getByRole("checkbox", { name: "Remember me" }));
    await enterCredentials(user);
    await user.click(screen.getByRole("button", { name: "Log In" }));

    expect(await screen.findByText("Dashboard test route")).toBeInTheDocument();
    expect(saveToken).toHaveBeenCalledExactlyOnceWith("remembered-token", true);
  });

  it("FE-L08 shows an incorrect-credentials error and does not store a token", async () => {
    /**
     * Goal: An invalid password must not navigate or authenticate the user.
     * ARRANGE: Configure the API mock to reject with the expected 401 message.
     * ACT: Submit plausible credentials.
     * ASSERT: Accessible error appears; no token was saved; login remains.
     */
    const user = userEvent.setup();
    api.mockRejectedValue(new Error("Incorrect email or password"));
    renderLogin();

    await enterCredentials(user);
    await user.click(screen.getByRole("button", { name: "Log In" }));

    expect(await screen.findByRole("alert")).toHaveTextContent("Incorrect email or password");
    expect(screen.getByRole("heading", { name: "Welcome Back" })).toBeInTheDocument();
    expect(saveToken).not.toHaveBeenCalled();
  });

  it("FE-L09 displays a friendly message when the backend is unavailable", async () => {
    /**
     * Goal: A network outage must be visible and not falsely authenticate.
     * ARRANGE: API mock rejects as the real api.js helper would on fetch fail.
     * ACT: Submit the login form.
     * ASSERT: The user sees a server-unreachable error; no token is saved.
     *
     * The mock simulates the response; it does not shut down the real API.
     */
    const user = userEvent.setup();
    api.mockRejectedValue(new Error("Can't reach the server. Is the backend running?"));
    renderLogin();

    await enterCredentials(user);
    await user.click(screen.getByRole("button", { name: "Log In" }));

    expect(await screen.findByRole("alert")).toHaveTextContent("Can't reach the server");
    expect(saveToken).not.toHaveBeenCalled();
  });

  it("FE-L10 disables submit while the login request is pending", async () => {
    /**
     * Goal: Avoid repeated login requests when the server is still responding.
     * ARRANGE: Use a deferred promise so the fake API does not resolve yet.
     * ACT: Submit once and inspect the pending state.
     * ASSERT: Button says Logging in..., is disabled, and API called once.
     * FINALLY: Resolve the request to leave the component in a clean state.
     */
    const user = userEvent.setup();
    let finishRequest;
    api.mockImplementation(
      () => new Promise((resolve) => { finishRequest = resolve; }),
    );
    renderLogin();

    await enterCredentials(user);
    await user.click(screen.getByRole("button", { name: "Log In" }));

    expect(screen.getByRole("button", { name: "Logging in..." })).toBeDisabled();
    expect(api).toHaveBeenCalledTimes(1);

    // The same submit button is disabled; a second click must not submit.
    await user.click(screen.getByRole("button", { name: "Logging in..." }));
    expect(api).toHaveBeenCalledTimes(1);

    finishRequest({ access_token: "pending-test-token" });
    expect(await screen.findByText("Dashboard test route")).toBeInTheDocument();
  });

  it("FE-L11 allows a successful retry after incorrect credentials", async () => {
    /**
     * Goal: Error state must clear when a user retries with correct details.
     * ARRANGE: First mocked request fails, second request succeeds.
     * ACT: Submit twice using the same form.
     * ASSERT: Initial error appears, then navigation succeeds on retry.
     */
    const user = userEvent.setup();
    api.mockRejectedValueOnce(new Error("Incorrect email or password"))
      .mockResolvedValueOnce({ access_token: "retry-success-token" });
    renderLogin();

    await enterCredentials(user);
    await user.click(screen.getByRole("button", { name: "Log In" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("Incorrect email or password");

    // The first request has finished, so the form allows a second attempt.
    await user.click(screen.getByRole("button", { name: "Log In" }));
    expect(await screen.findByText("Dashboard test route")).toBeInTheDocument();

    expect(api).toHaveBeenCalledTimes(2);
    expect(saveToken).toHaveBeenCalledExactlyOnceWith("retry-success-token", false);
  });

  it("FE-L12 navigates to registration from the Sign Up link", async () => {
    /**
     * Goal: A new user should be able to reach the registration route.
     * ARRANGE: Show the login page.
     * ACT: Click Sign Up.
     * ASSERT: MemoryRouter displays our registration test destination.
     */
    const user = userEvent.setup();
    renderLogin();

    await user.click(screen.getByRole("link", { name: "Sign Up" }));

    expect(screen.getByText("Registration test route")).toBeInTheDocument();
    expect(api).not.toHaveBeenCalled();
  });
});
