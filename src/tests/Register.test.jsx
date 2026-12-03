/**
 * BetterWill — registration component regression tests (FE-R01 .. FE-R15).
 *
 * Target: the EXISTING src/pages/Register.jsx, without editing production code.
 * Why: the registration page makes TWO calls: register and then log in.
 *
 * React Testing Library renders the actual component in jsdom; userEvent
 * simulates a visitor typing/clicking; MemoryRouter observes navigation.
 * Only the API and token persistence are mocked, allowing precise checks
 * even while backend development continues. No network requests occur.
 *
 * Each test documents ARRANGE -> ACT -> ASSERT and uses fictional data.
 * These are component tests, NOT true browser/API integration tests.
 */
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import Register from "../pages/Register";
import { api } from "../api";
import { saveToken } from "../auth";

// Replace only external side effects; the form, validation and React state
// remain real so that test failures point to observable component behavior.
vi.mock("../api", () => ({ api: vi.fn() }));
vi.mock("../auth", () => ({ saveToken: vi.fn() }));

const sample = {
  first_name: "Jordan",
  last_name: "Rivera",
  email: "jordan@example.com",
  password: "ExamplePass123!",
};

function renderRegistration() {
  return render(
    <MemoryRouter initialEntries={["/register"]}>
      <Routes>
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<p>Dashboard destination</p>} />
        <Route path="/login" element={<p>Login destination</p>} />
      </Routes>
    </MemoryRouter>,
  );
}

/** Fill only nonempty fields, so each negative test can omit one on purpose. */
async function fillRegistration(user, values = sample) {
  const labels = {
    first_name: "First Name",
    last_name: "Last Name",
    email: "Email",
    password: "Password",
  };
  for (const [key, label] of Object.entries(labels)) {
    if (values[key]) await user.type(screen.getByLabelText(label), values[key]);
  }
}

