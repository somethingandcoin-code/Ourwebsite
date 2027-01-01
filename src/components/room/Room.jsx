import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { priceLabel, priceText } from "../../context/CartContext.jsx";
import { useTray } from "../../context/TrayContext.jsx";
import { smallCut, standing } from "../../lib/size.js";
import { knowsHow, useWalkHint } from "../../lib/useWalkHint.js";
import { Check, Left, Right } from "../Icons.jsx";
import CloseUp from "./CloseUp.jsx";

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

/** Stands everything on three shelves, always filling the shortest one next. A short list spreads out over the wall. */
function arrange(items, height, start, wide) {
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
  const end = Math.max(...ends);
  if (!placed.length || end > wide * 0.8) return [placed, end];
  const k = Math.min(2.1, (wide - start * 2) / end);
  const shift = (wide - end * k) / 2;
  for (const p of placed) p.x = shift + (p.x + p.w / 2) * k - p.w / 2;
  return [placed, wide - 40];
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
      if (e.pointerType !== "mouse" || e.button || "near" in el.dataset) return;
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

/** Where the camera stands for one thing: how much closer, and how far the wall moves. */
function shot({ row, x, w, h }, { w: W, h: H }, shelf, scrolled) {
  const wide = W >= 900;
  const left = wide ? Math.max(20, (W - 1680) / 2) : 0;
  const right = wide ? W - Math.min(W * 0.36, 440) - left - 40 : W;
  const top = wide ? 104 : 84;
  const base = H * (wide ? 0.79 : 0.395);
  const scale = Math.max(1.25, Math.min(((base - top) * 0.9) / h, ((right - left) * 0.66) / w, 5));
  return {
    scale,
    x: (left + right) / 2 + scrolled - (x + w / 2) * scale,
    y: base - shelf * H * scale,
  };
}

/**
 * `openId` is the thing the camera is on. The page keeps it in the address, so Back steps away from it.
 */
export default function Room({ title, note, hint, more, wall, items, next, tools, floor, openId, onOpen, onMove, onClose }) {
  const { ratio, shelves } = WALLS[wall];
  const section = useRef(null);
  const scroller = useRef(null);
  const plane = useRef(null);
  const near = useRef(false);
  const [size, setSize] = useState(null);
  const [ends, setEnds] = useState([true, false]); // at the start, at the end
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
    () => (size ? arrange(items, size.h, Math.max(4, Math.min(52, size.w * 0.034) - size.h * 0.03), size.w) : [[], 0]),
    [items, size]
  );
  const width = size ? Math.max(size.w, end + (next ? Math.min(size.w * 0.92, 540) : 40)) : 0;
  const bay = size ? size.h * ratio : 1;
  const at = placed.findIndex((p) => p.product.id === openId);
  const open = at < 0 ? null : placed[at];

  const readEnds = useCallback(() => {
    const el = scroller.current;
    if ("peek" in el.dataset) return; // sliding by itself for a moment
    const now = [el.scrollLeft < 8, el.scrollLeft + el.clientWidth > end + 24]; // the last thing is in view
    setEnds((was) => (was[0] === now[0] && was[1] === now[1] ? was : now));
  }, [end]);
  useEffect(() => { if (!openId) readEnds(); }, [width, size, openId, readEnds]);

  // The camera. Scrolling stays where it is and the wall itself moves closer.
  useLayoutEffect(() => {
    const el = scroller.current, wallEl = plane.current;
    if (!size || (openId && !open)) return;
    const middle = open && Math.max(0, Math.min(width - size.w, open.x + open.w / 2 - size.w / 2));
    if (open) {
      const seen = open.x >= el.scrollLeft && open.x + open.w <= el.scrollLeft + size.w;
      if (!near.current && !seen) { el.scrollLeft = middle; wallEl.getBoundingClientRect(); } // came from a link
      const s = shot(open, size, shelves[open.row], el.scrollLeft);
      near.current = { middle, s };
      el.dataset.near = "";
      wallEl.style.transform = `translate(${s.x}px, ${s.y}px) scale(${s.scale})`;
    } else if (near.current) {
      // Step back to where the last thing stands, without a jump
      const { middle: to, s } = near.current;
      const d = to - el.scrollLeft;
      if (Math.abs(d) > size.w * 0.4) {
        wallEl.style.transition = "none";
        el.scrollLeft = to;
        wallEl.style.transform = `translate(${s.x + d}px, ${s.y}px) scale(${s.scale})`;
        wallEl.getBoundingClientRect();
        wallEl.style.transition = "";
      }
      near.current = false;
      wallEl.style.transform = "translate(0px, 0px) scale(1)";
      delete el.dataset.near;
    }
  }, [openId, open, size, shelves, width]);

  const hinting = useWalkHint(scroller, placed.length > 0 && end > size.w);
  const go = (d) => { knowsHow(); scroller.current.scrollBy({ left: d * size.w * 0.7, behavior: calm() ? "auto" : "smooth" }); };
  const step = useCallback((d) => onMove(placed[(at + d + placed.length) % placed.length].product), [at, placed, onMove]);
  const button = useCallback((id) => scroller.current?.querySelector(`[data-id="${CSS.escape(id)}"]`), []);
  const leave = useCallback(() => {
    const was = button(openId);
    onClose();
    requestAnimationFrame(() => was?.focus({ preventScroll: true }));
  }, [button, openId, onClose]);

  return (
    <section ref={section} aria-label={title} className="room relative h-[100svh] max-h-[1000px] min-h-[600px] overflow-hidden">
      <h1 className="sr-only">{title}</h1>
      <div ref={scroller} onScroll={readEnds} onClick={(e) => open && !e.target.closest(".room-item") && leave()}
        className="room-scroll absolute inset-0 overflow-x-auto overflow-y-hidden overscroll-x-contain scrollbar-hide">
        <div ref={plane} className="room-plane relative h-full" style={{ width }}>
          {/* One more piece of wall on the left, for when the camera is on the first things */}
          <div className="absolute inset-y-0 right-0 overflow-hidden" style={{ left: -bay }} aria-hidden>
            {size && Array.from({ length: Math.ceil(width / bay) + 1 }, (_, i) => (
              <img key={i} src={`/images/room/${wall}.webp`} alt="" draggable={false} className="absolute top-0 h-full max-w-none"
                style={{ left: i * (bay - 1) + 1, width: bay, transform: i % 2 ? undefined : "scaleX(-1)" }} />
            ))}
          </div>
          <ul>
            {placed.map(({ product, row, x, w, h }) => {
              const here = product.id === openId;
              return (
                <li key={product.id}>
                  <button
                    type="button"
                    className="room-item"
                    data-id={product.id}
                    data-first={x < size.w || undefined}
                    data-open={here || undefined}
                    tabIndex={open && !here ? -1 : undefined}
                    aria-label={`${product.name}, ${priceLabel(product)}${has(product.id) ? ", on your tray" : ""}. ${here ? "Step back" : "Look closer"}`}
                    style={{ left: x, width: w, height: h, top: shelves[row] * size.h - h + size.h * 0.004, "--late": `${(x / size.w) * 260 + row * 50}ms` }}
                    onClick={() => (here ? leave() : open ? onMove(product) : onOpen(product))}
                  >
                    <img src={smallCut(product)} alt="" loading={x < size.w * 1.6 ? "eager" : "lazy"} draggable={false} />
                    {here && <img className="room-sharp" src={product.cut} alt="" draggable={false} onLoad={(e) => { e.currentTarget.dataset.ready = ""; }} />}
                    <span className="room-name">{product.name}</span>
                    <span className="room-ticket tnum" data-on={has(product.id) || undefined} style={{ top: h + size.h * (WOOD / 2 - 0.002) }}>
                      {has(product.id) ? <Check /> : product.price == null ? "Ask" : priceText(product.price)}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
          {size && next && (
            <Link to={next.to} tabIndex={open ? -1 : undefined} className={`group absolute whitespace-nowrap rounded-media bg-white px-6 py-5 transition-opacity duration-200 ${open ? "pointer-events-none opacity-0" : ""}`} style={{ left: end + size.h * 0.09, top: shelves[0] * size.h + size.h * 0.06 }}>
              <span className="block text-[15px] text-mute">Next room</span>
              <span className="title-lg mt-0.5 flex items-center gap-3">
                {next.label}
                <span className="transition-transform duration-300 ease-out group-hover:translate-x-1.5"><Right /></span>
              </span>
            </Link>
          )}
        </div>
      </div>

      {/* Light spilling in from the right, for as long as there is more that way */}
      <div className="room-halo" data-on={placed.length > 0 && !open && !ends[1] ? "" : undefined} data-bright={hinting ? "" : undefined} aria-hidden />

      {/* The bar at the top is for the shop. Everything about this room stands on the floor, clear of the shelves. */}
      <div className="room-tools absolute inset-x-0 top-[78px] lg:hidden" data-away={open ? "" : undefined} inert={!!open}>
        <div className="wrap"><div className="-mx-3 flex items-start justify-between gap-2">{tools}</div></div>
      </div>
      <div className="room-tools absolute inset-x-0 bottom-3 lg:bottom-5" data-away={open ? "" : undefined} inert={!!open}>
        <div className="wrap">
          <div className="-mx-3 grid items-center gap-3 lg:grid-cols-[1fr_auto_1fr]">
            <div className="flex gap-2 max-lg:hidden">{floor}</div>
            <p className="room-hint" data-shown={note || (hinting && !open) ? "" : undefined} data-raised={tray.length ? "" : undefined}>{note || hint}</p>
            {placed.length > 0 && (
              <div className="flex justify-end gap-2 max-lg:hidden">
                <button type="button" onClick={() => go(-1)} disabled={ends[0]} aria-label="Walk back along the shelf" className="floor-button w-14"><Left /></button>
                {ends[1] && next ? (
                  <Link to={next.to} className="floor-button gap-3 px-5">{next.label} <Right /></Link>
                ) : (
                  <button type="button" onClick={() => go(1)} disabled={ends[1]} className="floor-button gap-3 px-5">{more} <Right /></button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {open && <CloseUp product={open.product} place={[at + 1, placed.length]} one={placed.length < 2} button={button} onStep={step} onClose={leave} />}
    </section>
  );
}
