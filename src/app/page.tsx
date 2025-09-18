// src/app/page.tsx
"use client";
import React from "react";

const HomePage: React.FC = () => {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-b from-indigo-900 via-black to-gray-900 text-white">
      {/* Profile Card */}
      <section className="text-center p-8 rounded-2xl shadow-2xl bg-gray-800/60 backdrop-blur-md">
        <img
          src="/12.jpg" // apni image public folder main rakho
          alt="Profile"
          className="w-48 h-48 object-cover mx-auto border-4 border-indigo-500 shadow-lg"
        />
        <h1 className="mt-6 text-3xl font-bold tracking-wide">
          Muhammad Hasnain
        </h1>
        <p className="mt-2 text-gray-300 text-lg">
          Welcome to my simple Website
        </p>

        {/* Button */}
        <button className="mt-6 px-6 py-3 bg-indigo-600 hover:bg-indigo-700 rounded-lg font-semibold shadow-lg transition duration-300">
          Get Started
        </button>
      </section>
    </main>
  );
};

export default HomePage;
