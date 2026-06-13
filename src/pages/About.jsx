// src/pages/About.jsx
import React from "react";

const About = () => {
  return (
    <div className="relative bg-scroll inset-0 min-h-screen w-full px-5 py-10 [background:radial-gradient(125%_125%_at_50%_10%,#000_40%,#63e_100%)]">
      <div className="max-w-3xl mx-auto bg-black/40 backdrop-blur-md rounded-xl p-8 text-gray-200 shadow-lg">
        <h1 className="text-4xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">
          About PassVault
        </h1>

        <p className="text-lg mb-6 leading-relaxed">
          PassVault is a secure password manager I built to showcase my skills
          in full‑stack web development. It allows users to store and manage
          website URLs, usernames, and passwords in a MongoDB database with a
          clean React interface. This project demonstrates my ability to design
          responsive UIs, implement backend APIs, and integrate databases for
          real‑world use cases.
        </p>

        <h2 className="text-2xl font-semibold mb-3">🔑 Key Highlights</h2>
        <ul className="list-disc list-inside space-y-2 mb-6">
          <li>Full‑stack implementation with React, Node.js, and MongoDB</li>
          <li>Secure credential storage with future‑ready encryption support</li>
          <li>Responsive design optimized for both desktop and mobile</li>
          <li>Clean, modern UI with gradient styling</li>
        </ul>

        <h2 className="text-2xl font-semibold mb-3">🎯 Why This Project?</h2>
        <p className="text-lg leading-relaxed">
          I created PassVault as part of my portfolio to demonstrate practical
          problem‑solving and technical depth. It reflects my ability to build
          scalable applications, apply modern design principles, and deliver
          projects that align with professional standards — qualities I aim to
          bring to an internship or job opportunity.
        </p>

      </div>
    </div>
  );
};

export default About;
