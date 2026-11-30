// components/WishlistSection.jsx

import WishlistCard from "./WishlistCard";

export default function WishlistSection() {
  return (
    <section className="max-w-7xl mx-auto px-8 py-28">
      <h2 className="text-5xl font-bold">
        A little help.
        <br />
        A whole new chapter.
      </h2>

      <p className="text-gray-500 mt-4">
        Behind every wishlist is a person,
        a purpose, and a possibility.
      </p>

      <div className="grid lg:grid-cols-3 gap-8 mt-12">
        <WishlistCard
          image="/images/maya-story.png"
          title="A fresh start for Maya"
          raised={640}
          goal={800}
        />

        <WishlistCard
          image="/images/classroom.png"
          title="Bright starts in the classroom"
          raised={1260}
          goal={2000}
        />

        <WishlistCard
          image="/images/community-food.png"
          title="More meals. More belonging."
          raised={920}
          goal={1500}
        />
      </div>
    </section>
  );
}