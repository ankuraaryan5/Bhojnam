import { useState } from "react";
import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 w-full bg-yellow-400 border-b border-black/10 shadow-sm">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="flex items-center justify-between h-16">

          {/* LEFT NAV LINKS */}
          <div className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-200 w-1/3">
            <Link
              to="/"
              className="hover:text-indigo-600 transition-colors"
            >
              Home
            </Link>

            <Link
              to="/menu"
              className="hover:text-indigo-600 transition-colors"
            >
              Menu
            </Link>

            <Link
              to="/about"
              className="hover:text-indigo-600 transition-colors"
            >
              About
            </Link>
          </div>

          {/* CENTER LOGO */}
          <div className="flex justify-center md:w-1/3">
            <Link
              to="/"
              className="text-xl md:text-2xl font-black tracking-tight text-indigo-600"
            >
              Bhojanam
            </Link>
          </div>

          {/* RIGHT BUTTON */}
          <div className="hidden md:flex justify-end items-center w-1/3">
            <Link
              to="/order"
              className="group border border-2 border-white text-indigo-600 hover:bg-indigo-600 hover:text-white transition-all duration-300 px-4 py-2 rounded-full text-sm font-semibold flex items-center gap-2"
            >
              Order

              <FaArrowRight className="text-xs group-hover:translate-x-1 transition-transform duration-300" />
            </Link>
          </div>

          {/* MOBILE MENU BUTTON */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2"
          >
            <svg
              className="w-5 h-5 text-gray-800"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {/* MOBILE MENU */}
        {isOpen && (
          <div className="md:hidden flex flex-col gap-4 py-5 border-t border-black/10 text-sm font-medium text-gray-800">

            <Link
              to="/"
              className="hover:text-indigo-600 transition-colors"
            >
              Home
            </Link>

            <Link
              to="/menu"
              className="hover:text-indigo-600 transition-colors"
            >
              Menu
            </Link>

            <Link
              to="/about"
              className="hover:text-indigo-600 transition-colors"
            >
              About
            </Link>

            <Link
              to="/order"
              className="mt-2 border border-indigo-600 text-indigo-600 hover:bg-indigo-600 hover:text-white transition-all duration-300 px-4 py-2 rounded-full text-sm font-semibold flex items-center justify-center gap-2"
            >
              Order Now

              <FaArrowRight className="text-xs" />
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;