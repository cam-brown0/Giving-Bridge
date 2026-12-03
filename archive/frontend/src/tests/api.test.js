/**
 * BetterWill — API client contract tests (FE-API01 .. FE-API12).
 *
 * Target: REAL src/api.js, without editing application code.
 *
 * Unlike the login/registration UI tests, this file does NOT mock api().
 * It replaces the global fetch boundary with a deterministic response so
 * requests, headers, JSON serialization, error status, and messages can
 * be verified without the unfinished FastAPI server running.
 *
 * The API_URL defaults to http://localhost:8000 in the test environment.
 * These tests are NOT cross-service integration or browser tests.
 */
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { api } from "../api";

/** Create the subset of a fetch Response that src/api.js actually consumes. */
function mockResponse(data, status = 200) {
  return {
    status,
    ok: status >= 200 && status < 300,
    json: vi.fn().mockResolvedValue(data),
  };
}

describe("BetterWill API request and error handling", () => {
  beforeEach(() => {
    // ARRANGE: intercept real fetch so test cases cannot send HTTP traffic.
    vi.stubGlobal("fetch", vi.fn());
  });

  afterEach(() => {
    // Restore global fetch for any other test file.
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it("FE-API01 makes an ordinary GET without a body or unexpected headers", async () => {
    // ARRANGE: server returns a simple JSON object.
    fetch.mockResolvedValueOnce(mockResponse({ status: "ok" }));
    // ACT: use the production api() helper's default options.
    const result = await api("/health");
    // ASSERT: correct configured base URL, method and absence of auth/body.
    expect(fetch).toHaveBeenCalledExactlyOnceWith("http://localhost:8000/health", {
      method: "GET", headers: {}, body: undefined,
    });
    expect(result).toEqual({ status: "ok" });
  });

  it("FE-API02 serializes POST request bodies as JSON with content type", async () => {
    const form = { first_name: "Jordan", email: "jordan@example.com" };
    fetch.mockResolvedValueOnce(mockResponse({ id: 4 }, 201));
    await api("/auth/register", { method: "POST", body: form });
    expect(fetch).toHaveBeenCalledExactlyOnceWith("http://localhost:8000/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
  });

  it("FE-API03 adds the exact Authorization header for authenticated GETs", async () => {
    fetch.mockResolvedValueOnce(mockResponse({ id: 4 }));
    await api("/users/me", { token: "fake-session-token" });
    expect(fetch).toHaveBeenCalledExactlyOnceWith("http://localhost:8000/users/me", {
      method: "GET",
      headers: { Authorization: "Bearer fake-session-token" },
      body: undefined,
    });
  });

  it("FE-API04 combines JSON content type and bearer token for authenticated POSTs", async () => {
    fetch.mockResolvedValueOnce(mockResponse({ created: true }, 201));
    await api("/future-protected-action", {
      method: "POST", body: { count: 2 }, token: "example-bearer",
    });
    expect(fetch).toHaveBeenCalledExactlyOnceWith("http://localhost:8000/future-protected-action", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer example-bearer",
      },
      body: JSON.stringify({ count: 2 }),
    });
  });

  it("FE-API05 returns parsed successful JSON data unchanged", async () => {
    // Check array data as well as object data, independent of UI components.
    const list = [{ id: 1, label: "A" }, { id: 2, label: "B" }];
    fetch.mockResolvedValueOnce(mockResponse(list));
    expect(await api("/items")).toEqual(list);
  });

  it("FE-API06 forwards human-readable HTTP 401 detail and the status code", async () => {
    fetch.mockResolvedValueOnce(mockResponse({ detail: "Incorrect email or password" }, 401));
    await expect(api("/auth/login", { method: "POST", body: { email: "bad@example.com" } }))
      .rejects.toMatchObject({
        message: "Incorrect email or password",
        status: 401,
      });
  });

  it("FE-API07 formats multiple FastAPI validation errors into a readable message", async () => {
    // FastAPI 422 responses frequently include locations and messages.
    fetch.mockResolvedValueOnce(mockResponse({
      detail: [
        { loc: ["body", "first_name"], msg: "Field required" },
        { loc: ["body", "last_name"], msg: "String is too short" },
      ],
    }, 422));
    await expect(api("/auth/register")).rejects.toMatchObject({
      message: "first name: Field required. last name: String is too short",
      status: 422,
    });
  });

  it("FE-API08 uses an HTTP-status fallback when the server supplies no detail", async () => {
    fetch.mockResolvedValueOnce(mockResponse({ message: "Unexpected internal state" }, 503));
    await expect(api("/health")).rejects.toMatchObject({
      message: "Something went wrong (503)", status: 503,
    });
  });

  it("FE-API09 translates a failed network request into a user-facing error", async () => {
    // ARRANGE: fetch rejects as it would for a network connection failure.
    fetch.mockRejectedValueOnce(new TypeError("Failed to fetch"));
    // ASSERT: the API helper intentionally hides raw browser error details.
    await expect(api("/users/me")).rejects.toThrow(
      "Can't reach the server. Is the backend running?",
    );
    expect(fetch).toHaveBeenCalledTimes(1);
  });

  it("FE-API10 returns null for a successful response with no JSON body", async () => {
    // This documents CURRENT behavior for 204-style responses; do not assume
    // a response body exists for every successful request.
    fetch.mockResolvedValueOnce({
      status: 204, ok: true,
      json: vi.fn().mockRejectedValue(new SyntaxError("Unexpected end of JSON input")),
    });
    expect(await api("/empty-result")).toBeNull();
  });

  it("FE-API11 reports HTTP status even when an error response is not valid JSON", async () => {
    fetch.mockResolvedValueOnce({
      status: 502, ok: false,
      json: vi.fn().mockRejectedValue(new SyntaxError("HTML instead of JSON")),
    });
    await expect(api("/health")).rejects.toMatchObject({
      message: "Something went wrong (502)", status: 502,
    });
  });

  it("FE-API12 renders validation detail without a field location safely", async () => {
    // Not every FastAPI detail element includes a loc array. Its message
    // should still be accessible without throwing a JavaScript TypeError.
    fetch.mockResolvedValueOnce(mockResponse({
      detail: [{ msg: "Invalid request body" }],
    }, 422));
    await expect(api("/auth/register")).rejects.toMatchObject({
      message: "Invalid request body", status: 422,
    });
  });
});
