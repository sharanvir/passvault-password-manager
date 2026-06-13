import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-black border-2 border-white py-6 px-4 flex flex-col items-center text-center sm:text-left">
      <div className="flex flex-col sm:flex-row items-center justify-center sm: gap-4 sm:gap-10 text-white mb-4 w-full max-w-4xl">
        <img src="/Pass.png" className="h-12 sm:h-16 w-auto" alt="PassVault Logo" />
        <a
          className="font-medium hover:scale-110 transition-transform duration-200 flex items-center gap-2 border-2 px-3 py-1 rounded-2xl button2 whitespace-nowrap"
          href="https://github.com/sharanvir"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img className="w-6 sm:w-8" src="/github-mark-white.svg" alt="GitHub" />
          GitHub
        </a>
      </div>
      <p className="text-white text-sm sm:text-base max-w-3xl">
        Never reuse passwords. Stay safe. Stay encrypted. © 2025 PassVault By Sharanvir Singh.
      </p>
    </footer>
  );
};

export default Footer;
