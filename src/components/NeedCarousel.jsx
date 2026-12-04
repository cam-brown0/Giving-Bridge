import NeedCard from "./NeedCard";

export default function NeedCarousel({
  title,
  items,
}) {
  return (
    <section className="mb-16">
      <h2 className="text-3xl font-bold mb-6">
        {title}
      </h2>

      <div className="flex gap-6 overflow-x-auto pb-4">
        {items.map((item) => (
          <NeedCard
            key={item.id}
            {...item}
          />
        ))}
      </div>
    </section>
  );
}