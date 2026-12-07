import NeedCarousel from "../components/NeedCarousel";

const shelterNeeds = [
  {
    id: 1,
    organization: "Rose Brooks Center",
    story:
      "Families entering shelter often arrive with very few personal belongings.",
    title: "Hygiene Kit",
    impact:
      "Provides hygiene essentials for one resident for about a week.",
    funded: 3,
    goal: 10,
    price: 25,
    itemImage: "/images/hygiene-kit.jpg",
  },

  {
    id: 2,
    organization: "Sheffield Place",
    story:
      "Mothers rebuilding stable housing often need basic bedding.",
    title: "Emergency Blanket",
    impact:
      "Provides warmth and comfort for one shelter guest.",
    funded: 5,
    goal: 12,
    price: 30,
    itemImage: "/images/blanket.jpg",
  },

     {
       id: 3,
       organization: "Hope Faith",
       story:
         "Cold weather increases demand for clothing assistance.",
       title: "Winter Coat",
       impact:
         "Provides one shelter resident with a winter coat.",
       funded: 6,
       goal: 15,
       price: 45,
       itemImage: "/images/winter-coat.jpg",
     },

     {
       id: 4,
       organization: "Newhouse KC",
       story:
         "Residents need everyday household supplies after relocation.",
       title: "Laundry Bundle",
       impact:
         "Provides detergent and laundry supplies for one family.",
       funded: 2,
       goal: 12,
       price: 20,
       itemImage: "/images/laundry.jpg",
     },

     {
       id: 5,
       organization: "Rose Brooks Center",
       story:
         "Children often arrive needing immediate overnight necessities.",
       title: "Bed Sheet Set",
       impact:
         "Provides bedding for one child entering shelter.",
       funded: 4,
       goal: 10,
       price: 35,
       itemImage: "/images/sheets.jpg",
     },

     {
       id: 6,
       organization: "Sheffield Place",
       story:
         "Families need basic kitchen essentials while relocating.",
       title: "Kitchen Starter Kit",
       impact:
         "Helps a family establish a functioning kitchen.",
       funded: 3,
       goal: 14,
       price: 60,
       itemImage: "/images/kitchen-kit.jpg",
     },
   ];

const educationNeeds = [
  {
    id: 7,
    organization: "Operation Breakthrough",
    story:
      "Students need supplies to begin the school year prepared.",
    title: "School Backpack",
    impact:
      "Provides one student with a backpack and supplies.",
    funded: 4,
    goal: 15,
    price: 45,
    itemImage: "/images/backpack.jpg",
  },

  {
    id: 8,
    organization: "Center School District",
    story:
      "Classrooms need shared supplies for learning activities.",
    title: "Classroom Supply Kit",
    impact:
      "Supports multiple students in a classroom.",
    funded: 2,
    goal: 8,
    price: 35,
    itemImage: "/images/classroom-kit.jpg",
  },

  {
    id: 9,
    organization: "KC Public Schools",
    story:
      "Students benefit from reading resources at home.",
    title: "Reading Book Set",
    impact:
      "Provides educational books for elementary students.",
    funded: 1,
    goal: 10,
    price: 40,
    itemImage: "/images/books.jpg",
  },

  {
    id: 10,
    organization: "Operation Breakthrough",
    story:
      "Many students share limited technology resources.",
    title: "Calculator Pack",
    impact:
      "Supports classroom math activities.",
    funded: 6,
    goal: 12,
    price: 15,
    itemImage: "/images/calculator.jpg",
  },

  {
    id: 11,
    organization: "Kansas City Girls Prep",
    story:
      "Creative learning opportunities require additional supplies.",
    title: "Art Supply Bundle",
    impact:
      "Provides materials for classroom projects.",
    funded: 5,
    goal: 14,
    price: 30,
    itemImage: "/images/art-kit.jpg",
  },

  {
    id: 12,
    organization: "Center School District",
    story:
      "Students need headphones for modern learning environments.",
    title: "Student Headphones",
    impact:
      "Provides one classroom-ready headphone set.",
    funded: 3,
    goal: 20,
    price: 20,
    itemImage: "/images/headphones.jpg",
  },
];

