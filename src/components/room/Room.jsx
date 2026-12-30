import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Link } from "react-router-dom";
import { useCart, priceLabel, priceText } from "../../context/CartContext.jsx";
import { useTray } from "../../context/TrayContext.jsx";
import { pathFor } from "../../data/products.js";
import { whatsapp } from "../../lib/links.js";
import { smallCut, standing } from "../../lib/size.js";
import { Check, Close, Left, Right } from "../Icons.jsx";

/** Wall pictures: width / height, and where the top of each shelf is. */
const WALLS = {
  glass: { ratio: 1.4456, shelves: [0.3478, 0.5755, 0.7958] },
  sage: { ratio: 1.42, shelves: [0.3515, 0.578, 0.811] },
  clay: { ratio: 1.4175, shelves: [0.3515, 0.5767, 0.8094] },
};
const TALLEST = 0.163; // of the wall height, for the tallest thing on a shelf
const WOOD = 0.034;

const hash = (s) => [...String(s)].reduce((n, c) => (n * 31 + c.charCodeAt(0)) >>> 0, 7);
const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Stands everything on three shelves, always filling the shortest one next. */
function arrange(items, height, start) {
  const ends = [start, start, start];
  const placed = items.map((product) => {
    const h = (standing(product) / 100) * TALLEST * height;
    const w = h * product.ratio;
    const slot = Math.max(w, 58);
    const row = ends.indexOf(Math.min(...ends));
    const gap = height * (0.028 + (hash(product.id) % 10) * 0.0032);
    const x = ends[row] + gap + (slot - w) / 2;
    ends[row] += gap + slot;
    return { product, row, x, w, h };
  });
  return [placed, Math.max(...ends)];
}

/** The picked thing travels from its shelf to the tray. */
export function fly(from, src) {
  const to = document.querySelector("[data-tray]")?.getBoundingClientRect();
  if (!to || calm()) return;
  const ghost = Object.assign(new Image(), { src, alt: "" });
  Object.assign(ghost.style, {
    position: "fixed", left: `${from.left}px`, top: `${from.top}px`, width: `${from.width}px`, height: `${from.height}px`,
    zIndex: 80, pointerEvents: "none", objectFit: "contain", transformOrigin: "50% 100%",
  });
  document.body.append(ghost);
  const dx = to.right - 40 - (from.left + from.width / 2);
  const dy = to.bottom - from.bottom;
  const k = Math.min(1, 46 / from.height);
  ghost.animate([
    { transform: "none" },
    { transform: `translate(${dx * 0.45}px, ${Math.min(dy * 0.2, 0) - 36}px) scale(${(1 + k) / 2})`, offset: 0.45 },
    { transform: `translate(${dx}px, ${dy}px) scale(${k})` },
  ], { duration: 560, easing: "cubic-bezier(0.32, 0.72, 0, 1)" }).finished.finally(() => ghost.remove());
}

/** Drag with a mouse, with a little glide after letting go. Touch and trackpads scroll on their own. */
function useDrag(ref) {
  useEffect(() => {
    const el = ref.current;
    let start = null, speed = 0, lastX = 0, lastT = 0, frame = 0, dragged = false;
    const down = (e) => {
      if (e.pointerType !== "mouse" || e.button) return;
      cancelAnimationFrame(frame);
      dragged = false;
      start = { x: e.clientX, left: el.scrollLeft };
      lastX = e.clientX; lastT = e.timeStamp; speed = 0;
    };
    const move = (e) => {
      if (!start) return;
      const dx = e.clientX - start.x;
      if (!dragged && Math.abs(dx) < 6) return;
      dragged = true;
      el.dataset.dragging = "";
      el.scrollLeft = start.left - dx;
      const dt = e.timeStamp - lastT;
      if (dt > 0) speed = 0.7 * speed + 0.3 * ((lastX - e.clientX) / dt);
      lastX = e.clientX; lastT = e.timeStamp;
    };
    const up = (e) => {
      if (!start) return;
      start = null;
      delete el.dataset.dragging;
      if (!dragged || calm() || e.timeStamp - lastT > 80) return;
      let t = performance.now();
      const glide = (now) => {
        el.scrollLeft += speed * (now - t);
        speed *= Math.exp(-(now - t) / 260);
        t = now;
        if (Math.abs(speed) > 0.02) frame = requestAnimationFrame(glide);
      };
      frame = requestAnimationFrame(glide);
    };
    const click = (e) => { if (dragged) { e.stopPropagation(); e.preventDefault(); dragged = false; } };
    el.addEventListener("pointerdown", down);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    el.addEventListener("click", click, true);
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener("pointerdown", down);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      el.removeEventListener("click", click, true);
    };
  }, [ref]);
}

