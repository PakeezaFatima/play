// src/app/page.tsx
import React from "react";

export default function Home() {
  return (
    <main className="min-h-screen bg-green-50 text-gray-800">
      {/* Hero Section */}
      <section className="bg-green-700 text-white py-20 px-6 text-center">
        <h1 className="text-5xl font-extrabold mb-4">
          City Playground
        </h1>
        <p className="text-xl mb-6">
          A Safe & Fun Place for Sports and Activities
        </p>
        <button className="bg-white text-green-700 font-semibold px-8 py-3 rounded-full shadow hover:bg-gray-100 transition">
          Visit Now
        </button>
      </section>

      {/* About Section */}
      <section className="py-16 px-6 md:px-20 text-center">
        <h2 className="text-3xl font-bold mb-6">About Our Playground</h2>
        <p className="text-lg max-w-3xl mx-auto leading-relaxed">
          City Playground is an open space designed for children, youth, and
          families. We provide safe play zones, sports facilities, and a
          refreshing environment where everyone can enjoy outdoor activities.
        </p>
      </section>

      {/* Activities Section */}
      <section className="bg-gray-100 py-16 px-6 md:px-20">
        <h2 className="text-3xl font-bold text-center mb-10">
          Our Activities
        </h2>
        <div className="grid md:grid-cols-3 gap-8 text-center">
          <div className="p-6 bg-white rounded-xl shadow hover:shadow-lg">
            <h3 className="text-xl font-semibold mb-2">⚽ Football Ground</h3>
            <p>Spacious football field for matches and training sessions.</p>
          </div>
          <div className="p-6 bg-white rounded-xl shadow hover:shadow-lg">
            <h3 className="text-xl font-semibold mb-2">🏏 Cricket Pitch</h3>
            <p>Well-maintained cricket pitch for friendly and professional games.</p>
          </div>
          <div className="p-6 bg-white rounded-xl shadow hover:shadow-lg">
            <h3 className="text-xl font-semibold mb-2">🛝 Kids Play Area</h3>
            <p>Swings, slides, and fun rides for children to enjoy safely.</p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 px-6 md:px-20 text-center">
        <h2 className="text-3xl font-bold mb-6">Contact Us</h2>
        <p className="text-lg">📍 Near Central Park, Karachi, Pakistan</p>
        <p className="text-lg">📞 +92 301 1234567</p>
        <p className="text-lg">📧 info@cityplayground.pk</p>
      </section>
    </main>
  );
}
