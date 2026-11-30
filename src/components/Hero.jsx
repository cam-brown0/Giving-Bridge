export default function Hero() {
  return (
    <section className="max-w-7xl mx-auto px-8 py-16 grid lg:grid-cols-2 gap-12 items-center">
      <div>
        <p className="uppercase text-xs tracking-widest text-gray-500">
          A little kindness goes a long way
        </p>

        <h1 className="text-6xl md:text-7xl font-black mt-4">
          Small Gifts.
          <br />
          Big <span className="text-green-500">Impact.</span>
        </h1>

        <p className="text-gray-600 mt-6 text-lg">
          Turn someone's someday into today.
          Give to real wishes. See the difference you make.
        </p>

        <div className="mt-8 flex gap-4">
          <button className="bg-orange-500 text-white px-6 py-3 rounded-full">
            Start Giving
          </button>

          <button className="bg-white px-6 py-3 rounded-full border">
            Create Wishlist
          </button>
        </div>
      </div>

      <img
        src="/images/hero-person.png"
        alt="Giving Bridge Hero"
        className="rounded-3xl w-full h-[500px] object-cover"
      />
    </section>
  );
}