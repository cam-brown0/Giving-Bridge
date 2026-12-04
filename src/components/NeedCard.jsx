import { useCart } from "../pages/CartContext";

export default function NeedCard({
  itemImage,
  organization,
  story,
  title,
  impact,
  funded,
  goal,
  price,
}) {
  const { addToCart } = useCart();

  const percent = (funded / goal) * 100;

  return (
    <div className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-lg transition min-w-[320px] max-w-[320px]">
      <img
        src={itemImage}
        alt={title}
        className="w-full h-56 object-cover"
      />

      <div className="p-5">
        <p className="text-green-600 text-sm font-semibold">
          {organization}
        </p>

        <p className="mt-3 text-sm text-gray-600">
          {story}
        </p>

        <h3 className="mt-4 text-xl font-bold">
          {title}
        </h3>

        <p className="mt-2 text-sm text-gray-500">
          {impact}
        </p>

        <div className="w-full bg-gray-200 rounded-full h-2 mt-4">
          <div
            className="bg-green-500 h-2 rounded-full"
            style={{ width: `${percent}%` }}
          />
        </div>

        <p className="text-sm text-gray-500 mt-2">
          {funded} of {goal} funded
        </p>

        <div className="flex justify-between items-center mt-5">
          <span className="text-2xl font-bold">
            ${price}
          </span>

          <button
            onClick={() =>
              addToCart({
                name: title,
                organization,
                impact,
                price,
              })
            }
            className="bg-green-500 text-white px-4 py-2 rounded-full"
          >
            Add To Cart
          </button>
        </div>
      </div>
    </div>
  );
}