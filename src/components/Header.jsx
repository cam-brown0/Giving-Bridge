import { Globe, House } from "lucide-react";

import { Link, NavLink } from "react-router-dom";

export default function Header() {
  return (
    <header
      className="
        sticky
        top-0
        z-50
        bg-white/90
        backdrop-blur-md
        border-b
        border-gray-200
      "
    >
      <div className="max-w-7xl mx-auto px-8 h-16 flex items-center justify-between">
      <Link
        to="/"
        className="text-3xl font-bold"
      >
        Better<span className="text-green-500">Will</span>
      </Link>

     <nav className="hidden md:flex gap-8 text-sm font-medium">
        <NavLink to="/wishlists">
          Discover
        </NavLink>

        <NavLink to="/how-it-works">
          How It Works
        </NavLink>

        <NavLink to="/impact">
          Impact
        </NavLink>
        </nav>

      <div className="flex items-center gap-3">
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
                                        text-sm
                                        hover:bg-green-500
                                        transition
                                ">
            Join Betterwill
          </button>
        </Link>
      </div>
      </div>
    </header>
  );
}