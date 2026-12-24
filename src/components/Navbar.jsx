import { useEffect, useState } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import ContactModal from "./ContactModal.jsx";
import { useCart } from "../context/CartContext.jsx";

const LINKS = [
  { to: "/shop", label: "Shop" },
  { to: "/pots", label: "Custom Pots" },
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

  useEffect(() => setMenuOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const linkClass = ({ isActive }) =>
    `relative px-3.5 py-2 rounded-full text-sm font-medium transition duration-300 ${
      isActive
        ? "text-forest bg-forest/[0.07]"
        : "text-black/55 hover:text-ink hover:bg-black/[0.04]"
    }`;

  return (
    <>
      {/* Floating nav — aligned to the page content grid */}
      <div className="sticky top-0 z-50 pt-3">
        <header
          className={`max-w-7xl mx-auto rounded-4xl transition duration-500 ease-spring ${
            scrolled
              ? "glass shadow-float ring-1 ring-black/[0.06]"
              : "bg-cream/70 backdrop-blur-md shadow-soft ring-1 ring-black/[0.04]"
          }`}
        >
          <div className="h-14 px-6 md:px-10 flex items-center justify-between gap-2">
            {/* Logo */}
            <Link
              to="/"
              className="flex items-center gap-2 shrink-0 group"
              aria-label="Something & Co — home"
            >
              <img
                src="/logo.svg"
                alt="Something & Co"
                className="h-10 w-10 transition-transform duration-500 ease-spring group-hover:scale-110 group-hover:-rotate-3"
              />
              <span className="hidden sm:block font-display italic text-lg leading-none pt-0.5">
                Something&nbsp;&amp;&nbsp;Co
              </span>
            </Link>

            {/* Desktop links */}
            <nav className="hidden md:flex items-center gap-1">
              {LINKS.map((l) => (
                <NavLink key={l.to} to={l.to} className={linkClass}>
                  {l.label}
                </NavLink>
              ))}
            </nav>

            {/* Right cluster */}
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={openCart}
                className="relative h-10 w-10 flex items-center justify-center rounded-full hover:bg-black/[0.05] press"
                aria-label={`Open cart${count ? `, ${count} items` : ""}`}
              >
                <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6 7h15l-1.4 8.2a2 2 0 01-2 1.8H9a2 2 0 01-2-1.7L5 3H2" />
                  <circle cx="9.5" cy="20" r="1.2" fill="currentColor" stroke="none" />
                  <circle cx="17.5" cy="20" r="1.2" fill="currentColor" stroke="none" />
                </svg>
                {count > 0 && (
                  <span className="absolute top-0.5 right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-forest text-white text-[10px] font-semibold flex items-center justify-center animate-[scale-in_0.3s_cubic-bezier(0.22,1,0.36,1)_both]">
                    {count > 9 ? "9+" : count}
                  </span>
                )}
              </button>

              <button
                onClick={() => setContactOpen(true)}
                className="hidden sm:block text-sm px-5 py-2.5 rounded-full bg-forest text-white font-medium press hover:bg-forest-600 hover:shadow-glow"
              >
                Contact
              </button>

              <button
                type="button"
                onClick={() => setMenuOpen((v) => !v)}
                className="md:hidden h-10 w-10 flex items-center justify-center rounded-full hover:bg-black/[0.05] transition-colors"
                aria-label={menuOpen ? "Close menu" : "Open menu"}
                aria-expanded={menuOpen}
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
                  {menuOpen ? (
                    <path d="M6 6l12 12M18 6L6 18" />
                  ) : (
                    <>
                      <path d="M4 8h16" />
                      <path d="M4 16h16" />
                    </>
                  )}
                </svg>
              </button>
            </div>
          </div>
        </header>

        {/* Mobile sheet */}
        <div
          className={`md:hidden max-w-7xl mx-auto px-3 overflow-hidden transition-[max-height,opacity,margin] duration-500 ease-spring ${
            menuOpen ? "max-h-96 opacity-100 mt-2" : "max-h-0 opacity-0 mt-0"
          }`}
        >
          <nav className="glass-card rounded-4xl shadow-float p-2 flex flex-col">
            {LINKS.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                className={({ isActive }) =>
                  `px-4 py-3.5 rounded-3xl text-lg font-medium transition-colors ${
                    isActive ? "text-forest bg-forest/[0.07]" : "text-black/60 hover:bg-black/[0.03]"
                  }`
                }
              >
                {l.label}
              </NavLink>
            ))}
            <button
              onClick={() => setContactOpen(true)}
              className="mt-1 mx-1 mb-1 py-3 rounded-3xl bg-forest text-white font-medium"
            >
              Contact
            </button>
          </nav>
        </div>
      </div>

      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
    </>
  );
}