export default function Room({ title, note, wall, items, next, controls }) {
  const { ratio, shelves } = WALLS[wall];
  const section = useRef(null);
  const scroller = useRef(null);
  const [size, setSize] = useState(null);
  const [open, setOpen] = useState(null); // { product, rect, button }
  const { has, items: tray } = useTray();

  useLayoutEffect(() => {
    const el = section.current;
    const read = () => setSize({ w: el.clientWidth, h: el.clientHeight });
    read();
    const watch = new ResizeObserver(read);
    watch.observe(el);
    return () => watch.disconnect();
  }, []);
  useDrag(scroller);

  const [placed, end] = useMemo(
    () => (size ? arrange(items, size.h, Math.max(4, Math.min(52, size.w * 0.034) - size.h * 0.03)) : [[], 0]),
    [items, size]
  );
  const width = size ? Math.max(size.w, end + Math.min(size.w * 0.92, 540)) : 0;
  const bay = size ? size.h * ratio : 1;
  const go = (d) => scroller.current.scrollBy({ left: d * size.w * 0.7, behavior: calm() ? "auto" : "smooth" });
  const close = (back = true) => { if (back) open?.button.focus({ preventScroll: true }); setOpen(null); };

  return (
    <section ref={section} aria-label={title} className="room relative h-[100svh] max-h-[1000px] min-h-[600px] overflow-hidden">
      <div ref={scroller} onScroll={() => open && setOpen(null)} className="room-scroll absolute inset-0 overflow-x-auto overflow-y-hidden overscroll-x-contain scrollbar-hide">
        <div className="relative h-full overflow-hidden" style={{ width }}>
          {Array.from({ length: Math.ceil(width / bay) }, (_, i) => (
            <img key={i} src={`/images/room/${wall}.webp`} alt="" draggable={false} className="absolute top-0 h-full max-w-none"
              style={{ left: i * (bay - 1), width: bay, transform: i % 2 ? "scaleX(-1)" : undefined }} />
          ))}
          <ul>
            {placed.map(({ product, row, x, w, h }) => (
              <li key={product.id}>
                <button
                  type="button"
                  className="room-item"
                  aria-haspopup="dialog"
                  data-first={x < size.w || undefined}
                  data-open={open?.product.id === product.id || undefined}
                  aria-label={`${product.name}, ${priceLabel(product)}${has(product.id) ? ", on your tray" : ""}`}
                  style={{ left: x, width: w, height: h, top: shelves[row] * size.h - h + size.h * 0.004, "--late": `${(x / size.w) * 260 + row * 50}ms` }}
                  onClick={(e) => setOpen({ product, button: e.currentTarget, rect: e.currentTarget.getBoundingClientRect() })}
                >
                  <img src={smallCut(product)} alt="" loading={x < size.w * 1.6 ? "eager" : "lazy"} draggable={false} />
                  <span className="room-name">{product.name}</span>
                  <span className="room-ticket tnum" data-on={has(product.id) || undefined} style={{ top: h + size.h * (WOOD / 2 - 0.002) }}>
                    {has(product.id) ? <Check /> : product.price == null ? "Ask" : priceText(product.price)}
                  </span>
                </button>
              </li>
            ))}
          </ul>
          {size && next && (
            <Link to={next.to} className="group absolute whitespace-nowrap text-ink" style={{ left: end + size.h * 0.09, top: shelves[0] * size.h + size.h * 0.075 }}>
              <span className="block text-[15px]">Next room</span>
              <span className="title-lg mt-1 flex items-center gap-3">
                {next.label}
                <span className="transition-transform duration-300 ease-out group-hover:translate-x-1.5"><Right /></span>
              </span>
            </Link>
          )}
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 top-[76px] lg:top-[88px]">
        <div className="wrap flex items-center justify-between gap-4">
          <h1 className="panel title-md -ml-3 flex h-[52px] items-center px-4">{title}</h1>
          <div className="pointer-events-auto -mr-3 flex items-center gap-2">
            <div className="panel flex p-1 max-md:hidden">
              <button type="button" onClick={() => go(-1)} aria-label="Back along the shelf" className="grid h-11 w-11 place-items-center rounded-lg transition-colors hover:bg-stage"><Left /></button>
              <button type="button" onClick={() => go(1)} aria-label="Further along the shelf" className="grid h-11 w-11 place-items-center rounded-lg transition-colors hover:bg-stage"><Right /></button>
            </div>
            {controls}
          </div>
        </div>
      </div>

      {!tray.length && (
        <p className="panel absolute bottom-3 left-1/2 flex h-[52px] -translate-x-1/2 items-center whitespace-nowrap px-5 text-[15px] text-mute lg:bottom-5">{note}</p>
      )}
      {open && <ItemCard {...open} onClose={close} />}
    </section>
  );
}

