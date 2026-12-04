import { Globe, House, ShoppingCart } from "lucide-react";
import { Link, NavLink } from "react-router-dom";
import { useState } from "react";
import { useCart } from "../pages/CartContext";

export default function Header() {

    const { cartItems, removeFromCart } =
      useCart();
const [cartOpen, setCartOpen] = useState(false);

  return (
    <header

      className="
        sticky
        top-0
        z-50
        bg-white/90
        backdrop-blur-md
        border-b
        border-gray-200
      "
    >
      <div className="max-w-7xl mx-auto px-8 h-16 flex items-center justify-between">
      <Link
        to="/"
        className="text-3xl font-bold"
      >
        Better<span className="text-green-500">Will</span>
      </Link>

     <nav className="hidden md:flex gap-8 text-sm font-medium">
        <NavLink to="/wishlists">
          Discover
        </NavLink>

        <NavLink to="/how-it-works">
          How It Works
        </NavLink>

        <NavLink to="/impact">
          Impact
        </NavLink>
        </nav>
      <div className="flex items-center gap-3">
          <NavLink
            to="/settings"
            className="hover:text-green-500"
          >
            Settings
          </NavLink>
        <NavLink
          to="/login"
          className={({ isActive }) =>
            `px-5 py-2 transition-colors duration-200 ${
              isActive
                ? "text-green-500 font-semibold"
                : "text-black hover:text-green-500"
            }`
          }
        >
          Log In
        </NavLink>

        <Link to="/register">
          <button className="
                                  bg-black
                                        text-white
                                        px-5
                                        py-2
                                        rounded-full
                                        text-sm
                                        hover:bg-green-500
                                        transition
                                ">
            Join Betterwill
          </button>
          </Link>
          <div className="relative">
          <button
            onClick={() =>
              setCartOpen(!cartOpen)
            }
            className="relative"
          >
            <ShoppingCart />

            <span className="
              absolute
              -top-2
              -right-2
              bg-orange-500
              text-white
              rounded-full
              text-xs
              w-5
              h-5
              flex
              items-center
              justify-center
            ">
              {cartItems.length}
            </span>
          </button>
          {cartOpen && (
            <div
              className="
                absolute
                right-0
                top-10
                w-80
                bg-white
                rounded-2xl
                shadow-xl
                p-4
                z-50
              "
            >
              <h3 className="font-semibold text-lg">
                Your Cart
              </h3>

              {cartItems.length === 0 ? (
                <p className="text-gray-500 mt-3">
                  Your cart is empty.
                </p>
              ) : (
                cartItems.map((item) => (
                  <div
                    key={item.name}
                    className="flex justify-between items-start mt-3"
                  >
                    <div>
                      <p className="font-medium">
                        {item.name}
                      </p>

                      <p className="text-xs text-green-600">
                        {item.organization}
                      </p>

                      <p className="text-sm text-gray-500">
                        x{item.quantity} · ${item.price} each
                      </p>
                    </div>

                    <div className="text-right">
                      <p>
                        ${item.price * item.quantity}
                      </p>

                      <button
                        onClick={() =>
                          removeFromCart(item.name)
                        }
                        className="text-red-500 text-sm"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))
              )}

              <hr className="my-4" />

              <div className="flex justify-between font-bold">
                <span>Total</span>

                <span>
                  $
                  {cartItems.reduce(
                    (sum, item) =>
                      sum + item.price * item.quantity,
                    0
                  )}
                </span>
              </div>


              <Link to="/checkout">
                <button
                  className="
                    mt-4
                    w-full
                    bg-green-500
                    text-white
                    py-3
                    rounded-full
                  "
                >
                  Checkout
                </button>
              </Link>


            </div>
          )} </div>
        </div>
      </div>
    </header>
  );
}