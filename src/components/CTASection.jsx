export default function CTASection() {
  return (
    <section className="bg-black text-white py-28">
      <div className="max-w-4xl mx-auto text-center">
        <p className="uppercase text-xs tracking-widest text-gray-400">
          A BETTER WORLD STARTS SMALL
        </p>

        <h2 className="text-6xl font-bold mt-6">
          The next big thing
          <br />
          could be a small gift.
        </h2>

        <p className="mt-6 text-gray-400">
          Someone's next chapter is waiting.
          Be a part of it.
        </p>

        <div className="flex justify-center gap-4 mt-10">
          <button className="bg-orange-500 px-6 py-3 rounded-full">
            Start Giving
          </button>

          <button className="bg-white text-black px-6 py-3 rounded-full">
            Create Wishlist
          </button>
        </div>
      </div>
    </section>
  );
}