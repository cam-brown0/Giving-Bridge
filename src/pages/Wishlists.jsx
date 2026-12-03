import { useState } from "react";

const categories = [
  "All",
  "Women's Shelters",
  "Homeless Shelters",
  "Animal Shelters",
  "Schools",
  "Food Pantries",
  "Youth Programs",
];

const organizations = [
  {
    name: "Rose Brooks Center",
    category: "Women's Shelters",
    image: "/images/rose-brooks.jpg",
    need: "Hygiene Kits",
    goal: "$750 needed",
  },
  {
    name: "Hope Faith KC",
    category: "Homeless Shelters",
    image: "/images/hope-faith.jpg",
    need: "Winter Blankets",
    goal: "$1,200 needed",
  },
  {
    name: "KC Pet Project",
    category: "Animal Shelters",
    image: "/images/kc-pet.jpg",
    need: "Dog Food",
    goal: "$900 needed",
  },
  {
    name: "Center School District",
    category: "Schools",
    image: "/images/school.jpg",
    need: "Classroom Supplies",
    goal: "$500 needed",
  },
  {
    name: "Harvesters",
    category: "Food Pantries",
    image: "/images/food-pantry.jpg",
    need: "Family Meal Boxes",
    goal: "$1,500 needed",
  },
  {
    name: "Operation Breakthrough",
    category: "Youth Programs",
    image: "/images/youth-program.jpg",
    need: "Backpacks",
    goal: "$600 needed",
  },
];

export default function Wishlists() {
  const [selectedCategory, setSelectedCategory] =
    useState("All");

  const filteredOrganizations =
    selectedCategory === "All"
      ? organizations
      : organizations.filter(
          (org) =>
            org.category === selectedCategory
        );

  return (
    <div className="min-h-screen bg-[#fafaf7]">
      {/* Hero */}
      <section className="max-w-7xl mx-auto pt-8 pb-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-6">
            Discover Wishlists
          </h1>

          <div className="bg-white border rounded-full px-5 py-4 max-w-2xl shadow-sm">
            <input
              type="text"
              placeholder="Search organizations, items, or categories"
              className="w-full outline-none"
            />
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-8 mb-10">
        <div className="flex gap-4 overflow-x-auto pb-4">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() =>
                setSelectedCategory(category)
              }
              className={`whitespace-nowrap px-6 py-3 rounded-full border transition ${
                selectedCategory === category
                  ? "bg-black text-white"
                  : "bg-white hover:bg-green-50"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </section>

      {/* Cards */}
      <section className="max-w-7xl mx-auto px-8 pb-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredOrganizations.map((org) => (
            <div
              key={org.name}
              className="
                bg-white
                rounded-3xl
                overflow-hidden
                shadow-sm
                hover:shadow-xl
                hover:-translate-y-1
                transition
              "
            >
              <img
                src={org.image}
                alt={org.name}
                className="w-full h-60 object-cover"
              />

              <div className="p-6">
                <p className="text-green-600 text-sm font-semibold">
                  {org.category}
                </p>

                <h2 className="text-2xl font-bold mt-2">
                  {org.name}
                </h2>

                <p className="text-gray-500 mt-4">
                  Current Need
                </p>

                <p className="font-semibold">
                  {org.need}
                </p>

                <div className="w-full bg-gray-200 rounded-full h-2 mt-5">
                  <div className="bg-green-500 h-2 rounded-full w-2/3"></div>
                </div>

                <p className="text-sm text-gray-500 mt-3">
                  {org.goal}
                </p>

                <button
                  className="
                    w-full
                    mt-5
                    bg-[#F97316]
                    text-white
                    py-3
                    rounded-full
                    hover:bg-orange-600
                    transition
                  "
                >
                  View Wishlist
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}