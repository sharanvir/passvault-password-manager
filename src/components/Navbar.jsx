import React, { useState } from "react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="text-white bg-black border-b border-white sticky top-0 z-10 px-6 sm:px-12">
      <div className="flex justify-between items-center h-16">

        <div className="flex items-center">
          <img src="/Pass.png" className="h-12 sm:h-14 w-auto" alt="Pass Logo" />
        </div>

        <button
          className="sm:hidden flex flex-col justify-center items-center space-y-[5px]"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          <span
            className={`block h-[3px] w-6 rounded bg-white transition-all duration-300 ${
              isOpen ? "rotate-45 translate-y-[6px]" : ""
            }`}
          ></span>
          <span
            className={`block h-[3px] w-6 rounded bg-white transition-all duration-300 ${
              isOpen ? "opacity-0" : ""
            }`}
          ></span>
          <span
            className={`block h-[3px] w-6 rounded bg-white transition-all duration-300 ${
              isOpen ? "-rotate-45 -translate-y-[6px]" : ""
            }`}
          ></span>
        </button>

        <ul className="hidden sm:flex items-center gap-8 font-medium">
          <a className="hover:scale-110 transition-transform duration-200" href="/">
            Home
          </a>
          <a className="hover:scale-110 transition-transform duration-200" href="/about">
            About
          </a>
          <a
            className="flex items-center gap-2 border-2 px-3 py-1 rounded-2xl button2 whitespace-nowrap hover:scale-105 transition-transform duration-200"
            href="https://github.com/sharanvir"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img className="w-6 sm:w-7" src="/github-mark-white.svg" alt="GitHub" />
            GitHub
          </a>
        </ul>
      </div>

      <div
        className={`sm:hidden overflow-hidden transition-all duration-300 ${
          isOpen ? "max-h-60 py-4" : "max-h-0"
        }`}
      >
        <ul className="flex flex-col items-center gap-4 font-medium">
          <a
            onClick={() => setIsOpen(false)}
            className="hover:scale-105 transition-transform duration-200"
            href="/"
          >
            Home
          </a>
          <a
            onClick={() => setIsOpen(false)}
            className="hover:scale-105 transition-transform duration-200"
            href="/about"
          >
            About
          </a>
          <a
            onClick={() => setIsOpen(false)}
            className="hover:scale-105 transition-transform duration-200"
            href="/contact"
          >
            Contact
          </a>
          <a
            onClick={() => setIsOpen(false)}
            className="flex items-center gap-2 border-2 px-3 py-1 rounded-2xl button2 whitespace-nowrap hover:scale-105 transition-transform duration-200"
            href="https://github.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img className="w-6" src="/github-mark-white.svg" alt="GitHub" />
            GitHub
          </a>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
