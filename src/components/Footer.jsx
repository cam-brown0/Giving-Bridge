export default function Footer() {
  return (
    <footer className="bg-white">
      <div className="max-w-7xl mx-auto px-8 py-10 flex flex-col md:flex-row justify-between">
        <div>
          <h3 className="font-bold text-2xl">
            GivingBridge
          </h3>

          <p className="text-gray-500 mt-2">
            A little kindness. A better world.
          </p>
        </div>

        <div className="flex gap-8 mt-6 md:mt-0">
          <a href="#">About</a>
          <a href="#">Trust & Safety</a>
          <a href="#">Privacy</a>
          <a href="#">Contact</a>
        </div>
      </div>
    </footer>
  );
}