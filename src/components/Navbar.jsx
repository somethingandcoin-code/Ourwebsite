import { useState } from "react";
import { NavLink } from "react-router-dom";
import ContactModal from "./ContactModal.jsx";
import { useCart } from "../context/CartContext.jsx";

export default function Navbar() {
  const [contactOpen, setContactOpen] = useState(false);
  const { count, openCart } = useCart();

  return (
    <>
      <header className="w-full border-b border-black/8 sticky top-0 z-50 bg-[#F7F5F0]/90 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6 md:px-10 h-16 flex items-center justify-between">
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-black/50">
            <NavLink to="/shop" className={({ isActive }) => isActive ? "text-black" : "hover:text-black transition-colors"}>Shop</NavLink>
            <NavLink to="/about" className={({ isActive }) => isActive ? "text-black" : "hover:text-black transition-colors"}>About</NavLink>
            <NavLink to="/care" className={({ isActive }) => isActive ? "text-black" : "hover:text-black transition-colors"}>Care</NavLink>
            <NavLink to="/benefits" className={({ isActive }) => isActive ? "text-black" : "hover:text-black transition-colors"}>Benefits</NavLink>
          </nav>

          <NavLink to="/" className="absolute left-1/2 -translate-x-1/2">
            <img src="/logo.svg" alt="Something & Co" className="h-14 w-14" />
          </NavLink>

          <div className="ml-auto flex items-center gap-2">
            <button
              type="button"
              onClick={openCart}
              className="relative w-10 h-10 rounded-full flex items-center justify-center hover:bg-black/5 transition-colors"
              aria-label={`Open cart${count ? `, ${count} items` : ""}`}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 7h15l-1.4 8.2a2 2 0 01-2 1.8H9a2 2 0 01-2-1.7L5 3H2" />
                <circle cx="9.5" cy="20" r="1.2" fill="currentColor" stroke="none" />
                <circle cx="17.5" cy="20" r="1.2" fill="currentColor" stroke="none" />
              </svg>
              {count > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#002A25] text-white text-[10px] font-semibold flex items-center justify-center">
                  {count > 9 ? "9+" : count}
                </span>
              )}
            </button>

            <button
              onClick={() => setContactOpen(true)}
              className="text-sm px-4 py-2 rounded-full bg-[#002A25] text-white hover:bg-[#003d35] transition-colors tracking-wide font-medium"
            >
              Contact Us
            </button>
          </div>
        </div>
      </header>

      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
    </>
  );
}
