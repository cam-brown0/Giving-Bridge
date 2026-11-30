import { Globe, House } from "lucide-react";

import { Link, NavLink } from "react-router-dom";

export default function Header() {
  return (
    <header className="max-w-7xl mx-auto px-8 py-8 flex justify-between items-center">
      <Link to="/">
        <h1 className="text-3xl font-bold cursor-pointer">
          Better<span className="text-green-500">will</span>
        </h1>
      </Link>

      <nav className="hidden md:flex gap-10 text-sm">
        <a href="#">Discover wishlists</a>
        <a href="#">How it works</a>
        <a href="#">Our impact</a>
      </nav>

      <div className="flex gap-3">
        <NavLink
          to="/login"
          className={({ isActive }) =>
            `px-5 py-2 transition-colors duration-200 ${
              isActive
                ? "text-green-500 font-semibold"
                : "text-black hover:text-green-500"
            }`
          }
        >
          Log In
        </NavLink>

        <Link to="/register">
          <button className="
                                  bg-black
                                  text-white
                                  px-5
                                  py-2
                                  rounded-full
                                  hover:bg-green-500
                                  transition-colors
                                  duration-200
                                ">
            Join Betterwill
          </button>
        </Link>
      </div>
    </header>
  );
}