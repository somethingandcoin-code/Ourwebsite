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

const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * How the wall fits the screen. Wide screens show all of it. A phone steps closer: the wall is taller than the screen,
 * and two shelves fill the space between the buttons and the tray, or three when there is height for them.
 */
function fit(w, h) {
  if (w >= 768) return { w, h, wall: h, top: 0, rows: 3, close: false };
  const above = 128, below = 144; // the tray has its own place, so nothing moves when it arrives
  const room = Math.max(260, h - above - below);
  const rows = room / 0.665 >= 860 ? 3 : 2;
  const wall = Math.min(1080, room / (rows === 3 ? 0.665 : 0.445));
  const foot = (rows === 3 ? 0.811 : 0.578) + WOOD;
  return { w, h, wall, top: Math.min(0, h - below - foot * wall), rows, close: true };
}

/** Stands everything in straight columns, top shelf to bottom. A short list spreads out over the wall, still in columns. */
function arrange(items, { w: wide, wall, rows, close }, start) {
  if (!items.length) return [[], start];
  const sizes = items.map((product) => {
    const h = (standing(product) / 100) * TALLEST * wall;
    return { product, w: h * product.ratio, h };
  });
  const columns = Math.ceil(items.length / rows);
  let pitch = close ? wide / 2.7 : Math.max(58, ...sizes.map((s) => s.w)) + wall * 0.042;
  let from = close ? 8 : start + wall * 0.03;
  let end = from + columns * pitch;
  if (end <= wide * 0.8) {
    pitch *= Math.min(2.1, (wide - start * 2) / (columns * pitch));
    from = (wide - columns * pitch) / 2;
    end = wide - 40;
  }
  const most = pitch * 0.9;
  return [sizes.map(({ product, w, h }, i) => {
    const k = Math.min(1, most / w);
    return { product, row: i % rows, x: from + (Math.floor(i / rows) + 0.5) * pitch - (w * k) / 2, w: w * k, h: h * k, pitch };
  }), end];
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

/** Scrolling down walks along too, since the room has nowhere else to go. Eased, so a mouse wheel does not jump. */
function useWheel(section, ref) {
  useEffect(() => {
    const box = section.current, el = ref.current;
    let to = null, t = 0, frame = 0;
    const stop = () => { cancelAnimationFrame(frame); to = null; };
    const glide = (now) => {
      const d = to - el.scrollLeft;
      if (Math.abs(d) < 1) { el.scrollLeft = to; to = null; return; }
      el.scrollLeft += d * (1 - Math.exp(-(now - t) / 80)) || Math.sign(d);
      t = now;
      frame = requestAnimationFrame(glide);
    };
    const wheel = (e) => {
      if (e.ctrlKey || "near" in el.dataset) return;
      if (Math.abs(e.deltaX) >= Math.abs(e.deltaY)) return stop(); // sideways already
      e.preventDefault();
      const by = e.deltaY * (e.deltaMode === 1 ? 32 : e.deltaMode === 2 ? el.clientWidth * 0.8 : 1);
      const fresh = to == null;
      to = Math.max(0, Math.min(el.scrollWidth - el.clientWidth, (fresh ? el.scrollLeft : to) + by));
      if (calm()) { el.scrollLeft = to; to = null; return; }
      if (fresh) { t = performance.now(); frame = requestAnimationFrame(glide); }
    };
    box.addEventListener("wheel", wheel, { passive: false });
    window.addEventListener("pointerdown", stop);
    return () => { stop(); box.removeEventListener("wheel", wheel); window.removeEventListener("pointerdown", stop); };
  }, [section, ref]);
}

/** Where the camera stands for one thing: how much closer, and how far the wall moves. */
function shot({ row, x, w, h }, { w: W, h: H, wall, top: wallTop }, shelf, scrolled) {
  const wide = W >= 900;
  const left = wide ? Math.max(20, (W - 1680) / 2) : 0;
  const right = wide ? W - Math.min(W * 0.36, 440) - left - 40 : W;
  const top = wide ? 104 : 84;
  const base = H * (wide ? 0.79 : 0.395);
  const scale = Math.max(1.25, Math.min(((base - top) * 0.9) / h, ((right - left) * 0.66) / w, 5));
  return {
    scale,
    x: (left + right) / 2 + scrolled - (x + w / 2) * scale,
    y: base - (wallTop + shelf * wall) * scale,
  };
}

/** Stands the rooms side by side: where each one starts, and everything in them. */
function build(rooms, size, arrived) {
  const start = Math.max(4, Math.min(52, size.w * 0.034) - size.wall * 0.03);
  const open = rooms.filter((r) => r.items.length || r.kind === arrived);
  const placed = [], segs = [];
  let x = 0, end = 0;
  open.forEach((room, i) => {
    const lead = i ? Math.round(size.close ? size.w * 0.5 : Math.min(size.w * 0.72, size.wall * 0.42)) : 0; // the way in, with the room's name
    const [list, stop] = arrange(room.items, size, start);
    const last = i === open.length - 1;
    const w = lead + (last ? Math.max(size.w, stop + (size.close ? size.wall * 0.09 + 320 : 540)) : Math.max(size.w * 0.8, stop + size.wall * 0.06));
    list.forEach((p, n) => placed.push({ ...p, x: x + lead + p.x, room, n, of: list.length }));
    segs.push({ room, x, w, lead, end: x + lead + stop });
    end = x + lead + stop;
    x += w;
  });
  return { placed, segs, end, width: x };
}
const shelfAt = (size, room, row) => size.top + WALLS[room.wall].shelves[row] * size.wall;
const EMPTY = { placed: [], segs: [], end: 0, width: 0 };

/**
 * One long walk through every room. `kind` is the room being looked at, which follows the scrolling through `onCross`.
 * `arrived` changes when someone asks for a room by name, and takes them to its start.
 * `openId` is the thing the camera is on. The page keeps it in the address, so Back steps away from it.
 */
export default function Room({ rooms, kind, arrived, note, next, tools, floor, openId, onCross, onOpen, onMove, onClose }) {
  const section = useRef(null);
  const scroller = useRef(null);
  const plane = useRef(null);
  const near = useRef(false);
  const anchor = useRef({ kind: arrived.kind, dx: 0 }); // where we stand, so rooms can change size around us
  const seen = useRef({});
  const [size, setSize] = useState(null);
  const [ends, setEnds] = useState([true, false, false]); // at the very start, at the end of this room, at the very end
  const { has, items: tray } = useTray();
  const here = rooms.find((r) => r.kind === kind);

  useLayoutEffect(() => {
    const el = section.current;
    const read = () => setSize(fit(el.clientWidth, el.clientHeight));
    read();
    const watch = new ResizeObserver(read);
    watch.observe(el);
    return () => watch.disconnect();
  }, []);
  useDrag(scroller);
  useWheel(section, scroller);

  const { placed, segs, end, width } = useMemo(() => (size ? build(rooms, size, arrived.kind) : EMPTY), [rooms, size, arrived.kind]);
  const open = (openId && placed.find((p) => p.product.id === openId)) || null;
  const mine = open && placed.filter((p) => p.room === open.room);
  const from = segs.find((g) => g.room.kind === arrived.kind)?.x ?? 0;
  const follows = segs[segs.findIndex((g) => g.room.kind === kind) + 1];

  const look = useCallback(() => {
    const el = scroller.current;
    if (!segs.length || "peek" in el.dataset) return; // sliding by itself for a moment
    const x = el.scrollLeft, w = el.clientWidth;
    const seg = [...segs].reverse().find((g) => g.x <= x + w / 2) || segs[0];
    anchor.current = { kind: seg.room.kind, dx: x - seg.x };
    const now = [x < 8, x + w > seg.end + 24, x + w > end + 24]; // the last thing is in view
    setEnds((was) => (was.every((v, i) => v === now[i]) ? was : now));
    if (!openId) onCross(seg.room.kind);
  }, [segs, end, openId, onCross]);

  // Stand at the start of a room that was asked for or narrowed down, and stay put when rooms before it grow
  useLayoutEffect(() => {
    if (!segs.length) return;
    const was = seen.current;
    const filters = Object.fromEntries(rooms.map((r) => [r.kind, r.filter]));
    if (was.arrived !== arrived) anchor.current = { kind: arrived.kind, dx: 0 };
    else if (was.filters[anchor.current.kind] !== filters[anchor.current.kind]) anchor.current.dx = 0;
    seen.current = { arrived, filters };
    const seg = segs.find((g) => g.room.kind === anchor.current.kind);
    if (seg) scroller.current.scrollLeft = seg.x + anchor.current.dx;
  }, [segs, rooms, arrived]);
  useEffect(() => { if (!openId) look(); }, [openId, look]);

  // The camera. Scrolling stays where it is and the wall itself moves closer.
  useLayoutEffect(() => {
    const el = scroller.current, wallEl = plane.current;
    if (!size || (openId && !open)) return;
    const middle = open && Math.max(0, Math.min(width - size.w, open.x + open.w / 2 - size.w / 2));
    if (open) {
      const seen = open.x >= el.scrollLeft && open.x + open.w <= el.scrollLeft + size.w;
      if (!near.current && !seen) { el.scrollLeft = middle; wallEl.getBoundingClientRect(); } // came from a link
      const s = shot(open, size, WALLS[open.room.wall].shelves[open.row], el.scrollLeft);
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
  }, [openId, open, size, width]);

  const hinting = useWalkHint(scroller, placed.length > 0 && end > size.w);
  const walk = (to) => { knowsHow(); scroller.current.scrollTo({ left: to, behavior: calm() ? "auto" : "smooth" }); };
  const go = (d) => walk(scroller.current.scrollLeft + d * size.w * 0.7);
  const step = useCallback((d) => onMove(mine[(open.n + d + mine.length) % mine.length].product), [open, mine, onMove]);
  const button = useCallback((id) => scroller.current?.querySelector(`[data-id="${CSS.escape(id)}"]`), []);
  const leave = useCallback(() => {
    const was = button(openId);
    onClose();
    requestAnimationFrame(() => was?.focus({ preventScroll: true }));
  }, [button, openId, onClose]);

  // On a phone, a swipe over the thing itself goes to the one next to it
  const finger = useRef(null);
  const swipe = {
    onTouchStart: (e) => { finger.current = open && e.touches.length === 1 && !e.target.closest(".near-card") ? [e.touches[0].clientX, e.touches[0].clientY] : null; },
    onTouchEnd: (e) => {
      if (!finger.current || !open) return;
      const dx = e.changedTouches[0].clientX - finger.current[0], dy = e.changedTouches[0].clientY - finger.current[1];
      finger.current = null;
      if (Math.abs(dx) > 44 && Math.abs(dx) > Math.abs(dy) * 1.5 && open.of > 1) { e.preventDefault(); step(dx < 0 ? 1 : -1); }
    },
  };

  return (
    <section ref={section} aria-label={here.title} className="room relative h-[100dvh] min-h-[440px] overflow-hidden" data-close={size?.close ? "" : undefined} {...swipe}>
      <h1 className="sr-only">{here.title}</h1>
      <div ref={scroller} onScroll={look} onClick={(e) => open && !e.target.closest(".room-item") && leave()}
        className="room-scroll absolute inset-0 overflow-x-auto overflow-y-hidden overscroll-x-contain scrollbar-hide">
        <div ref={plane} className="room-plane relative h-full" style={{ width }}>
          {size && segs.map(({ room, x, w, lead }, i) => {
            const bay = size.wall * WALLS[room.wall].ratio;
            const before = i ? 0 : bay; // one more piece of wall on the far left, for when the camera is on the first things
            return (
              <div key={room.kind}>
                <div className="absolute inset-y-0 overflow-hidden" style={{ left: x - before, width: w + before }} aria-hidden>
                  {Array.from({ length: Math.ceil((w + before) / (bay - 1)) }, (_, n) => (
                    <img key={n} src={`/images/room/${room.wall}.webp`} alt="" draggable={false} className="absolute max-w-none"
                      style={{ left: n * (bay - 1), width: bay, top: size.top, height: size.wall, transform: (n + i) % 2 ? undefined : "scaleX(-1)" }} />
                  ))}
                </div>
                {i > 0 && (
                  <>
                    <div className="room-post" style={{ left: x, width: Math.max(16, size.wall * 0.026) }} aria-hidden />
                    <p className="room-sign" data-away={open ? "" : undefined} style={{ left: x + size.wall * (size.close ? 0.05 : 0.085), width: lead - size.wall * (size.close ? 0.05 : 0.085), top: shelfAt(size, room, 0) + size.wall * 0.065 }}>
                      <span className="title-lg block">{room.title}</span>
                      <span className="mt-1 block text-[15px]">{room.items.length} {room.items.length === 1 ? room.one : room.many}</span>
                    </p>
                  </>
                )}
              </div>
            );
          })}
          <ul>
            {placed.map(({ product, row, x, w, h, room, pitch }) => {
              const here = product.id === openId;
              const away = x - from; // how far from where we came in
              return (
                <li key={product.id}>
                  <button
                    type="button"
                    className="room-item"
                    data-id={product.id}
                    data-first={(away >= 0 && away < size.w) || undefined}
                    data-open={here || undefined}
                    tabIndex={open && !here ? -1 : undefined}
                    aria-label={`${product.name}, ${priceLabel(product)}${has(product.id) ? ", on your tray" : ""}. ${here ? "Step back" : "Look closer"}`}
                    style={{ left: x, width: w, height: h, top: shelfAt(size, room, row) - h + size.wall * 0.004, "--late": `${(Math.max(0, away) / size.w) * 260 + row * 50}ms` }}
                    onClick={() => (here ? leave() : !open ? onOpen(product, room.kind) : open.room === room ? onMove(product) : leave())}
                  >
                    <img src={smallCut(product)} alt="" loading={away >= 0 && away < size.w * 1.6 ? "eager" : "lazy"} draggable={false} />
                    {here && <img className="room-sharp" src={product.cut} alt="" draggable={false} onLoad={(e) => { e.currentTarget.dataset.ready = ""; }} />}
                    <span className="room-name">{product.name}</span>
                    <span className="room-ticket tnum" data-on={has(product.id) || undefined} style={{ top: h + size.wall * (WOOD / 2 - 0.002) + (size.close ? 5 : 0), maxWidth: size.close ? pitch - 8 : undefined }}>
                      {size.close && <span className="room-tag">{product.name}</span>}
                      {has(product.id) ? <Check /> : product.price == null ? "Ask" : priceText(product.price)}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
          {placed.length > 0 && (
            <Link to={next.to} tabIndex={open ? -1 : undefined} className={`group absolute whitespace-nowrap rounded-media bg-white px-6 py-5 transition-opacity duration-200 ${open ? "pointer-events-none opacity-0" : ""}`} style={{ left: end + size.wall * 0.09, top: size.top + (WALLS.sage.shelves[0] + 0.06) * size.wall }}>
              <span className="block text-[15px] text-mute">{next.note}</span>
              <span className="title-lg mt-0.5 flex items-center gap-3">
                {next.label}
                <span className="transition-transform duration-300 ease-out group-hover:translate-x-1.5"><Right /></span>
              </span>
            </Link>
          )}
        </div>
      </div>

      {/* How to walk along, in a light from the side there is more on. The words and the light come and go together. */}
      <div className="room-halo" data-on={hinting && !open && !ends[2] ? "" : undefined} aria-hidden>
        <p>
          <span className="block"><span className="by-pointer">Scroll or drag</span><span className="by-touch">Drag</span> for</span>
          <span className="flex items-center justify-end gap-2">{here.walk.toLowerCase()} <span className="room-nudge"><Right /></span></span>
        </p>
      </div>

      {/* The bar at the top is for the shop. Everything about this room stands on the floor, clear of the shelves. */}
      <div className="room-tools absolute inset-x-0 top-[78px] lg:hidden" data-away={open ? "" : undefined} inert={!!open}>
        <div className="wrap"><div className="-mx-3 flex items-start justify-between gap-2">{tools}</div></div>
      </div>
      <div className="room-tools absolute inset-x-0 bottom-3 lg:bottom-5" data-away={open ? "" : undefined} inert={!!open}>
        <div className="wrap">
          <div className="-mx-3 grid items-center gap-3 lg:grid-cols-[1fr_auto_1fr]">
            <div className="flex gap-2 max-lg:hidden">{floor}</div>
            <p className="room-hint" data-shown={note ? "" : undefined} data-raised={tray.length ? "" : undefined}>{note}</p>
            {placed.length > 0 && (
              <div className="flex justify-end gap-2 max-lg:hidden">
                <button type="button" onClick={() => go(-1)} disabled={ends[0]} aria-label="Walk back along the shelf" className="floor-button w-14"><Left /></button>
                {ends[1] && follows ? (
                  <button type="button" onClick={() => walk(follows.x)} className="floor-button gap-3 px-5">{follows.room.title} <Right /></button>
                ) : ends[2] ? (
                  <Link to={next.to} className="floor-button gap-3 px-5">{next.label} <Right /></Link>
                ) : (
                  <button type="button" onClick={() => go(1)} className="floor-button gap-3 px-5">{here.walk} <Right /></button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {open && <CloseUp product={open.product} place={[open.n + 1, open.of]} one={open.of < 2} button={button} onStep={step} onClose={leave} />}
    </section>
  );
}
