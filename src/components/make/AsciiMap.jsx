import { useMemo, useRef } from "react";

const COLS = 50;
const ROWS = 30;
const RIM = 0.94;
const FILL = "@%&#*+~";

/** The pot from above, in text. Sand is raked round whatever stands in it. */
function sketch(things, shape, sand) {
  const n = shape === "square" ? 9 : 2;
  const flat = shape === "oval" ? 0.7 : 1;
  const inside = (u, v) => Math.abs(u) ** n + Math.abs(v / flat) ** n <= 1;
  const rows = [];
  for (let r = 0; r < ROWS; r++) {
    const runs = [];
    for (let c = 0; c < COLS; c++) {
      const u = ((c + 0.5) / COLS) * 2 - 1;
      const v = ((r + 0.5) / ROWS) * 2 - 1;
      const vs = v / flat;
      const within = inside(u, v);
      const rim = within && !(inside(u - 2 / COLS, v) && inside(u + 2 / COLS, v) && inside(u, v - 2 / ROWS) && inside(u, v + 2 / ROWS));
      let ch = " ", colour = sand;
      if (rim) {
        const nx = Math.abs(u) ** (n - 1), ny = Math.abs(vs) ** (n - 1) / flat, len = Math.hypot(nx, ny);
        ch = nx / len > 0.9 ? "|" : ny / len > 0.9 ? "-" : u * v > 0 ? "/" : "\\";
        colour = "#0c1714";
      } else if (within) {
        let near = 9;
        for (const t of things) {
          const dx = u - t.u, dy = v - t.v;
          const d = Math.hypot(dx, dy);
          const edge = t.mini
            ? (t.r * 0.86) / Math.max(Math.abs(dx), Math.abs(dy), 1e-6) * d
            : t.r * (0.74 + 0.26 * Math.abs(Math.cos((t.petals * Math.atan2(dy, dx)) / 2 + t.petals)));
          if (d < edge) {
            const k = d / edge;
            ch = t.mini ? ((c + r) % 2 ? "x" : "+") : FILL[Math.min(6, Math.floor(k * 7))];
            colour = t.colour;
            near = 0;
            break;
          }
          near = Math.min(near, d - t.r * 0.9);
        }
        if (near) {
          const wave = near < 0.62 ? Math.sin(near * 30) : Math.sin(v * 24);
          ch = wave > 0.5 ? ":" : wave > -0.35 ? "·" : " ";
        }
      }
      // Labels go on last, so an overlapping plant never hides one
      for (const t of things) {
        if (r === Math.floor(((t.v + 1) / 2) * ROWS) && Math.abs(c - Math.floor(((t.u + 1) / 2) * COLS)) < 2) {
          ch = c === Math.floor(((t.u + 1) / 2) * COLS) ? t.label : " ";
          colour = "#0c1714";
        }
      }
      const last = runs[runs.length - 1];
      if (last && (last.colour === colour || ch === " ")) last.text += ch;
      else runs.push({ colour, text: ch });
    }
    rows.push(runs);
  }
  return rows;
}

/** things: [{ key, label, name, x, y, r, colour, petals, mini }], x and y from -1 to 1. */
export default function AsciiMap({ things, shape, sand, onMove }) {
  const box = useRef(null);
  const drag = useRef(null);
  const flat = shape === "oval" ? 0.7 : 1;
  const placed = useMemo(
    () => things.map((t) => ({ ...t, u: t.x * (RIM - t.r * 0.62), v: t.y * (RIM - t.r * 0.62) * flat })),
    [things, flat]
  );
  const rows = useMemo(() => sketch(placed, shape, sand), [placed, shape, sand]);

  const move = (t, x, y) => {
    const far = Math.max(1, shape === "square" ? Math.max(Math.abs(x), Math.abs(y)) : Math.hypot(x, y));
    onMove(t.key, x / far, y / far);
  };
  const grab = (t) => (e) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { t, dx: e.clientX, dy: e.clientY, x: t.x, y: t.y };
  };
  const pull = (e) => {
    const d = drag.current;
    if (!d) return;
    const { width, height } = box.current.getBoundingClientRect();
    const reach = RIM - d.t.r * 0.62;
    move(d.t, d.x + ((e.clientX - d.dx) / width) * 2 / reach, d.y + ((e.clientY - d.dy) / height) * 2 / (reach * flat));
  };
  const drop = () => { drag.current = null; };
  const keys = (t) => (e) => {
    const step = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
    if (!step) return;
    e.preventDefault();
    move(t, t.x + step[0] * 0.1, t.y + step[1] * 0.1);
  };

  return (
    <div className="ascii">
      <div ref={box} className="relative mx-auto w-fit">
        <pre aria-hidden="true">
          {rows.map((runs, i) => (
            <span key={i} className="block">{runs.map((run, k) => <span key={k} style={{ color: run.colour }}>{run.text}</span>)}</span>
          ))}
        </pre>
        {placed.map((t) => (
          <button
            key={t.key}
            type="button"
            className="ascii-grip"
            aria-label={`${t.name}. Drag, or use the arrow keys to move it.`}
            style={{ left: `${(t.u + 1) * 50}%`, top: `${(t.v + 1) * 50}%`, width: `${Math.max(t.r * 100, 13)}%` }}
            onPointerDown={grab(t)}
            onPointerMove={pull}
            onPointerUp={drop}
            onPointerCancel={drop}
            onKeyDown={keys(t)}
          />
        ))}
      </div>
    </div>
  );
}
