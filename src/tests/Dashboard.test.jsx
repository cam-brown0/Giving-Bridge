/**
 * BetterWill — dashboard authentication / logout tests (FE-D01 .. FE-D10).
 *
 * Test the actual Dashboard.jsx in a lightweight MemoryRouter.
 * All remote API calls and browser-token helpers are mocked, not the
 * component's React state or its navigation logic. This keeps the tests
 * executable while the real backend and donation features evolve.
 *
 * We deliberately DO NOT test the unfinished "Make a Donation" workflow or
 * claim the hard-coded impact figures are accurate: they say "Sample data".
 * Every ID is stable and uses ARRANGE -> ACT -> ASSERT comments.
 */
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import Dashboard from "../pages/Dashboard";
import { api } from "../api";
import { getToken, clearToken } from "../auth";

vi.mock("../api", () => ({ api: vi.fn() }));
vi.mock("../auth", () => ({ getToken: vi.fn(), clearToken: vi.fn() }));

const profile = { id: 10, first_name: "Jordan", last_name: "Rivera", email: "jordan@example.com", role: "donor" };

function renderDashboard() {
  return render(
    <MemoryRouter initialEntries={["/dashboard"]}>
      <Routes>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/login" element={<p>Login destination</p>} />
      </Routes>
    </MemoryRouter>,
  );
}

