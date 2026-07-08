import { useState } from "react";
import { NavLink } from "react-router-dom";
import ContactModal from "./ContactModal.jsx";

export default function Navbar() {
  const [contactOpen, setContactOpen] = useState(false);

  return (
    <>
      <header className="w-full border-b border-black/8 sticky top-0 z-50 bg-[#F7F5F0]/90 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6 md:px-10 h-16 flex items-center justify-between">
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-black/50">
            <NavLink to="/shop" className={({ isActive }) => isActive ? "text-black" : "hover:text-black transition-colors"}>Shop</NavLink>
            <NavLink to="/about" className={({ isActive }) => isActive ? "text-black" : "hover:text-black transition-colors"}>About</NavLink>
            <NavLink to="/care" className={({ isActive }) => isActive ? "text-black" : "hover:text-black transition-colors"}>Care</NavLink>
          </nav>

          <NavLink to="/" className="absolute left-1/2 -translate-x-1/2">
            <img src="/logo.svg" alt="Something & Co" className="h-14 w-14" />
          </NavLink>

          <button
            onClick={() => setContactOpen(true)}
            className="ml-auto text-sm px-4 py-2 rounded-full bg-[#002A25] text-white hover:bg-[#003d35] transition-colors tracking-wide font-medium"
          >
            Contact Us
          </button>
        </div>
      </header>

      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
    </>
  );
}
