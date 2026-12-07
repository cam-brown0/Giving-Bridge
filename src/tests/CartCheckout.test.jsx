/**
 * BetterWill — cart, checkout display and thank-you component tests.
 *
 * FE-C01–C06, FE-CK01–CK04, FE-TY01–TY03. These use the actual current
 * CartContext, Checkout and Thankyou components, in MemoryRouter.
 * NO payment is processed: "Complete Purchase" currently just navigates.
 * Test its existing rendering/routing, NOT an invented paid transaction.
 */
import { afterEach, describe, expect, it } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import { CartProvider, useCart } from "../pages/CartContext";
import Checkout from "../pages/Checkout";
import ThankYou from "../pages/Thankyou";

const hygiene = { name: "Hygiene Kit", organization: "Rose Brooks Center", impact: "Essentials for one resident", price: 25 };
const blanket = { name: "Blanket", organization: "Sheffield Place", impact: "Warmth for one guest", price: 30 };

/* Test-only buttons exercise the real context API, without mocking it. */
function CartControls() {
  const { cartItems, addToCart, removeFromCart } = useCart();
  return (
    <section aria-label="Test cart controls">
      <button onClick={() => addToCart(hygiene)}>Add Hygiene</button>
      <button onClick={() => addToCart(blanket)}>Add Blanket</button>
      <button onClick={() => removeFromCart("Hygiene Kit")}>Remove Hygiene</button>
      <output data-testid="cart-state">{JSON.stringify(cartItems)}</output>
    </section>
  );
}
function renderFlow(start = "/checkout") {
  return render(
    <MemoryRouter initialEntries={[start]}>
      <CartProvider>
        <CartControls />
        <Routes>
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/thank-you" element={<ThankYou />} />
          <Route path="/" element={<h1>Home destination</h1>} />
        </Routes>
      </CartProvider>
    </MemoryRouter>,
  );
}
const cart = () => JSON.parse(screen.getByTestId("cart-state").textContent);
afterEach(() => cleanup());

describe("CartProvider state (real React context)", () => {
  it("FE-C01 starts with an empty cart", () => {
    renderFlow();
    expect(cart()).toEqual([]);
  });
  it("FE-C02 adds a complete item with initial quantity one", async () => {
    const user = userEvent.setup(); renderFlow();
    await user.click(screen.getByRole("button", { name: "Add Hygiene" }));
    expect(cart()).toEqual([{ ...hygiene, quantity: 1 }]);
  });
  it("FE-C03 increases quantity instead of duplicating an existing name", async () => {
    const user = userEvent.setup(); renderFlow();
    await user.click(screen.getByRole("button", { name: "Add Hygiene" }));
    await user.click(screen.getByRole("button", { name: "Add Hygiene" }));
    expect(cart()).toEqual([{ ...hygiene, quantity: 2 }]);
  });
  it("FE-C04 stores different items as separate entries", async () => {
    const user = userEvent.setup(); renderFlow();
    await user.click(screen.getByRole("button", { name: "Add Hygiene" }));
    await user.click(screen.getByRole("button", { name: "Add Blanket" }));
    expect(cart()).toHaveLength(2);
    expect(cart().map(x => x.name)).toEqual(["Hygiene Kit", "Blanket"]);
  });
  it("FE-C05 removes only the selected item and retains the other", async () => {
    const user = userEvent.setup(); renderFlow();
    await user.click(screen.getByRole("button", { name: "Add Hygiene" }));
    await user.click(screen.getByRole("button", { name: "Add Blanket" }));
    await user.click(screen.getByRole("button", { name: "Remove Hygiene" }));
    expect(cart()).toEqual([{ ...blanket, quantity: 1 }]);
  });
  it("FE-C06 removing a nonexistent item leaves the empty cart unchanged", async () => {
    const user = userEvent.setup(); renderFlow();
    await user.click(screen.getByRole("button", { name: "Remove Hygiene" }));
    expect(cart()).toEqual([]);
  });
});

describe("Checkout price display — NOT real payment execution", () => {
  it("FE-CK01 shows empty-cart copy and hides payment fields", () => {
    renderFlow();
    expect(screen.getByText("Your cart is currently empty.")).toBeInTheDocument();
    expect(screen.getByText("$0")).toBeInTheDocument();
    expect(screen.queryByPlaceholderText("Card Number")).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Complete Purchase" })).not.toBeInTheDocument();
  });
  it("FE-CK02 totals two separate need prices correctly", async () => {
    const user = userEvent.setup(); renderFlow();
    await user.click(screen.getByRole("button", { name: "Add Hygiene" }));
    await user.click(screen.getByRole("button", { name: "Add Blanket" }));
    expect(screen.getByText("$55")).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Hygiene Kit" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Blanket" })).toBeInTheDocument();
  });
  it("FE-CK03 multiplies quantity into totals without duplicating display rows", async () => {
    const user = userEvent.setup(); renderFlow();
    await user.click(screen.getByRole("button", { name: "Add Hygiene" }));
    await user.click(screen.getByRole("button", { name: "Add Hygiene" }));
    expect(screen.getByText("$50")).toBeInTheDocument();
    expect(screen.getByText("$25 × 2")).toBeInTheDocument();
    expect(screen.getAllByRole("heading", { name: "Hygiene Kit" })).toHaveLength(1);
  });
  it("FE-CK04 shows card-input placeholders and navigates to success when clicked", async () => {
    // Current implementation ONLY navigates; this is not a transaction test.
    const user = userEvent.setup(); renderFlow();
    await user.click(screen.getByRole("button", { name: "Add Hygiene" }));
    for (const placeholder of ["Cardholder Name", "Card Number", "MM/YY", "CVV"]) {
      expect(screen.getByPlaceholderText(placeholder)).toBeInTheDocument();
    }
    await user.click(screen.getByRole("button", { name: "Complete Purchase" }));
    expect(screen.getByRole("heading", { name: "Thank You!" })).toBeInTheDocument();
    expect(cart()).toHaveLength(1); // No cart clearing is implemented.
  });
});

describe("Thank-you route (UI only)", () => {
  it("FE-TY01 lists saved items with recipient, impact and quantity", async () => {
    const user = userEvent.setup(); renderFlow();
    await user.click(screen.getByRole("button", { name: "Add Hygiene" }));
    await user.click(screen.getByRole("button", { name: "Add Hygiene" }));
    // Current checkout button navigates without processing a charge.
    await user.click(screen.getByRole("button", { name: "Complete Purchase" }));
    expect(screen.getByText(/Recipient: Rose Brooks Center/)).toBeInTheDocument();
    expect(screen.getByText("Quantity: 2")).toBeInTheDocument();
    expect(screen.getByText("Essentials for one resident")).toBeInTheDocument();
  });
  it("FE-TY02 returns home from the thank-you page", async () => {
    const user = userEvent.setup(); renderFlow("/thank-you");
    await user.click(screen.getByRole("button", { name: "Return Home" }));
    expect(screen.getByRole("heading", { name: "Home destination" })).toBeInTheDocument();
  });
  it("FE-TY03 displays existing confirmation UI with an empty cart", () => {
    // This reveals a product-acceptance gap: the page is currently reachable
    // without a completed transaction, NOT evidence that payment succeeded.
    renderFlow("/thank-you");
    expect(screen.getByRole("heading", { name: "Thank You!" })).toBeInTheDocument();
    expect(screen.queryByText(/Quantity:/)).not.toBeInTheDocument();
  });
});
