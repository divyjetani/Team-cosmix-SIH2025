// src/pages/Home.jsx
import { Link } from "react-router-dom";
import bgImg from '../assets/bg-sky.jpg';// if your image is in src/assets

export default function Home() {
  return (
    <section
      className="min-h-screen flex flex-col justify-center items-center bg-cover bg-center bg-fixed text-center relative"
      style={{
        backgroundImage: `url(${bgImg})`,
      }}
    >
      {/* Overlay for opacity control */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Main content */}
      <div className="relative bg-white/80 backdrop-blur-sm p-8 rounded-2xl shadow-lg max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold mb-4 text-blue-900">
          Indian Astronomical Instruments Explorer
        </h1>
        <p className="mb-8 text-lg text-gray-700">
          Discover the remarkable instruments developed by Indian astronomers
          and calculate their dimensions for any Indian location.
        </p>
        <nav className="flex flex-col sm:flex-row justify-center gap-4">
          <Link
            className="bg-blue-700 text-white px-6 py-2 rounded shadow hover:bg-blue-900 transition"
            to="/instruments"
          >
            Browse Instruments
          </Link>
          <Link
            className="bg-yellow-500 text-white px-6 py-2 rounded shadow hover:bg-yellow-600 transition"
            to="/calculator"
          >
            Dimension Calculator
          </Link>
        </nav>
      </div>
    </section>
  );
}
