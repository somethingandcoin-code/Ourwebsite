import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { pathFor } from "../data/products.js";
import { priceText } from "../context/CartContext.jsx";
import { useDrift } from "../lib/useDrift.js";
import ProductPanel from "./ProductPanel.jsx";
import { Left, Pause, Play, Right } from "./Icons.jsx";

export const BASE = 560; // unscaled height of every cut-out, in px

/** Split items into n consecutive rows of roughly equal width. */
function toRows(list, n) {
  const total = list.reduce((s, i) => s + i.size * i.ratio, 0);
  const rows = [[]];
  let sum = 0;
  list.forEach((item) => {
    const w = item.size * item.ratio;
    if (rows.length < n && rows[rows.length - 1].length && sum + w / 2 > (total / n) * rows.length) rows.push([]);
    rows[rows.length - 1].push(item);
    sum += w;
  });
  return rows;
}

/** Line-up: everything stands on shared baselines at true relative size. */
export function lineUp(list, { w, h, gutter }, { max = 13, topOffset = 0 } = {}) {
  const wide = w >= 900;
  const gap = wide ? 30 : 18;
  const top = (wide ? 250 : 252) + topOffset;
  const bottom = wide ? 150 : 104;
  const areaH = Math.max(160, h - top - bottom);
  let best = null;
  for (const n of wide ? [1] : [2, 3, 4]) {
    const rows = toRows(list, Math.min(n, list.length));
    const rowGap = 30;
    const byWidth = Math.min(...rows.map((r) => (w - gutter * 2 - gap * (r.length - 1)) / r.reduce((s, i) => s + i.size * i.ratio, 0)));
    const heights = rows.map((r) => Math.max(...r.map((i) => i.size)));
    const byHeight = (areaH - rowGap * (rows.length - 1)) / heights.reduce((a, b) => a + b, 0);
    const k = Math.min(byWidth, byHeight, wide ? max : max * 0.7);
    if (!best || k > best.k) best = { k, rows, heights, rowGap };
  }
  const { k, rows, heights, rowGap } = best;
  const used = heights.reduce((a, b) => a + b, 0) * k + rowGap * (rows.length - 1);
  let y = top + (areaH - used) * (wide ? 0.62 : 0.5);
  const pos = {};
  rows.forEach((row, r) => {
    y += heights[r] * k;
    const rowW = row.reduce((s, i) => s + i.size * i.ratio * k, 0) + gap * (row.length - 1);
    let x = (w - rowW) / 2;
    row.forEach((i) => {
      const iw = i.size * i.ratio * k;
      pos[i.id] = { x: x + iw / 2, y, s: (i.size * k) / BASE, o: 1 };
      x += iw + gap;
    });
    y += rowGap;
  });
  return pos;
}

/** One endless row, longer than the screen, so pieces can leave on the left and return on the right. */
function conveyor(list, { w, h, gutter }) {
  const biggest = Math.max(...list.map((i) => i.size));
  const k = Math.min(h * 0.3, w * 0.17) / biggest;
  const widths = list.reduce((s, i) => s + i.size * i.ratio * k, 0);
  const gap = Math.max(w * 0.04, (w + 420 - widths) / list.length);
  const pos = {};
  let x = gutter;
  list.forEach((i) => {
    const iw = i.size * i.ratio * k;
    pos[i.id] = { x: x + iw / 2, y: h * 0.72, s: (i.size * k) / BASE, o: 1 };
    x += iw + gap;
  });
  return { pos, length: widths + gap * list.length };
}

/** The page grid's left edge, which on very wide screens is more than its padding. */
export function gridEdge(el) {
  const wrap = el.querySelector(".wrap");
  return wrap.getBoundingClientRect().left - el.getBoundingClientRect().left + parseFloat(getComputedStyle(wrap).paddingLeft);
}

/** Close-up: one product forward, the next ones waiting to its right. */
function closeUp(list, activeId, { w, h }) {
  const wide = w >= 900;
  const biggest = Math.max(...list.map((i) => i.size));
  const at = list.findIndex((i) => i.id === activeId);
  const y = wide ? h * 0.8 : h - 40;
  const pos = {};
  list.forEach((item, i) => {
    let d = i - at;
    if (d < -1) d += list.length;
    const maxH = wide ? h * 0.58 : h - 150;
    const maxW = wide ? w * 0.34 : w * 0.78;
    // keep a hint of real scale: small things stay smaller than big ones
    const feel = 0.65 + 0.35 * (item.size / biggest);
    const height = Math.min(maxH * feel, maxW / item.ratio);
    if (d === 0) pos[item.id] = { x: wide ? w * 0.53 : w / 2, y, s: height / BASE, o: 1 };
    else if (d > 0 && d <= 2) pos[item.id] = { x: w * (0.53 + 0.29 * d), y: y - h * 0.03 * d, s: (height * 0.42) / BASE, o: wide ? 0.32 / d : 0 };
    else pos[item.id] = { x: d < 0 ? -w * 0.2 : w * 1.3, y, s: (height * 0.42) / BASE, o: 0 };
  });
  return pos;
}

