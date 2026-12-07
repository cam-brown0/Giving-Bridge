/**
 * BetterWill — current wishlist, need-card and carousel regression suite.
 * FE-W01–W08, FE-N01–N04. These tests use the NEW December frontend code,
 * not the older category-filter mockup, which developers replaced.
 *
 * The search input currently has no filter logic; checking that it renders
 * and accepts typing is NOT claiming that searching actually works.
 * All images are inspected as DOM attributes, not network-loaded photos.
 */
import { afterEach, describe, expect, it } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Wishlists from "../pages/Wishlists";
import NeedCard from "../components/NeedCard";
import NeedCarousel from "../components/NeedCarousel";
import { CartProvider, useCart } from "../pages/CartContext";

const sample = {
  id: 90, title: "Sample Supply Kit", organization: "Example Nonprofit",
  story: "A volunteer needs supplies.", impact: "Helps a resident",
  funded: 3, goal: 10, price: 25, itemImage: "/images/sample.jpg",
};
function Observer() {
  const { cartItems } = useCart();
  return <output data-testid="cart-snapshot">{JSON.stringify(cartItems)}</output>;
}
function mount(ui) {
  return render(<CartProvider>{ui}<Observer /></CartProvider>);
}
function state() {
  return JSON.parse(screen.getByTestId("cart-snapshot").textContent);
}
afterEach(() => cleanup());

describe("Current wishlist catalog (four need carousels)", () => {
  it("FE-W01 renders all four distinct need categories", () => {
    mount(<Wishlists />);
    for (const label of ["Shelter Essentials", "Education & School", "Animal Care", "Food Security"]) {
      expect(screen.getByRole("heading", { name: label })).toBeInTheDocument();
    }
  });
  it("FE-W02 renders all 22 published needs with one add button per card", () => {
    mount(<Wishlists />);
    expect(screen.getAllByRole("button", { name: "Add To Cart" })).toHaveLength(22);
    expect(screen.getByRole("heading", { name: "Hygiene Kit" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Baby Formula Pack" })).toBeInTheDocument();
  });
  it("FE-W03 displays representative needs from different category groups", () => {
    mount(<Wishlists />);
    for (const name of ["Emergency Blanket", "Classroom Supply Kit", "Dog Food Bag", "Family Meal Box"]) {
      expect(screen.getByRole("heading", { name })).toBeInTheDocument();
    }
  });
  it("FE-W04 gives need photos descriptive alternative text", () => {
    mount(<Wishlists />);
    expect(screen.getByRole("img", { name: "Hygiene Kit" })).toHaveAttribute("src", "/images/hygiene-kit.jpg");
    expect(screen.getByRole("img", { name: "Dog Food Bag" })).toHaveAttribute("src", "/images/dog-food.jpg");
  });
  it("FE-W05 exposes a search field but does not claim unimplemented filtering", async () => {
    const user = userEvent.setup(); mount(<Wishlists />);
    const input = screen.getByPlaceholderText("Search needs...");
    await user.type(input, "coat");
    expect(input).toHaveValue("coat");
    // No onChange/filter implementation exists. This test intentionally
    // does NOT assert that results are filtered by this input.
  });
  it("FE-W06 adding the first need persists its correct details in the cart", async () => {
    const user = userEvent.setup(); mount(<Wishlists />);
    await user.click(screen.getAllByRole("button", { name: "Add To Cart" })[0]);
    expect(state()).toHaveLength(1);
    expect(state()[0]).toMatchObject({
      name: "Hygiene Kit", organization: "Rose Brooks Center", price: 25, quantity: 1,
    });
  });
  it("FE-W07 repeated selection increments the existing need quantity", async () => {
    const user = userEvent.setup(); mount(<Wishlists />);
    const button = screen.getAllByRole("button", { name: "Add To Cart" })[0];
    await user.click(button); await user.click(button);
    expect(state()).toHaveLength(1);
    expect(state()[0].quantity).toBe(2);
  });
  it("FE-W08 distinct needs remain distinct cart entries", async () => {
    const user = userEvent.setup(); mount(<Wishlists />);
    const buttons = screen.getAllByRole("button", { name: "Add To Cart" });
    await user.click(buttons[0]); await user.click(buttons[1]);
    expect(state().map(x => x.name)).toEqual(["Hygiene Kit", "Emergency Blanket"]);
  });
});
describe("Reusable need card and carousel", () => {
  it("FE-N01 displays a card's exact organization, impact, price and image alt", () => {
    mount(<NeedCard {...sample} />);
    expect(screen.getByRole("heading", { name: "Sample Supply Kit" })).toBeInTheDocument();
    expect(screen.getByText("Example Nonprofit")).toBeInTheDocument();
    expect(screen.getByText("Helps a resident")).toBeInTheDocument();
    expect(screen.getByText("$25")).toBeInTheDocument();
    expect(screen.getByRole("img", { name: "Sample Supply Kit" })).toHaveAttribute("src", sample.itemImage);
  });
  it("FE-N02 calculates a percentage bar from funded and goal", () => {
    mount(<NeedCard {...sample} />);
    const progressLabel = screen.getByText("3 of 10 funded");
    const bar = progressLabel.previousElementSibling?.firstElementChild;
    expect(bar).toHaveStyle({ width: "30%" });
  });
  it("FE-N03 adds the displayed card to cart via its real context action", async () => {
    const user = userEvent.setup(); mount(<NeedCard {...sample} />);
    await user.click(screen.getByRole("button", { name: "Add To Cart" }));
    expect(state()).toEqual([{
      name: sample.title, organization: sample.organization, impact: sample.impact,
      price: sample.price, quantity: 1,
    }]);
  });
  it("FE-N04 carousel renders supplied cards and handles an empty item list", () => {
    const x=render(
      <CartProvider><NeedCarousel title="Sample Needs" items={[sample]} /></CartProvider>,
    );
    expect(screen.getByRole("heading", { name: "Sample Needs" })).toBeInTheDocument();
    expect(screen.getAllByRole("button", { name: "Add To Cart" })).toHaveLength(1);
    x.rerender(<CartProvider><NeedCarousel title="No Needs" items={[]} /></CartProvider>);
    expect(screen.getByRole("heading", { name: "No Needs" })).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Add To Cart" })).not.toBeInTheDocument();
  });
});
