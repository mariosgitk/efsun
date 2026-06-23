import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-green-700 text-white px-6 py-4 grid grid-cols-[1fr_auto] items-center">
      {/* Logo */}
      <div className="text-xl font-bold">EFSUN </div>

      {/* Links */}
      <div className="grid grid-flow-col gap-6 text-sm md:text-base">
        <NavLink to="/" className="hover:text-gray-200">
          Home
        </NavLink>

        <NavLink to="/about" className="hover:text-gray-200">
          About
        </NavLink>

        <NavLink to="/services" className="hover:text-gray-200">
          Services
        </NavLink>

        <NavLink to="/contact" className="hover:text-gray-200">
          Contact
        </NavLink>
      </div>
    </nav>
  );
}
