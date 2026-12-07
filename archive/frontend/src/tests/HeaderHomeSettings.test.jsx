/**
 * BetterWill — current header/cart, homepage and settings UI coverage.
 * FE-H01–H05, FE-HOME01–02, FE-S01–S04.
 *
 * Only asserts behavior that exists in today's development source.
 * No claim of settings persistence, real payment or completed routes.
 */
import { afterEach, describe, expect, it } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { CartProvider, useCart } from "../pages/CartContext";
import Header from "../components/Header";
import Home from "../pages/Home";
import Settings from "../pages/Settings";

const item = { name: "Winter Blanket", organization: "Example Shelter", impact: "Warmth", price: 30 };
function TestCartControls() {
  const { addToCart } = useCart();
  return <button onClick={() => addToCart(item)}>Add Test Blanket</button>;
}
function renderHeader() {
  return render(
    <MemoryRouter initialEntries={["/"]}>
      <CartProvider>
        <Header /><TestCartControls />
      </CartProvider>
    </MemoryRouter>,
  );
}
function cartToggle() {
  // Current Header has an icon-only button WITHOUT an accessible label.
  // This scoped selector documents present behavior, not an a11y pass.
  return document.querySelector("header button.relative");
}
afterEach(() => cleanup());

describe("Header and visible shopping cart", () => {
  it("FE-H01 includes expected main navigation destinations", () => {
    renderHeader();
    const links = [
      ["Discover", "/wishlists"], ["Settings", "/settings"], ["Log In", "/login"],
      ["How It Works", "/how-it-works"], ["Impact", "/impact"],
    ];
    for (const [text,href] of links) {
      expect(screen.getByRole("link", { name: text })).toHaveAttribute("href", href);
    }
    // Navigation destinations are not automatically confirmed implemented.
  });
  it("FE-H02 opens and closes the empty cart panel", async () => {
    const user = userEvent.setup(); renderHeader();
    expect(screen.queryByText("Your cart is empty.")).not.toBeInTheDocument();
    await user.click(cartToggle());
    expect(screen.getByText("Your cart is empty.")).toBeInTheDocument();
    await user.click(cartToggle());
    expect(screen.queryByText("Your cart is empty.")).not.toBeInTheDocument();
  });
  it("FE-H03 displays a new cart line, price and calculated total", async () => {
    const user = userEvent.setup(); renderHeader();
    await user.click(screen.getByRole("button", { name: "Add Test Blanket" }));
    await user.click(cartToggle());
    expect(screen.getByText("Winter Blanket")).toBeInTheDocument();
    expect(screen.getByText(/x1 · \$30 each/)).toBeInTheDocument();
    // $30 appears both as line total and grand total, so there are two
    // legitimate matching text nodes; getByText() would be ambiguous.
    expect(screen.getAllByText("$30")).toHaveLength(2);
    expect(screen.getByRole("link", { name: "Checkout" })).toHaveAttribute("href", "/checkout");
  });
  it("FE-H04 aggregates repeated additions in the cart panel", async () => {
    const user = userEvent.setup(); renderHeader();
    await user.click(screen.getByRole("button", { name: "Add Test Blanket" }));
    await user.click(screen.getByRole("button", { name: "Add Test Blanket" }));
    await user.click(cartToggle());
    expect(screen.getByText(/x2 · \$30 each/)).toBeInTheDocument();
    expect(screen.getByText("$60")).toBeInTheDocument();
  });
  it("FE-H05 removes the item from the visible panel and resets the total", async () => {
    const user = userEvent.setup(); renderHeader();
    await user.click(screen.getByRole("button", { name: "Add Test Blanket" }));
    await user.click(cartToggle());
    await user.click(screen.getByRole("button", { name: "Remove" }));
    expect(screen.getByText("Your cart is empty.")).toBeInTheDocument();
    expect(screen.getByText("$0")).toBeInTheDocument();
  });
});

describe("Home page and section smoke checks", () => {
  it("FE-HOME01 renders current landing-page sections without throwing", () => {
    render(<MemoryRouter><Home /></MemoryRouter>);
    expect(screen.getAllByRole("heading").length).toBeGreaterThanOrEqual(3);
    expect(document.querySelector("footer")).toBeInTheDocument();
  });
  it("FE-HOME02 renders the current homepage with nonempty visible text", () => {
    render(<MemoryRouter><Home /></MemoryRouter>);
    expect(document.querySelector("main, section")).toBeInTheDocument();
    expect(document.body.textContent.length).toBeGreaterThan(100);
  });
});

describe("Settings prototype (UI only, no persistence)", () => {
  it("FE-S01 renders current profile, password and preferences sections", () => {
    render(<Settings />);
    for (const title of ["Settings", "Profile Information", "Organization Affiliation", "Password & Security", "Appearance", "Notifications", "Causes I Care About"]) {
      expect(screen.getByRole("heading", { name: title })).toBeInTheDocument();
    }
  });
  it("FE-S02 includes the current inputs and save/action buttons", () => {
    render(<Settings />);
    for(const name of ["First Name", "Last Name", "Email Address", "Current Password", "New Password", "Confirm New Password"]) {
      expect(screen.getByPlaceholderText(name)).toBeInTheDocument();
    }
    for(const name of ["Save Profile", "Save Organization", "Update Password"]) {
      expect(screen.getByRole("button", { name })).toBeInTheDocument();
    }
    // These buttons have no persistence handlers yet. This test does not
    // consider account updates implemented.
  });
  it("FE-S03 toggles the existing appearance switch's visual class", async () => {
    const user = userEvent.setup(); render(<Settings />);
    const toggle = document.querySelector("button.w-16");
    expect(toggle).toHaveClass("bg-gray-300");
    await user.click(toggle);
    expect(toggle).toHaveClass("bg-green-500");
    await user.click(toggle);
    expect(toggle).toHaveClass("bg-gray-300");
    // Actual site-wide theme persistence is not implemented.
  });
  it("FE-S04 renders nine selectable notification/interest checkboxes", async () => {
    const user = userEvent.setup(); render(<Settings />);
    const boxes = screen.getAllByRole("checkbox");
    expect(boxes).toHaveLength(9);
    await user.click(boxes[0]);
    expect(boxes[0]).toBeChecked();
    await user.click(boxes[0]);
    expect(boxes[0]).not.toBeChecked();
  });
});