/** Opens beside the thing on a wide screen, and from the bottom on a phone. */
function ItemCard({ product, rect, button, onClose }) {
  const { addToCart } = useCart();
  const { put, take, has, full } = useTray();
  const card = useRef(null);
  const first = useRef(null);
  const on = has(product.id);
  const asking = product.soldOut || product.price == null;

  useEffect(() => {
    first.current?.focus({ preventScroll: true });
    const key = (e) => e.key === "Escape" && onClose();
    const away = (e) => { if (!card.current?.contains(e.target) && !button.contains(e.target)) onClose(false); };
    window.addEventListener("keydown", key);
    window.addEventListener("pointerdown", away);
    return () => { window.removeEventListener("keydown", key); window.removeEventListener("pointerdown", away); };
  }, [onClose, button]);

  const wide = innerWidth >= 768;
  const W = 304;
  const right = rect.right + 14 + W < innerWidth - 12;
  const place = wide
    ? { width: W, left: right ? rect.right + 14 : Math.max(12, rect.left - 14 - W), top: Math.max(100, Math.min(rect.top - 40, innerHeight - 340)), transformOrigin: right ? "0 70px" : "100% 70px" }
    : undefined;

  return createPortal(
    <div ref={card} role="dialog" aria-label={product.name} style={place}
      className="room-card fixed z-[60] rounded-media bg-white p-5 shadow-drawer max-md:inset-x-3 max-md:bottom-3">
      <div className="flex items-start justify-between gap-3">
        <h2 className="title-md">{product.name}</h2>
        <button type="button" onClick={() => onClose()} aria-label="Close" className="-mr-2.5 -mt-2.5 grid h-11 w-11 shrink-0 place-items-center rounded-lg text-mute transition-colors hover:text-ink"><Close /></button>
      </div>
      <p className="mt-1">
        {priceLabel(product)}
        {!asking && product.mrp > product.price && <s className="ml-2 text-mute">{priceText(product.mrp)}</s>}
      </p>
      {product.tagline && <p className="mt-2 line-clamp-3 text-[15px] text-mute">{product.tagline}</p>}
      <div className="mt-5 flex flex-col gap-2">
        <button ref={first} type="button" disabled={!on && full} className={`btn ${on ? "bg-stage" : "btn-primary"} disabled:opacity-50`}
          onClick={() => {
            if (on) return take(product.id);
            fly(button.getBoundingClientRect(), smallCut(product));
            put(product);
            onClose();
          }}>
          {on ? "Take off the tray" : full ? "Your tray is full" : "Put on tray"}
        </button>
        {asking ? (
          <a className="btn bg-stage" target="_blank" rel="noopener noreferrer"
            href={whatsapp(product.soldOut ? `Hi Something & Co! When will the ${product.name} be back?` : `Hi Something & Co! Is the ${product.name} available, and what does it cost?`)}>
            Ask on WhatsApp
          </a>
        ) : !on && (
          <button type="button" className="btn bg-stage" onClick={() => { addToCart(product); onClose(); }}>Straight to bag</button>
        )}
      </div>
      {!product.fromStock && <Link to={pathFor(product)} className="link mt-4 inline-block text-[15px]">See it up close</Link>}
    </div>,
    document.body
  );
}