const animalNeeds = [
  {
    id: 13,
    organization: "KC Pet Project",
    story:
      "Shelter animals require consistent nutrition every day.",
    title: "Dog Food Bag",
    impact:
      "Helps feed shelter dogs for approximately one week.",
    funded: 6,
    goal: 15,
    price: 20,
    itemImage: "/images/dog-food.jpg",
  },

  {
    id: 14,
    organization: "Wayside Waifs",
    story:
      "New rescues require immediate care supplies.",
    title: "Cat Litter Bundle",
    impact:
      "Provides clean living conditions for rescued cats.",
    funded: 3,
    goal: 10,
    price: 18,
    itemImage: "/images/cat-litter.jpg",
  },

  {
    id: 15,
    organization: "KC Pet Project",
    story:
      "Many dogs arrive without proper leashes or collars.",
    title: "Leash & Collar Set",
    impact:
      "Supports one rescued dog during adoption preparation.",
    funded: 5,
    goal: 12,
    price: 15,
    itemImage: "/images/leash.jpg",
  },

  {
    id: 16,
    organization: "Wayside Waifs",
    story:
      "Animals benefit from enrichment while waiting for adoption.",
    title: "Pet Toy Bundle",
    impact:
      "Provides mental stimulation for shelter animals.",
    funded: 4,
    goal: 15,
    price: 12,
    itemImage: "/images/pet-toys.jpg",
  },

  {
    id: 17,
    organization: "KC Pet Project",
    story:
      "Medical care often requires additional support supplies.",
    title: "Recovery Care Kit",
    impact:
      "Supports one animal after medical treatment.",
    funded: 2,
    goal: 10,
    price: 50,
    itemImage: "/images/recovery-kit.jpg",
  },

  {
    id: 18,
    organization: "Wayside Waifs",
    story:
      "Shelter animals need clean bedding every day.",
    title: "Pet Bedding Bundle",
    impact:
      "Provides comfortable bedding for multiple animals.",
    funded: 3,
    goal: 14,
    price: 35,
    itemImage: "/images/pet-bed.jpg",
  },
];

const foodNeeds = [
  {
    id: 19,
    organization: "Harvesters",
    story:
      "Many local families rely on food assistance every month.",
    title: "Family Meal Box",
    impact:
      "Provides meals for a family for several days.",
    funded: 9,
    goal: 20,
    price: 35,
    itemImage: "/images/meal-box.jpg",
  },

  {
    id: 20,
    organization: "Harvesters",
    story:
      "Parents with infants often face formula shortages.",
    title: "Baby Formula Pack",
    impact:
      "Provides essential nutrition support.",
    funded: 5,
    goal: 15,
    price: 40,
    itemImage: "/images/formula.jpg",
  },

  {
    id: 21,
    organization: "Community LINC",
    story:
      "Families transitioning into stable housing need pantry basics.",
    title: "Pantry Starter Box",
    impact:
      "Provides shelf-stable food essentials.",
    funded: 4,
    goal: 12,
    price: 25,
    itemImage: "/images/pantry.jpg",
  },

  {
    id: 22,
    organization: "Harvesters",
    story:
      "Fresh produce remains one of the most requested resources.",
    title: "Produce Bundle",
    impact:
      "Provides healthy food options for multiple households.",
    funded: 2,
    goal: 10,
    price: 30,
    itemImage: "/images/produce.jpg",
  },
];

export default function Wishlists() {
  return (
    <div className="bg-[#fafaf7] min-h-screen">
      <section className="max-w-7xl mx-auto px-8 py-8">
        <h1 className="text-4xl font-bold">
          Find a Need to Support
        </h1>

        <p className="text-gray-500 mt-3 max-w-2xl">
          Support verified needs from local Kansas
          City organizations. Every purchase directly
          helps fulfill a specific request.
        </p>

        <input
          placeholder="Search needs..."
          className="
            mt-6
            w-full
            max-w-xl
            border
            rounded-full
            px-6
            py-4
            bg-white
          "
        />
      </section>

      <section className="max-w-7xl mx-auto px-8">
        <NeedCarousel
          title="Shelter Essentials"
          items={shelterNeeds}
        />

        <NeedCarousel
          title="Education & School"
          items={educationNeeds}
        />

        <NeedCarousel
          title="Animal Care"
          items={animalNeeds}
        />

        <NeedCarousel
          title="Food Security"
          items={foodNeeds}
        />

      </section>
    </div>
  );
}