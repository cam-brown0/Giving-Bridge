/**
 * BetterWill — source-level routing contracts FE-RT01–FE-RT03.
 *
 * Keep these tests independent of importing App.jsx. In particular, a
 * missing/case-mismatched import would stop React/Vite test collection
 * before the suite could explain which route target is broken.
 *
 * These are SOURCE contracts, not user navigation/browser tests.
 * FE-RT01 and FE-RT02 are intentionally strict; failures indicate a
 * genuinely missing route/import. Do not simply weaken a failing assertion.
 */
import { describe, expect, it } from "vitest";
import { readFileSync, existsSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const appPath = fileURLToPath(new URL("../App.jsx", import.meta.url));
const headerPath = fileURLToPath(new URL("../components/Header.jsx", import.meta.url));
const app = readFileSync(appPath, "utf8");
const header = readFileSync(headerPath, "utf8");

/** Find exact-cased, local App.jsx ES module import targets. */
function importedFiles() {
  return [...app.matchAll(/from\s+["'](\.[^"']+)["']/g)]
    .map((m) => m[1]);
}
function existsWithExactCase(spec) {
  const full = resolve(dirname(appPath), spec);
  return [full, full + ".js", full + ".jsx", full + ".ts", full + ".tsx", resolve(full, "index.jsx")]
    .some(existsSync);
}

describe("Actual App.jsx and Header.jsx route contracts", () => {
  it("FE-RT01 uses resolvable case-exact local imports", () => {
    const unresolved = importedFiles().filter((spec) => !existsWithExactCase(spec));
    // Linux CI distinguishes ThankYou.jsx from Thankyou.jsx; Windows may not.
    expect(unresolved, "Every local App.jsx import must resolve on Linux").toEqual([]);
  });
  it("FE-RT02 does not link to nonexistent main application routes", () => {
    // Discover the explicit static NavLink/Link hrefs in Header.jsx and the
    // Route paths in the actual app, not a copied list of desired routes.
    const links = [...header.matchAll(/(?:NavLink|Link)\s+to=["'](\/[^"']+)["']/g)]
      .map((m) => m[1]);
    const routes = [...app.matchAll(/<Route\s+path=["'](\/[^"']+)["']/g)]
      .map((m) => m[1]);
    const absent = [...new Set(links)].filter((path) => !routes.includes(path));
    expect(absent, "Navigation should not point to unregistered routes").toEqual([]);
  });
  it("FE-RT03 registers current checkout, thank-you and settings routes", () => {
    for (const route of ["/checkout", "/thank-you", "/settings", "/wishlists", "/login", "/register"]) {
      expect(app).toContain('path="' + route + '"');
    }
  });
});
