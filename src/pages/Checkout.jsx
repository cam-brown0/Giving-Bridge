import { useNavigate } from "react-router-dom";
import { useCart } from "./CartContext";

export default function Checkout() {
  const navigate = useNavigate();

  const { cartItems } = useCart();

  const total = cartItems.reduce(
    (sum, item) =>
      sum + item.price * item.quantity,
    0
  );

  return (
    <div className="bg-[#fafaf7] min-h-screen">
      <div className="max-w-3xl mx-auto px-8 py-16">
        <div className="bg-white rounded-3xl p-8 shadow-sm">
          <h1 className="text-4xl font-bold">
            Checkout
          </h1>

          <p className="text-gray-500 mt-2">
            Review your selected items before completing your purchase.
          </p>

          {/* Cart Items */}
          <div className="mt-8 space-y-6">
            {cartItems.length === 0 ? (
              <p className="text-gray-500">
                Your cart is currently empty.
              </p>
            ) : (
              cartItems.map((item) => (
                <div
                  key={item.name}
                  className="border-b pb-4"
                >
                  <h3 className="font-semibold text-lg">
                    {item.name}
                  </h3>

                  <p className="text-green-600 text-sm">
                    {item.organization}
                  </p>

                  <p className="text-gray-500 mt-2 text-sm">
                    {item.impact}
                  </p>

                  <p className="font-bold mt-2">
                    ${item.price} × {item.quantity}
                  </p>
                </div>
              ))
            )}
          </div>

          {/* Total */}
          <div className="flex justify-between items-center mt-8 text-2xl font-bold">
            <span>Total</span>

            <span>${total}</span>
          </div>

          {/* Card Information */}
          {cartItems.length > 0 && (
            <form className="mt-10 space-y-5">
              <h2 className="text-2xl font-semibold">
                Payment Information
              </h2>

              <input
                placeholder="Cardholder Name"
                className="w-full border rounded-xl px-4 py-3"
              />

              <input
                placeholder="Card Number"
                className="w-full border rounded-xl px-4 py-3"
              />

              <div className="grid grid-cols-2 gap-4">
                <input
                  placeholder="MM/YY"
                  className="border rounded-xl px-4 py-3"
                />

                <input
                  placeholder="CVV"
                  className="border rounded-xl px-4 py-3"
                />
              </div>

              <button
                type="button"
                onClick={() => navigate("/thank-you")}
                className="
                  w-full
                  bg-green-500
                  hover:bg-green-600
                  text-white
                  py-4
                  rounded-full
                  font-semibold
                  transition
                "
              >
                Complete Purchase
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}