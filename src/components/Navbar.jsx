import { useEffect, useState } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import ContactModal from "./ContactModal.jsx";
import { useCart } from "../context/CartContext.jsx";

// The last two join the bar when it is wide enough. They are always in the phone menu and the footer.
const LINKS = [
  { to: "/shop", label: "Succulents", end: true },
  { to: "/shop/pots", label: "Pots" },
  { to: "/shop/miniatures", label: "Miniatures" },
  { to: "/sets", label: "Sets" },
  { to: "/make", label: "Make your own" },
  { to: "/pots", label: "Custom pots" },
  { to: "/about", label: "About" },
  { to: "/care", label: "Care", wide: true },
  { to: "/benefits", label: "Benefits", wide: true },
];

/** True while a section marked data-nav="dark" is behind the bar, so the glass can switch its text. */
function useOnDark(pathname) {
  const [dark, setDark] = useState(false);
  useEffect(() => {
    let frame = 0;
    const check = () => {
      frame = 0;
      const line = 44; // the middle of the bar
      setDark([...document.querySelectorAll('[data-nav="dark"]')].some((el) => {
        const r = el.getBoundingClientRect();
        return r.top <= line && r.bottom > line;
      }));
    };
    const queue = () => { frame ||= requestAnimationFrame(check); };
    check();
    window.addEventListener("scroll", queue, { passive: true });
    const size = new ResizeObserver(queue); // sections can move as content loads
    size.observe(document.body);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", queue);
      size.disconnect();
    };
  }, [pathname]);
  return dark;
}

export default function Navbar() {
  const [contactOpen, setContactOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { count, openCart } = useCart();
  const { pathname } = useLocation();

  const onDark = useOnDark(pathname);

  useEffect(() => setMenuOpen(false), [pathname]);
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const item = "flex h-11 items-center rounded-lg px-3 text-[15px] transition-opacity";
  const quiet = "opacity-80 hover:opacity-100";

  return (
    <>
      {/* Panels sit 12px outside the grid so the logo and the text line up with page content */}
      <header data-on={onDark ? "dark" : "light"} className="nav pointer-events-none fixed inset-x-0 top-0 z-50 pt-3 lg:pt-5">
        <div className="wrap">
          <div className="pointer-events-auto -mx-3 flex items-start justify-between max-lg:nav-glass">
            <div className="flex items-center gap-3 py-1 pl-3 pr-1 lg:nav-glass lg:gap-6">
              <Link to="/" aria-label="Something & Co, home" className="grid h-11 place-items-center">
                <img src="/logo.svg" alt="" className="h-9 w-9" />
              </Link>
              <nav className="hidden lg:flex" aria-label="Main">
                {LINKS.map((l) => (
                  <NavLink key={l.to} to={l.to} end={l.end} className={({ isActive }) => `${item} ${isActive ? "" : quiet} ${l.wide ? "max-xl:hidden" : ""}`}>
                    {l.label}
                  </NavLink>
                ))}
              </nav>
            </div>

            <div className="flex p-1 lg:nav-glass">
              <button type="button" onClick={() => setContactOpen(true)} className={`${item} ${quiet} max-lg:hidden`}>Contact</button>
              <button type="button" onClick={() => setMenuOpen((v) => !v)} aria-expanded={menuOpen} className={`${item} lg:hidden`}>
                {menuOpen ? "Close" : "Menu"}
              </button>
              <button type="button" onClick={openCart} className={`${item} gap-2`} aria-label={`Open bag, ${count} item${count === 1 ? "" : "s"}`}>
                Bag <span className="opacity-70">{count}</span>
              </button>
            </div>
          </div>

          {menuOpen && (
            <nav className="nav-glass nav-sheet pointer-events-auto -mx-3 mt-1.5 flex animate-rise flex-col p-3 lg:hidden" aria-label="Main">
              {LINKS.map((l) => (
                <NavLink key={l.to} to={l.to} end={l.end} className={({ isActive }) => `title-md flex h-12 items-center ${isActive ? "" : "opacity-70"}`}>
                  {l.label}
                </NavLink>
              ))}
              <button
                type="button"
                onClick={() => { setMenuOpen(false); setContactOpen(true); }}
                className="title-md flex h-12 items-center opacity-70"
              >
                Contact
              </button>
            </nav>
          )}
        </div>
      </header>

      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
    </>
  );
}
