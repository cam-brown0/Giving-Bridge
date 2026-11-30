export default function StorySection() {
  return (
    <section className="max-w-7xl mx-auto px-8 py-20">
      <h2 className="text-5xl font-bold">
        Not just wishes.
        <br />
        Turning points.
      </h2>

      <div className="mt-12 grid lg:grid-cols-2 overflow-hidden rounded-3xl bg-[#efece6]">
        <img
          src="/images/daniel-bike.png"
          alt="Daniel story"
          className="w-full h-[400px] object-cover"
        />

        <div className="p-12 flex flex-col justify-center">
          <p className="text-sm text-gray-400">
            DANIEL'S STORY
          </p>

          <h3 className="text-5xl font-bold mt-4">
            "It wasn't just a bike.
            It was my first day back at work."
          </h3>

          <p className="mt-6 text-gray-600">
            One wishlist. Twenty-three kind strangers.
            A whole new way forward.
          </p>

          <button className="mt-8 text-left font-semibold">
            Meet Daniel →
          </button>
        </div>
      </div>
    </section>
  );
}
