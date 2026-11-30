/**
 * BetterWill - browser token-storage tests for login.
 *
 * These tests exercise the REAL functions in src/auth.js (no API mock).
 * Login delegates storage to saveToken(token, remember), so checking these
 * utilities completes the login component's Remember me coverage.
 *
 * jsdom provides temporary browser-like localStorage and sessionStorage.
 * We never store real tokens, and each test clears both storage locations.
 */

import { beforeEach, describe, expect, it } from "vitest";
import { clearToken, getToken, saveToken } from "../auth";

const KEY = "betterwill_token";

describe("BetterWill login token storage", () => {
  beforeEach(() => {
    // ARRANGE for every test: start without a token so test order cannot
    // influence results or conceal a storage-related defect.
    localStorage.clear();
    sessionStorage.clear();
  });

  it("FE-A01 saves non-remembered logins in sessionStorage", () => {
    /**
     * ARRANGE: Create a fake token.
     * ACT: Call saveToken(token, false) as Login does by default.
     * ASSERT: Session storage contains it; local storage does not.
     */
    saveToken("session-only-token", false);

    expect(sessionStorage.getItem(KEY)).toBe("session-only-token");
    expect(localStorage.getItem(KEY)).toBeNull();
    expect(getToken()).toBe("session-only-token");
  });

  it("FE-A02 saves remembered logins in localStorage", () => {
    /**
     * ARRANGE: Simulate a user selecting Remember me.
     * ACT: Call saveToken(token, true).
     * ASSERT: The token persists in localStorage rather than sessionStorage.
     */
    saveToken("remembered-token", true);

    expect(localStorage.getItem(KEY)).toBe("remembered-token");
    expect(sessionStorage.getItem(KEY)).toBeNull();
    expect(getToken()).toBe("remembered-token");
  });

  it("FE-A03 replaces a previous login without leaving a stale token", () => {
    /**
     * Goal: Logging in again with a different Remember me preference must
     * remove the old token from its previous storage location.
     * ACT: First remember a login, then make a session-only login.
     * ASSERT: Only the newest token remains available.
     */
    saveToken("old-remembered-token", true);
    saveToken("current-session-token", false);

    expect(localStorage.getItem(KEY)).toBeNull();
    expect(sessionStorage.getItem(KEY)).toBe("current-session-token");
    expect(getToken()).toBe("current-session-token");
  });

  it("FE-A04 clears all stored tokens on logout or reset", () => {
    /**
     * Goal: clearToken removes stored credentials from BOTH locations.
     * ARRANGE: Put fake tokens in each storage location.
     * ACT: Call clearToken().
     * ASSERT: Neither storage location contains an active token.
     */
    localStorage.setItem(KEY, "fake-local-token");
    sessionStorage.setItem(KEY, "fake-session-token");

    clearToken();

    expect(localStorage.getItem(KEY)).toBeNull();
    expect(sessionStorage.getItem(KEY)).toBeNull();
    expect(getToken()).toBeNull();
  });
});
