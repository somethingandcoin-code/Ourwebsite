import { useEffect, useState } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import ContactModal from "./ContactModal.jsx";
import { useCart } from "../context/CartContext.jsx";

const LINKS = [
  { to: "/shop", label: "Shop" },
  { to: "/about", label: "About" },
  { to: "/care", label: "Care" },
  { to: "/benefits", label: "Benefits" },
];

export default function Navbar() {
  const [contactOpen, setContactOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { count, openCart } = useCart();
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu on navigation.
  useEffect(() => setMenuOpen(false), [pathname]);

  // Lock body scroll while the mobile sheet is open.
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const linkClass = ({ isActive }) =>
    `relative py-1 transition-colors after:absolute after:left-0 after:-bottom-0.5 after:h-px after:bg-ink after:transition-all after:duration-300 ${
      isActive
        ? "text-ink after:w-full"
        : "text-black/50 hover:text-ink after:w-0 hover:after:w-full"
    }`;

  return (
    <>
      <header
        className={`sticky top-0 z-50 w-full transition-all duration-300 ${
          scrolled
            ? "glass border-b border-black/10 shadow-[0_4px_20px_-12px_rgba(0,0,0,0.25)]"
            : "border-b border-transparent bg-cream/80 backdrop-blur-sm"
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 md:px-10 h-16 flex items-center justify-between">
          {/* Left: desktop nav / mobile menu button */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
            {LINKS.map((l) => (
              <NavLink key={l.to} to={l.to} className={linkClass}>
                {l.label}
              </NavLink>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            className="md:hidden flex h-10 w-10 items-center justify-center rounded-full hover:bg-black/5 transition-colors"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
              {menuOpen ? (
                <path d="M6 6l12 12M18 6L6 18" />
              ) : (
                <>
                  <path d="M3 7h18" />
                  <path d="M3 12h18" />
                  <path d="M3 17h18" />
                </>
              )}
            </svg>
          </button>

          {/* Center: logo */}
          <Link
            to="/"
            className="absolute left-1/2 -translate-x-1/2 transition-transform hover:scale-105"
            aria-label="Something & Co — home"
          >
            <img src="/logo.svg" alt="Something & Co" className="h-12 w-12 md:h-14 md:w-14" />
          </Link>

          {/* Right: cart + contact */}
          <div className="flex items-center gap-1.5 md:gap-2">
            <button
              type="button"
              onClick={openCart}
              className="relative h-10 w-10 flex items-center justify-center rounded-full hover:bg-black/5 transition-colors"
              aria-label={`Open cart${count ? `, ${count} items` : ""}`}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 7h15l-1.4 8.2a2 2 0 01-2 1.8H9a2 2 0 01-2-1.7L5 3H2" />
                <circle cx="9.5" cy="20" r="1.2" fill="currentColor" stroke="none" />
                <circle cx="17.5" cy="20" r="1.2" fill="currentColor" stroke="none" />
              </svg>
              {count > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-forest text-white text-[10px] font-semibold flex items-center justify-center animate-[scale-in_0.3s_cubic-bezier(0.22,1,0.36,1)_both]">
                  {count > 9 ? "9+" : count}
                </span>
              )}
            </button>

            <button
              onClick={() => setContactOpen(true)}
              className="text-sm px-3.5 md:px-4 py-2 rounded-full bg-forest text-white hover:bg-forest-600 transition-all hover:shadow-glow tracking-wide font-medium active:scale-95"
            >
              Contact
            </button>
          </div>
        </div>

        {/* Mobile menu sheet */}
        <div
          className={`md:hidden overflow-hidden transition-[max-height,opacity] duration-300 ease-spring ${
            menuOpen ? "max-h-80 opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <nav className="glass border-t border-black/10 px-5 py-4 flex flex-col">
            {LINKS.map((l, i) => (
              <NavLink
                key={l.to}
                to={l.to}
                style={{ transitionDelay: menuOpen ? `${i * 40}ms` : "0ms" }}
                className={({ isActive }) =>
                  `py-3 text-lg font-medium border-b border-black/5 last:border-0 transition-colors ${
                    isActive ? "text-ink" : "text-black/55"
                  }`
                }
              >
                {l.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>

      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
    </>
  );
}
