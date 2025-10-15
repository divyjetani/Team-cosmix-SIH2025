// src/components/Header.jsx
import { Link } from "react-router-dom";
export default function Header() {
  return (
    <header className="bg-blue-900 shadow-md px-5">
      <nav className="container mx-auto flex items-center justify-between py-4">
        <Link to="/"><div className="text-white font-bold text-xl">Team Cosmix</div></Link>
        <div className="space-x-6">
          <Link className="text-white hover:text-yellow-300 transition" to="/">Home</Link>
          <Link className="text-white hover:text-yellow-300 transition" to="/instruments">Instruments</Link>
          <Link className="text-white hover:text-yellow-300 transition" to="/calculator">Calculator</Link>
          <Link className="text-white hover:text-yellow-300 transition" to="/about">About</Link>
        </div>
      </nav>
    </header>
  );
}