describe("BetterWill dashboard access and logout", () => {
  beforeEach(() => {
    vi.resetAllMocks();
    // Most tests begin with an authenticated user. Missing-token tests
    // explicitly replace this value with null.
    getToken.mockReturnValue("valid-dashboard-token");
  });
  afterEach(() => cleanup());

  it("FE-D01 redirects to login without requesting a profile when no token exists", async () => {
    // ARRANGE: unauthenticated visitor opens a protected dashboard URL.
    getToken.mockReturnValue(null);
    renderDashboard();
    // ASSERT: API must not be called when a token is absent.
    expect(await screen.findByText("Login destination")).toBeInTheDocument();
    expect(api).not.toHaveBeenCalled();
    expect(clearToken).not.toHaveBeenCalled();
  });

  it("FE-D02 requests the logged-in profile with the current bearer token", async () => {
    // ARRANGE: a saved token and a successful /users/me API response.
    api.mockResolvedValueOnce(profile);
    renderDashboard();
    // ACT: effect loads the current user's profile.
    expect(await screen.findByRole("heading", { name: "Welcome, Jordan!" })).toBeInTheDocument();
    // ASSERT: correct path and exact token; no other endpoint called.
    expect(getToken).toHaveBeenCalledTimes(1);
    expect(api).toHaveBeenCalledExactlyOnceWith("/users/me", { token: "valid-dashboard-token" });
    expect(clearToken).not.toHaveBeenCalled();
  });

  it("FE-D03 shows a loading state until the profile request completes", async () => {
    // ARRANGE: suspend the mocked API rather than relying on sleep/timers.
    let resolveProfile;
    api.mockImplementationOnce(() => new Promise(resolve => { resolveProfile = resolve; }));
    renderDashboard();
    // ASSERT: do not reveal user data before the request returns.
    expect(screen.getByText("Loading...")).toBeInTheDocument();
    expect(screen.queryByText("jordan@example.com")).not.toBeInTheDocument();
    // ACT: finish the controlled request.
    resolveProfile(profile);
    expect(await screen.findByRole("heading", { name: "Welcome, Jordan!" })).toBeInTheDocument();
    expect(screen.queryByText("Loading...")).not.toBeInTheDocument();
  });

  it("FE-D04 displays the returned user's first name and email, not mock placeholders", async () => {
    // ARRANGE: different API user than any other test; check real data flow.
    api.mockResolvedValueOnce({ ...profile, first_name: "Alex", email: "alex@example.org" });
    renderDashboard();
    // ASSERT: profile fields come from the API response.
    expect(await screen.findByRole("heading", { name: "Welcome, Alex!" })).toBeInTheDocument();
    expect(screen.getByText("You are logged in as alex@example.org.")).toBeInTheDocument();
    expect(screen.queryByText("You are logged in as jordan@example.com.")).not.toBeInTheDocument();
  });

  it("FE-D05 clears the token and redirects when the server rejects it", async () => {
    // ARRANGE: simulate an expired/invalid bearer token (e.g. 401 response).
    api.mockRejectedValueOnce(Object.assign(new Error("Unauthorized"), { status: 401 }));
    renderDashboard();
    // ASSERT: no protected dashboard remains shown after rejection.
    expect(await screen.findByText("Login destination")).toBeInTheDocument();
    expect(clearToken).toHaveBeenCalledTimes(1);
    expect(api).toHaveBeenCalledExactlyOnceWith("/users/me", { token: "valid-dashboard-token" });
    expect(screen.queryByRole("heading", { name: /Welcome,/ })).not.toBeInTheDocument();
  });

  it("FE-D06 handles a network outage without leaving a stale authenticated page", async () => {
    // ARRANGE: the request fails before any profile response is available.
    api.mockRejectedValueOnce(new Error("Can't reach the server"));
    renderDashboard();
    // ASSERT: current implementation invalidates the token and redirects.
    expect(await screen.findByText("Login destination")).toBeInTheDocument();
    expect(clearToken).toHaveBeenCalledTimes(1);
  });

  it("FE-D07 logs out, clears credentials, and navigates to login", async () => {
    // ARRANGE: load the dashboard and then click the actual logout button.
    const user = userEvent.setup();
    api.mockResolvedValueOnce(profile);
    renderDashboard();
    expect(await screen.findByRole("heading", { name: "Welcome, Jordan!" })).toBeInTheDocument();
    // ACT: click Log out, not a mock navigation shortcut.
    await user.click(screen.getByRole("button", { name: "Log out" }));
    // ASSERT: token helper called, dashboard removed, login displayed.
    expect(clearToken).toHaveBeenCalledTimes(1);
    expect(screen.getByText("Login destination")).toBeInTheDocument();
    expect(screen.queryByText("jordan@example.com")).not.toBeInTheDocument();
  });

  it("FE-D08 clearly marks donation statistics as sample data", async () => {
    // Requirement for the incomplete dashboard: prototype figures must not
    // be presented as verified live totals. We do not test their accuracy.
    api.mockResolvedValueOnce(profile);
    renderDashboard();
    expect(await screen.findByText("Your Impact Summary")).toBeInTheDocument();
    expect(screen.getByText("Sample data")).toBeInTheDocument();
    expect(screen.getByText(/Donations Made: 12/)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Make a Donation" })).toBeInTheDocument();
  });

  it("FE-D09 safely renders HTML-like text from a profile as plain text", async () => {
    // ARRANGE: a user-supplied name contains markup-like characters.
    // React should escape them instead of inserting a real image/script.
    const textName = "<img src=x onerror=alert(1)>";
    api.mockResolvedValueOnce({ ...profile, first_name: textName });
    renderDashboard();
    const heading = await screen.findByRole("heading", { level: 1 });
    // ASSERT: the text is visible, but no executable DOM element was created.
    expect(heading).toHaveTextContent(textName);
    expect(heading.querySelector("img")).toBeNull();
    expect(heading.querySelector("script")).toBeNull();
  });

  it("FE-D10 does not retain a prior user's profile after remounting the dashboard", async () => {
    // ARRANGE: emulate logging in as two different users in sequence.
    getToken.mockReset().mockReturnValueOnce("first-token").mockReturnValueOnce("second-token");
    api.mockResolvedValueOnce(profile)
      .mockResolvedValueOnce({ ...profile, first_name: "Morgan", email: "morgan@example.org" });
    // ACT: first user loads, unmounts; second user visits fresh instance.
    renderDashboard();
    expect(await screen.findByRole("heading", { name: "Welcome, Jordan!" })).toBeInTheDocument();
    cleanup();
    renderDashboard();
    // ASSERT: no previous profile leaks into the second dashboard.
    expect(await screen.findByRole("heading", { name: "Welcome, Morgan!" })).toBeInTheDocument();
    expect(screen.queryByText("You are logged in as jordan@example.com.")).not.toBeInTheDocument();
    expect(api).toHaveBeenNthCalledWith(2, "/users/me", { token: "second-token" });
  });
});
