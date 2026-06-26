import React from "react";

const Navbar = () => {
  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-black/70 backdrop-blur-xl border-b border-white/10">
      <nav className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">

        {/* Logo */}
        <div className="flex items-center gap-2">
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            className="text-white"
          >
            <path
              d="M13 2L3 14H12L11 22L21 10H12L13 2Z"
              fill="currentColor"
            />
          </svg>

          <span className="text-xl font-bold tracking-tight text-white">
            armory
          </span>
        </div>

        {/* Navigation */}
        <div className="hidden md:flex gap-8 text-sm font-medium text-gray-400">
          <a
            href="#features"
            className="hover:text-white transition-colors duration-300"
          >
            AI Strategy
          </a>

          <a
            href="#features"
            className="hover:text-white transition-colors duration-300"
          >
            Custom Agents
          </a>

          <a
            href="#pricing"
            className="hover:text-white transition-colors duration-300"
          >
            Data Intelligence
          </a>
        </div>

        {/* Button */}
        <button className="px-6 py-2 rounded-full bg-white text-black font-medium hover:bg-gray-200 transition-all duration-300">
          Deploy Now
        </button>

      </nav>
    </header>
  );
};

export default Navbar;