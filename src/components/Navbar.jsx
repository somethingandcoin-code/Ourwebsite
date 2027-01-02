import { useCallback, useEffect, useRef, useState } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import ContactModal from "./ContactModal.jsx";
import SearchPanel from "./SearchPanel.jsx";
import { useCart } from "../context/CartContext.jsx";
import { SETS_IN_MENU } from "../data/menu.js";
import { useDismiss } from "../lib/useDismiss.js";
import { setBrowsing, toggleMusic, useMusic } from "../lib/sound.js";
import { Bag, Down, Note, Plus, Search } from "./Icons.jsx";

/** Things to buy stand on the bar. Everything else sits under More. */
const SHOP = [
  { to: "/shop", label: "Succulents", end: true },
  { to: "/shop/pots", label: "Pots" },
  { to: "/shop/miniatures", label: "Miniatures" },
  ...(SETS_IN_MENU ? [{ to: "/sets", label: "Sets" }] : []),
];
const MORE = [
  { to: "/pots", label: "Custom pots", note: "3D printed to your idea" },
  { to: "/return-gifts", label: "Return gifts", note: "Made for your guests" },
  { to: "/care", label: "Care", note: "Light, water and first days" },
  { to: "/benefits", label: "Benefits", note: "Why keep a plant at all" },
  { to: "/about", label: "About", note: "Who we are" },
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

function Music() {
  const playing = useMusic();
  return (
    <button type="button" data-music onClick={toggleMusic} aria-pressed={playing} aria-label="Lofi music" title={playing ? "Turn the music off" : "Play lofi music"} className="nav-item gap-2.5 max-xl:w-11 max-xl:justify-center max-xl:px-0">
      <span className="grid h-4 w-4 place-items-center">{playing ? <span className="bars" data-on="" aria-hidden><i /><i /><i /><i /></span> : <Note />}</span>
      <span className="max-xl:hidden">Music</span>
    </button>
  );
}

export default function Navbar() {
  const [contactOpen, setContactOpen] = useState(false);
  const [open, setOpen] = useState(null); // "more", "menu" or "search"
  const { count, openCart } = useCart();
  const { pathname } = useLocation();
  const bar = useRef(null);
  const onDark = useOnDark(pathname);
  const shelves = pathname.startsWith("/shop") || pathname === "/make";

  const close = useCallback(() => setOpen(null), []);
  const closeContact = useCallback(() => setContactOpen(false), []);
  const toggle = (id) => setOpen((v) => (v === id ? null : id));
  useDismiss(open === "more" || open === "menu", bar, close);
  useEffect(() => setOpen(null), [pathname]);
  useEffect(() => setBrowsing(shelves), [shelves]);
  useEffect(() => {
    const key = (e) => {
      const typing = e.target.closest?.("input, textarea, select, [contenteditable]");
      if ((e.key === "k" && (e.metaKey || e.ctrlKey)) || (e.key === "/" && !typing)) {
        e.preventDefault();
        setOpen("search");
      }
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, []);

  const here = SHOP.find((l) => l.to === pathname);
  const moreIsHere = MORE.some((l) => l.to === pathname);
  const contact = () => { setOpen(null); setContactOpen(true); };

  return (
    <>
      {/* The bar sits 12px outside the grid so the logo lines up with page content */}
      <header data-on={onDark ? "dark" : "light"} className="nav pointer-events-none fixed inset-x-0 top-0 z-50 pt-3 lg:pt-5">
        <div className="wrap">
          <div ref={bar} className="pointer-events-auto relative -mx-3">
            <div className="nav-glass flex items-center p-1.5 pl-3 lg:gap-1">
              <Link to="/" aria-label="Something & Co, home" className="mr-1 grid h-11 shrink-0 place-items-center lg:mr-4">
                <img src="/logo.svg" alt="" className="h-9 w-9" />
              </Link>

              <button type="button" onClick={() => toggle("menu")} aria-expanded={open === "menu"} aria-label={here ? `${here.label}, open menu` : undefined} className="nav-item gap-1.5 !px-2.5 lg:hidden">
                {here?.label || "Menu"} <span className={`transition-transform duration-200 ease-out ${open === "menu" ? "rotate-180" : ""}`}><Down /></span>
              </button>

              <nav className="flex items-center gap-1 max-lg:hidden" aria-label="Shop">
                {SHOP.map((l) => <NavLink key={l.to} to={l.to} end={l.end} className="nav-item">{l.label}</NavLink>)}
                <span className="nav-rule" aria-hidden />
                <NavLink to="/make" className="nav-item gap-2"><Plus /> Make your own</NavLink>
              </nav>

              <div className="ml-auto flex items-center lg:gap-1">
                <div className="relative max-lg:hidden">
                  <button type="button" onClick={() => toggle("more")} aria-expanded={open === "more"} data-here={moreIsHere || undefined} className="nav-item gap-1.5">
                    More <span className={`transition-transform duration-200 ease-out ${open === "more" ? "rotate-180" : ""}`}><Down /></span>
                  </button>
                  {open === "more" && (
                    <nav className="nav-drop absolute right-0 top-[calc(100%+14px)] w-[272px] p-1.5" aria-label="More">
                      {MORE.map((l) => (
                        <NavLink key={l.to} to={l.to} end className="nav-row">
                          {l.label}<small>{l.note}</small>
                        </NavLink>
                      ))}
                      <button type="button" onClick={contact} className="nav-row">Contact<small>Message us on WhatsApp</small></button>
                    </nav>
                  )}
                </div>
                {shelves && <Music />}
                <button type="button" onClick={() => setOpen("search")} aria-label="Search" title="Search" className="nav-item gap-2 max-xl:w-11 max-xl:justify-center max-xl:px-0">
                  <Search /> <span className="max-xl:hidden">Search</span>
                </button>
                <button type="button" onClick={openCart} className="nav-item nav-bag gap-2" aria-label={`Open bag, ${count} item${count === 1 ? "" : "s"}`}>
                  <Bag /> <span className="max-sm:hidden">Bag</span>
                  {count > 0 && <b key={count} className="tnum">{count}</b>}
                </button>
              </div>
            </div>

            {open === "menu" && (
              <nav className="nav-drop absolute inset-x-0 top-[calc(100%+6px)] max-h-[calc(100svh-96px)] overflow-y-auto p-2 lg:hidden" aria-label="Menu">
                <div className="grid grid-cols-2 gap-2">
                  {[...SHOP, { to: "/make", label: "Make your own" }].map((l, i) => (
                    <NavLink key={l.to} to={l.to} end={l.end} className={`nav-tile whitespace-nowrap ${i === 4 ? "col-span-2" : ""}`}>
                      {l.label}
                      {i === 4 && <Plus />}
                    </NavLink>
                  ))}
                </div>
                <div className="mt-2">
                  {MORE.map((l) => <NavLink key={l.to} to={l.to} end className="nav-row">{l.label}<small>{l.note}</small></NavLink>)}
                  <button type="button" onClick={contact} className="nav-row">Contact<small>Message us on WhatsApp</small></button>
                </div>
              </nav>
            )}
          </div>
        </div>
      </header>

      {open === "search" && <SearchPanel onClose={close} />}
      <ContactModal open={contactOpen} onClose={closeContact} />
    </>
  );
}
