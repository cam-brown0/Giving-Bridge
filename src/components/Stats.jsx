// components/Stats.jsx
const stats = [
  {
    value: "13,482",
    label: "Wishes made possible",
  },
  {
    value: "$2.4M",
    label: "In everyday kindness",
  },
  {
    value: "8,200+",
    label: "People giving together",
  },
  {
    value: "100%",
    label: "Verified wishlists",
  },
];

export default function Stats() {
  return (
    <section className="max-w-7xl mx-auto px-8">
      <div className="bg-[#f4f1ea] rounded-3xl grid md:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="p-8 text-center"
          >
            <h2 className="text-4xl font-bold">
              {stat.value}
            </h2>

            <p className="text-gray-500 mt-2">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}