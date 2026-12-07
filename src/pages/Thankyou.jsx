import { Link } from "react-router-dom";
import { useCart } from "./CartContext";

export default function ThankYou() {
  const { cartItems } = useCart();

  return (
    <div className="bg-[#fafaf7] min-h-screen">
      <div className="max-w-3xl mx-auto px-8 py-20">
        <div className="bg-white rounded-3xl p-10 shadow-sm">
          <h1 className="text-5xl font-bold text-green-600">
            Thank You!
          </h1>

          <p className="mt-4 text-gray-600">
            Your purchases will help meet real
            needs in the Kansas City community.
          </p>

          <div className="mt-10 space-y-8">
            {cartItems.map((item) => (
              <div
                key={item.name}
                className="border-b pb-6"
              >
                <h3 className="font-bold text-xl">
                  ✓ {item.name}
                </h3>

                <p className="text-green-600 mt-2">
                  Recipient: {item.organization}
                </p>

                <p className="text-gray-600 mt-2">
                  {item.impact}
                </p>

                <p className="mt-2">
                  Quantity: {item.quantity}
                </p>
              </div>
            ))}
          </div>

          <Link to="/">
            <button className="mt-10 bg-black text-white px-8 py-4 rounded-full">
              Return Home
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}