describe("BetterWill registration page", () => {
  beforeEach(() => vi.resetAllMocks());
  afterEach(() => cleanup());

  it("FE-R01 shows four labeled required fields and a login link", () => {
    // ARRANGE: render the current registration page.
    renderRegistration();
    // ASSERT: verify accessible labels and required constraints.
    for (const label of ["First Name", "Last Name", "Email", "Password"]) {
      expect(screen.getByLabelText(label)).toBeRequired();
    }
    expect(screen.getByRole("heading", { name: "Sign Up Free" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Sign Up" })).toBeEnabled();
    expect(screen.getByRole("link", { name: "Log In" })).toHaveAttribute("href", "/login");
    expect(api).not.toHaveBeenCalled();
  });

  it("FE-R02 prevents registration with a missing first name", async () => {
    // ARRANGE: leave the required first-name field blank.
    const user = userEvent.setup();
    renderRegistration();
    await fillRegistration(user, { ...sample, first_name: "" });
    // ACT: submit; native browser validation should prevent React onSubmit.
    await user.click(screen.getByRole("button", { name: "Sign Up" }));
    // ASSERT: missing field is invalid; no account/API activity occurs.
    expect(screen.getByLabelText("First Name").validity.valueMissing).toBe(true);
    expect(api).not.toHaveBeenCalled();
  });

  it("FE-R03 prevents registration with a missing last name", async () => {
    const user = userEvent.setup();
    renderRegistration();
    await fillRegistration(user, { ...sample, last_name: "" });
    await user.click(screen.getByRole("button", { name: "Sign Up" }));
    expect(screen.getByLabelText("Last Name").validity.valueMissing).toBe(true);
    expect(api).not.toHaveBeenCalled();
  });

  it("FE-R04 prevents registration with an empty email", async () => {
    const user = userEvent.setup();
    renderRegistration();
    await fillRegistration(user, { ...sample, email: "" });
    await user.click(screen.getByRole("button", { name: "Sign Up" }));
    expect(screen.getByLabelText("Email").validity.valueMissing).toBe(true);
    expect(api).not.toHaveBeenCalled();
  });

  it("FE-R05 rejects an incorrectly formatted email before submitting", async () => {
    // Native type=email validation should be applied before contacting the API.
    const user = userEvent.setup();
    renderRegistration();
    await fillRegistration(user, { ...sample, email: "not-an-email" });
    await user.click(screen.getByRole("button", { name: "Sign Up" }));
    expect(screen.getByLabelText("Email").validity.typeMismatch).toBe(true);
    expect(api).not.toHaveBeenCalled();
  });

  it("FE-R06 prevents submission when the password is missing", async () => {
    const user = userEvent.setup();
    renderRegistration();
    await fillRegistration(user, { ...sample, password: "" });
    await user.click(screen.getByRole("button", { name: "Sign Up" }));
    expect(screen.getByLabelText("Password").validity.valueMissing).toBe(true);
    expect(api).not.toHaveBeenCalled();
  });

  it("FE-R07 declares an eight-character minimum for passwords", async () => {
    // ARRANGE: type seven characters to inspect the password boundary.
    // jsdom does not enforce HTML minlength on form submission reliably:
    // a real-browser test is required to establish whether the browser
    // actually blocks the submit. Do NOT treat jsdom's behavior as a bug.
    const user = userEvent.setup();
    renderRegistration();
    await user.type(screen.getByLabelText("Password"), "1234567");
    // ASSERT: the component advertises the HTML constraint correctly.
    const passwordField = screen.getByLabelText("Password");
    expect(passwordField).toHaveAttribute("minlength", "8");
    expect(passwordField).toHaveValue("1234567");
    expect(passwordField.minLength).toBe(8);
    // The submit action is intentionally NOT invoked in jsdom for this
    // boundary test. Real-browser input validation remains unverified.
    expect(api).not.toHaveBeenCalled();
  });

  it("FE-R08 accepts an eight-character password at the minimum boundary", async () => {
    // Boundary exactly equal to minLength. Mock both sequential API calls.
    const user = userEvent.setup();
    api.mockResolvedValueOnce({ id: 10 }).mockResolvedValueOnce({ access_token: "token-eight" });
    renderRegistration();
    await fillRegistration(user, { ...sample, password: "12345678" });
    await user.click(screen.getByRole("button", { name: "Sign Up" }));
    expect(await screen.findByText("Dashboard destination")).toBeInTheDocument();
    expect(api).toHaveBeenNthCalledWith(1, "/auth/register", {
      method: "POST", body: { ...sample, password: "12345678", role: "donor" },
    });
    expect(saveToken).toHaveBeenCalledExactlyOnceWith("token-eight", false);
  });

  it("FE-R09 registers a donor, then logs in, saves token and opens dashboard", async () => {
    // Main successful user journey. Check exact request ordering and payloads.
    const user = userEvent.setup();
    api.mockResolvedValueOnce({ id: 5 }).mockResolvedValueOnce({ access_token: "registered-token" });
    renderRegistration();
    await fillRegistration(user);
    await user.click(screen.getByRole("button", { name: "Sign Up" }));
    expect(await screen.findByText("Dashboard destination")).toBeInTheDocument();
    expect(api).toHaveBeenCalledTimes(2);
    expect(api).toHaveBeenNthCalledWith(1, "/auth/register", {
      method: "POST", body: { ...sample, role: "donor" },
    });
    expect(api).toHaveBeenNthCalledWith(2, "/auth/login", {
      method: "POST", body: { email: sample.email, password: sample.password },
    });
    expect(saveToken).toHaveBeenCalledExactlyOnceWith("registered-token", false);
  });

  it("FE-R10 shows duplicate-email errors without trying to log in", async () => {
    // ARRANGE: the backend rejects registration with an HTTP 409 error.
    const user = userEvent.setup();
    api.mockRejectedValueOnce(new Error("That email is already registered"));
    renderRegistration();
    await fillRegistration(user);
    // ACT: submit an existing email.
    await user.click(screen.getByRole("button", { name: "Sign Up" }));
    // ASSERT: readable error; registration only, no login or saved token.
    expect(await screen.findByRole("alert")).toHaveTextContent("That email is already registered");
    expect(api).toHaveBeenCalledTimes(1);
    expect(saveToken).not.toHaveBeenCalled();
    expect(screen.getByRole("heading", { name: "Sign Up Free" })).toBeInTheDocument();
  });

  it("FE-R11 displays a network error without saving credentials", async () => {
    // Simulate the message from api.js when fetch fails, not a real outage.
    const user = userEvent.setup();
    api.mockRejectedValueOnce(new Error("Can't reach the server. Is the backend running?"));
    renderRegistration();
    await fillRegistration(user);
    await user.click(screen.getByRole("button", { name: "Sign Up" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("Can't reach the server");
    expect(api).toHaveBeenCalledTimes(1);
    expect(saveToken).not.toHaveBeenCalled();
  });

  it("FE-R12 reports a second-stage login failure after registration succeeds", async () => {
    // Critical partial-success scenario: account is created but auto-login
    // fails. We check the current behavior, not an unimplemented recovery UI.
    const user = userEvent.setup();
    api.mockResolvedValueOnce({ id: 15 })
      .mockRejectedValueOnce(new Error("Login temporarily unavailable"));
    renderRegistration();
    await fillRegistration(user);
    await user.click(screen.getByRole("button", { name: "Sign Up" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("Login temporarily unavailable");
    expect(api).toHaveBeenCalledTimes(2);
    expect(saveToken).not.toHaveBeenCalled();
    expect(screen.queryByText("Dashboard destination")).not.toBeInTheDocument();
  });

  it("FE-R13 disables submission while account registration is pending", async () => {
    // A deferred promise keeps the first request open so we can inspect UI.
    const user = userEvent.setup();
    let finishRegistration;
    api.mockImplementationOnce(() => new Promise(resolve => { finishRegistration = resolve; }))
      .mockResolvedValueOnce({ access_token: "pending-registration-token" });
    renderRegistration();
    await fillRegistration(user);
    await user.click(screen.getByRole("button", { name: "Sign Up" }));
    expect(screen.getByRole("button", { name: "Creating account..." })).toBeDisabled();
    expect(api).toHaveBeenCalledTimes(1);
    await user.click(screen.getByRole("button", { name: "Creating account..." }));
    expect(api).toHaveBeenCalledTimes(1);
    // Resolve the request to avoid leaking an unhandled asynchronous update.
    finishRegistration({ id: 20 });
    expect(await screen.findByText("Dashboard destination")).toBeInTheDocument();
    expect(api).toHaveBeenCalledTimes(2);
  });

  it("FE-R14 clears a registration error when a later retry succeeds", async () => {
    const user = userEvent.setup();
    api.mockRejectedValueOnce(new Error("Try again"))
      .mockResolvedValueOnce({ id: 21 })
      .mockResolvedValueOnce({ access_token: "retry-registration-token" });
    renderRegistration();
    await fillRegistration(user);
    await user.click(screen.getByRole("button", { name: "Sign Up" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("Try again");
    await user.click(screen.getByRole("button", { name: "Sign Up" }));
    expect(await screen.findByText("Dashboard destination")).toBeInTheDocument();
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
    expect(api).toHaveBeenCalledTimes(3);
    expect(saveToken).toHaveBeenCalledExactlyOnceWith("retry-registration-token", false);
  });

  it("FE-R15 takes existing users to the login route", async () => {
    // Registration navigation is available without contacting the backend.
    const user = userEvent.setup();
    renderRegistration();
    await user.click(screen.getByRole("link", { name: "Log In" }));
    expect(screen.getByText("Login destination")).toBeInTheDocument();
    expect(api).not.toHaveBeenCalled();
  });
});
