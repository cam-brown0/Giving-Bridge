export default function WishlistCard({
    image,
  title,
  raised,
  goal,
}) {
  const percent = (raised / goal) * 100;

  return (
    <div className="bg-white rounded-3xl overflow-hidden shadow-sm">
      <img
        src={image}
        alt={title}
        className="h-52 w-full object-cover"
      />

      <div className="p-6">
        <h3 className="font-bold text-2xl">
          {title}
        </h3>

        <p className="mt-4 font-semibold">
          ${raised} raised
        </p>

        <div className="w-full bg-gray-200 rounded-full h-2 mt-3">
          <div
            className="bg-green-500 h-2 rounded-full"
            style={{ width: `${percent}%` }}
          />
        </div>

        <p className="text-gray-400 mt-2">
          of ${goal}
        </p>
      </div>
    </div>
  );
}