// src/pages/NotFound.jsx
import { Link } from "react-router-dom";
export default function NotFound() {
  return (
    <section className="max-w-md mx-auto p-8 my-20 bg-white rounded-lg shadow text-center">
      <h2 className="text-2xl font-bold mb-4 text-red-700">404: Page Not Found</h2>
      <p className="mb-4 text-gray-700">The page doesn't exist.</p>
      <Link className="text-blue-700 underline hover:text-blue-900" to="/">Go to Home</Link>
    </section>
  );
}