function Pager({ at, total, step, className }) {
  const b = "grid h-11 w-11 place-items-center rounded-lg transition-colors hover:bg-stage";
  return (
    <div className={`panel flex items-center p-1 ${className}`}>
      <button type="button" onClick={() => step(-1)} className={b} aria-label="Previous product"><Left /></button>
      <span className="min-w-[4.5ch] text-center text-sm text-mute">{at + 1} / {total}</span>
      <button type="button" onClick={() => step(1)} className={b} aria-label="Next product"><Right /></button>
    </div>
  );
}

/**
 * items: everything on this shelf. home: the line-up's own address.
 * Items with inLineUp: false only appear in the close-up, or in a drifting row.
 * drift: on wide screens the line-up moves slowly and loops.
 */
export default function Stage({ activeId, items, home, title, titleAs: Title = "h1", intro, filters, more, back, drift = false }) {
  const ref = useRef(null);
  const navigate = useNavigate();
  const [box, setBox] = useState(null);
  const [hover, setHover] = useState(null);
  const [filter, setFilter] = useState("all");
  const [shown, setShown] = useState(false);
  const [stopped, setStopped] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const drag = useRef(null);
  const dragged = useRef(false);

  const active = items.find((p) => p.id === activeId) || null;

  useLayoutEffect(() => {
    const el = ref.current;
    const measure = () => {
      setBox({ w: el.clientWidth, h: el.clientHeight, gutter: gridEdge(el) });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Plants rise into place the first time the shelf comes into view.
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setShown(true), { threshold: 0.2 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => setHover(null), [activeId]);

  const visible = useMemo(
    () => items.filter((i) => i.inLineUp !== false && (filter === "all" || i.category === filter)),
    [filter, items]
  );

  const drifting = drift && !active && box?.w >= 900;
  const belt = useMemo(() => (drifting ? conveyor(items, box) : null), [drifting, items, box]);
  const pos = useMemo(() => {
    if (!box) return {};
    if (active) return closeUp(items, active.id, box);
    return belt ? belt.pos : lineUp(visible, box);
  }, [box, active, belt, visible, items]);
  const row = useDrift({ belt, paused: stopped || hover !== null, stage: ref });

  const step = (dir) => {
    const i = items.findIndex((p) => p.id === activeId);
    navigate(pathFor(items[(i + dir + items.length) % items.length]));
  };

  useEffect(() => {
    if (!active) return;
    const onKey = (e) => {
      if (e.target.closest?.("input, select, textarea, [role=dialog]")) return;
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
      if (e.key === "Escape" && !document.querySelector("[role=dialog]")) navigate(home);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const label = !active && hover ? items.find((i) => i.id === hover) : null;

  return (
    <section id="collection" aria-label={active ? active.name : title}>
      <div className="relative">
        <div
          ref={ref}
          data-close={active ? "" : undefined}
          className={`stage relative w-full overflow-clip ${
            active ? "h-[58svh] min-h-[400px] lg:h-[100svh] lg:min-h-[720px]" : "h-[100svh] min-h-[640px]"
          }`}
          onPointerDown={(e) => {
            if (e.button || (!active && !drifting)) return;
            drag.current = { start: e.clientX, last: e.clientX };
            dragged.current = false;
          }}
          onPointerMove={(e) => {
            if (!drag.current || !drifting) return;
            if (!dragged.current && Math.abs(e.clientX - drag.current.start) < 6) return;
            dragged.current = true;
            row.drag(true);
            row.move(e.clientX - drag.current.last);
            drag.current.last = e.clientX;
          }}
          onPointerUp={(e) => {
            const dx = drag.current ? e.clientX - drag.current.start : 0;
            drag.current = null;
            row.drag(false);
            if (active && Math.abs(dx) > 60) step(dx < 0 ? 1 : -1);
          }}
          onPointerLeave={() => { drag.current = null; row.drag(false); }}
          onPointerCancel={() => { drag.current = null; row.drag(false); }}
          style={{ touchAction: "pan-y" }}
        >
          {/* Title */}
          <div className="wrap relative z-10 pt-28 lg:pt-32 pointer-events-none">
            {!active && (
              <div className="animate-rise">
                <Title className="title-lg">{title}</Title>
                <p className="mt-3 max-w-[44ch] text-mute">{intro}</p>
              </div>
            )}
          </div>

          {/* Products */}
          {box &&
            items.map((item, i) => {
              const p = pos[item.id] || { x: box.w / 2, y: box.h * 0.7, s: 0.05, o: 0 };
              const isActive = active?.id === item.id;
              const w = BASE * item.ratio;
              const dim = !active && hover && hover !== item.id;
              return (
                <Link
                  key={item.id}
                  ref={row.node(item.id)}
                  to={pathFor(item)}
                  draggable={false}
                  aria-label={`${item.name}, ${priceText(item.price)}`}
                  aria-hidden={p.o === 0 || isActive || undefined}
                  tabIndex={p.o === 0 || isActive ? -1 : 0}
                  onMouseEnter={() => setHover(item.id)}
                  onMouseLeave={() => setHover(null)}
                  onFocus={(e) => {
                    setHover(item.id);
                    if (belt && e.currentTarget.matches(":focus-visible")) row.reveal(item.id, box.w / 2);
                  }}
                  onBlur={() => setHover(null)}
                  onClick={(e) => (isActive || dragged.current) && e.preventDefault()}
                  className="stage-item"
                  style={{
                    width: w,
                    height: BASE,
                    transform: `translate3d(${p.x - w / 2}px, ${p.y - BASE + (shown ? 0 : 24)}px, 0) scale(${p.s})`,
                    opacity: shown ? (dim ? 0.22 : p.o) : 0,
                    transitionDelay: shown && !active ? `${i * 12}ms` : "0ms",
                    zIndex: isActive ? 3 : 1,
                    pointerEvents: p.o === 0 ? "none" : "auto",
                    cursor: isActive ? "grab" : "pointer",
                  }}
                >
                  <img src={item.image} alt="" draggable={false} />
                  {(isActive || hover === item.id) && <img src={item.cut} alt="" draggable={false} />}
                </Link>
              );
            })}

          {/* Name under the hovered piece */}
          {label && pos[label.id] && (
            <div
              key={label.id}
              ref={row.label}
              data-id={label.id}
              className="pointer-events-none absolute z-10 hidden w-48 text-center lg:block"
              style={{
                left: belt ? pos[label.id].x : Math.min(Math.max(pos[label.id].x, 110), box.w - 110),
                top: pos[label.id].y + 22,
                translate: "-50% 0",
              }}
            >
              <div className="animate-fade-in text-[15px]">
                <p className="font-medium">{label.name}</p>
                <p className="text-mute tnum">{priceText(label.price)}</p>
              </div>
            </div>
          )}

          {/* Bottom bar */}
          <div className="absolute inset-x-0 bottom-0 z-10">
            <div className={`wrap flex items-end justify-between gap-4 pb-5 lg:pb-7 ${active ? "max-lg:hidden" : ""}`}>
              {active ? (
                <Pager at={items.indexOf(active)} total={items.length} step={step} className="-mr-3 ml-auto" />
              ) : (
                <>
                  {filters ? (
                    <div className="panel -mx-3 flex max-w-[calc(100%+24px)] overflow-x-auto p-1 scrollbar-hide" role="group" aria-label="Filter">
                      {filters.map((c) => (
                        <button
                          key={c.id}
                          type="button"
                          aria-pressed={filter === c.id}
                          onClick={() => { setHover(null); setFilter(c.id); }}
                          className={`h-11 shrink-0 rounded-lg px-3 text-sm transition-colors lg:px-4 ${
                            filter === c.id ? "bg-stage text-ink" : "text-mute hover:text-ink"
                          }`}
                        >
                          {c.label}
                        </button>
                      ))}
                    </div>
                  ) : drifting ? (
                    <button
                      type="button"
                      onClick={() => setStopped((v) => !v)}
                      aria-label={stopped ? "Let the plants move" : "Pause the moving plants"}
                      className="panel -ml-3 grid h-[52px] w-[52px] place-items-center text-mute transition-colors hover:text-ink"
                    >
                      {stopped ? <Play /> : <Pause />}
                    </button>
                  ) : <span />}
                  {more && <Link to={more.to} className={`link flex h-[52px] items-center text-[15px] ${filters ? "max-lg:hidden" : ""}`}>{more.label}</Link>}
                </>
              )}
            </div>
          </div>
        </div>

        {active && <ProductPanel key={active.id} product={active} back={{ to: home, label: back }} pager={<Pager at={items.indexOf(active)} total={items.length} step={step} className="-mr-3 lg:hidden" />} />}
      </div>
    </section>
  );
}
