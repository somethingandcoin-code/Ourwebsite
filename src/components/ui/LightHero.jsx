import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";

/**
 * A hero with a lamp in it. The frame shows a bare, dry piece of wood; wherever
 * the light falls, the same wood is covered in succulents.
 *
 * Two photos of the same branch lie on top of each other, framed identically.
 * A radial mask on the upper one is the beam, and only the mask moves. Until
 * someone points at it, the beam wanders along the branch by itself.
 *
 * Adapted from "Spotlight Reveal Hero" by @systra-tools (21st.dev), without the
 * framer-motion dependency.
 */
const BARE = "/images/hero/branch-bare.webp";
const GROWN = "/images/hero/branch-grown.webp";
const ROSETTES = "/images/hero/rosettes.webp"; // 4 x 2 grid
const RATIO = 16 / 9;

/** Where the plants sit along the branch, 0 to 1 on both axes of the photo. */
const BRANCH = [
  [0.1, 0.65], [0.21, 0.55], [0.34, 0.45], [0.55, 0.39], [0.74, 0.22], [0.84, 0.13], [0.93, 0.1],
];
const REST = [0.56, 0.37]; // the largest echeveria

const LINES = [["Succulent", "gifts,"], ["potted", "by", "hand."]];

const branchY = (x) => {
  if (x <= BRANCH[0][0]) return BRANCH[0][1];
  for (let i = 1; i < BRANCH.length; i++) {
    const [x1, y1] = BRANCH[i];
    if (x > x1) continue;
    const [x0, y0] = BRANCH[i - 1];
    return y0 + ((x - x0) / (x1 - x0)) * (y1 - y0);
  }
  return BRANCH[BRANCH.length - 1][1];
};

/** Tall screens see a narrow slice of the photo, so slide it to the biggest plant. */
const focusFor = (w, h) => (w < h ? 0.58 : 0.5);

function useBeam(stage, grown, still) {
  useEffect(() => {
    const el = stage.current;
    const target = { x: REST[0], y: REST[1] };
    const now = { ...target };
    let w = 0, h = 0, frame = 0, visible = false, held = false, start = null;

    const toStage = (xi, yi) => {
      const shownW = Math.max(w, h * RATIO);
      const shownH = shownW / RATIO;
      return { x: ((w - shownW) * focusFor(w, h) + xi * shownW) / w, y: ((h - shownH) / 2 + yi * shownH) / h };
    };
    const paint = (r) => {
      el.style.setProperty("--x", `${(now.x * 100).toFixed(2)}%`);
      el.style.setProperty("--y", `${(now.y * 100).toFixed(2)}%`);
      el.style.setProperty("--r", `${r.toFixed(1)}px`);
    };
    const reach = () => Math.max(250, Math.min(430, w * 0.28));

    const tick = (t) => {
      frame = visible ? requestAnimationFrame(tick) : 0;
      if (!w || (start === null && !grown.current?.complete)) return;
      start ??= t;
      // The light comes on: it grows from nothing while travelling in from the left.
      const run = Math.max(0, Math.min(1, (t - start - 250) / 1600));
      const e = 1 - Math.pow(1 - run, 3);
      if (!held) {
        const shownW = Math.max(w, h * RATIO);
        const left = -((w - shownW) * focusFor(w, h)) / shownW;
        const right = left + w / shownW;
        const margin = (right - left) * (w < h ? 0.32 : 0.14);
        const from = Math.max(0.2, left + margin);
        const to = Math.min(0.84, right - margin);
        const xi = from + (to - from) * (0.5 + 0.5 * Math.sin((t - start) / 4200 + 0.4));
        const p = toStage(xi, branchY(xi) + Math.sin(t / 2300) * 0.04);
        target.x = -0.08 + (p.x + 0.08) * e;
        target.y = 0.6 + (p.y - 0.6) * e;
      }
      const k = run < 1 && !held ? 1 : 0.09; // inertia makes the light feel heavy
      now.x += (target.x - now.x) * k;
      now.y += (target.y - now.y) * k;
      paint(reach() * e);
    };

    const measure = () => {
      w = el.clientWidth;
      h = el.clientHeight;
      el.style.setProperty("--focus", `${focusFor(w, h) * 100}%`);
      if (still) {
        Object.assign(now, toStage(...REST));
        paint(reach() * 1.25);
      }
    };
    const follow = (e) => {
      if (still || e.target.closest(".stone")) return; // the button has rosettes of its own
      const box = el.getBoundingClientRect();
      held = true;
      target.x = (e.clientX - box.left) / box.width;
      target.y = (e.clientY - box.top) / box.height;
    };
    const touch = (e) => e.touches[0] && follow({ target: e.target, clientX: e.touches[0].clientX, clientY: e.touches[0].clientY });

    measure();
    const size = new ResizeObserver(measure);
    size.observe(el);
    const view = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && !still;
      if (visible && !frame) frame = requestAnimationFrame(tick);
    });
    view.observe(el);
    el.addEventListener("pointermove", follow);
    el.addEventListener("pointerdown", follow);
    el.addEventListener("touchmove", touch, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      size.disconnect();
      view.disconnect();
      el.removeEventListener("pointermove", follow);
      el.removeEventListener("pointerdown", follow);
      el.removeEventListener("touchmove", touch);
    };
  }, [stage, grown, still]);
}

/** Rosettes that drift out from under the button. Kept outside React: they change every frame. */
function useRosettes(layer, still) {
  const api = useRef({ start() {}, stop() {} });
  useEffect(() => {
    if (still) return;
    new Image().src = ROSETTES;
    let list = [], frame = 0, last = 0, timer = 0, previous = -1;

    const fly = (t) => {
      const dt = Math.min(0.05, (t - last) / 1000);
      last = t;
      list = list.filter((f) => {
        const age = (t - f.born) / 1000;
        if (age >= f.life) { f.el.remove(); return false; }
        if (age < 0) return true;
        f.vy = Math.min(54, (f.vy + 170 * dt) * (1 - 1.1 * dt));
        f.vx *= 1 - 1.3 * dt;
        f.x += f.vx * dt;
        f.y += f.vy * dt;
        f.rot += f.spin * dt;
        const k = age / f.life;
        const sway = Math.sin(age * 2.6 + f.phase) * 8 * Math.min(1, age);
        f.el.style.transform = `translate3d(${f.x + sway}px, ${f.y}px, 0) rotate(${f.rot}deg) scale(${0.5 + 0.5 * Math.min(1, age / 0.35)})`;
        f.el.style.opacity = Math.min(1, age / 0.14) * (k < 0.6 ? 1 : 1 - (k - 0.6) / 0.4);
        return true;
      });
      frame = list.length ? requestAnimationFrame(fly) : 0;
    };

    const release = (count) => {
      const box = layer.current;
      if (!box) return;
      const r = box.offsetWidth / 2;
      const t = performance.now();
      for (let i = 0; i < count && list.length < 12; i++) {
        let cell = Math.floor(Math.random() * 8);
        if (cell === previous) cell = (cell + 1) % 8;
        previous = cell;
        const depth = Math.random();
        const size = 30 + 34 * depth;
        const angle = -Math.PI * (0.2 + Math.random() * 0.5); // upwards, clear of the text
        const speed = (210 + Math.random() * 90) * (0.85 + 0.3 * depth);
        const el = document.createElement("span");
        el.className = "rosette";
        el.style.cssText = `width:${size}px;height:${size}px;margin:${-size / 2}px;opacity:0;z-index:${Math.round(depth * 9)};background-position:${((cell % 4) / 3) * 100}% ${Math.floor(cell / 4) * 100}%`;
        box.appendChild(el);
        list.push({
          el, x: r + Math.cos(angle) * r * 0.5, y: r + Math.sin(angle) * r * 0.5,
          vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed,
          rot: Math.random() * 360, spin: (Math.random() - 0.5) * 80,
          born: t + i * 55, life: 2.9 + Math.random() * 0.8, phase: Math.random() * 6,
        });
      }
      if (!frame && list.length) { last = t; frame = requestAnimationFrame(fly); }
    };

    api.current = {
      start() { release(6); clearInterval(timer); timer = setInterval(() => release(1), 700); },
      stop() { clearInterval(timer); },
    };
    return () => {
      clearInterval(timer);
      cancelAnimationFrame(frame);
      list.forEach((f) => f.el.remove());
      api.current = { start() {}, stop() {} };
    };
  }, [layer, still]);
  return api;
}

export default function LightHero() {
  const stage = useRef(null);
  const grown = useRef(null);
  const layer = useRef(null);
  const still = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  useBeam(stage, grown, still);
  const rosettes = useRosettes(layer, still);

  return (
    <section ref={stage} data-nav="dark" className="light-hero relative h-[100svh] min-h-[640px] touch-pan-y select-none overflow-hidden bg-[#060807] text-white">
      <img src={BARE} alt="" draggable={false} fetchPriority="high" className="light-photo" />
      <img ref={grown} src={GROWN} alt="A weathered branch covered in living succulents" draggable={false} fetchPriority="high" className="light-photo light-beam" />
      <div aria-hidden className="light-glow pointer-events-none absolute inset-0" />
      <div aria-hidden className="light-ground pointer-events-none absolute inset-0" />

      <div className="wrap pointer-events-none relative flex h-full flex-col justify-between pb-8 pt-28 lg:pb-12 lg:pt-36">
        <h1 className="title-xl" aria-label="Succulent gifts, potted by hand.">
          {LINES.map((line, l) => (
            <span key={l} aria-hidden className="block">
              {line.map((word, i) => (
                <span key={word + i} className="-mb-[0.14em] mr-[0.24em] inline-block overflow-hidden pb-[0.14em]">
                  <span className="light-word inline-block" style={{ animationDelay: `${220 + (l * LINES[0].length + i) * 70}ms` }}>{word}</span>
                </span>
              ))}
            </span>
          ))}
        </h1>

        <div className="flex flex-col items-start gap-7 lg:flex-row lg:items-end lg:gap-10">
          <span className="pointer-events-auto relative inline-flex animate-rise" style={{ animationDelay: "700ms" }}>
            <span ref={layer} aria-hidden className="pointer-events-none absolute inset-0" />
            <Link
              to="/shop"
              className="stone relative z-10 grid h-[136px] w-[136px] place-items-center text-center text-[17px] font-medium leading-tight text-ink lg:h-[160px] lg:w-[160px] lg:text-[18px]"
              onPointerEnter={(e) => e.pointerType === "mouse" && rosettes.current.start()}
              onPointerLeave={() => rosettes.current.stop()}
              onFocus={(e) => e.currentTarget.matches(":focus-visible") && rosettes.current.start()}
              onBlur={() => rosettes.current.stop()}
            >
              <span aria-hidden className="stone-face" />
              <span className="relative">Shop<br />succulents</span>
            </Link>
          </span>
          <p className="lede relative z-20 order-first pointer-events-auto max-w-[40ch] animate-rise !text-white/80 lg:order-none lg:pb-3" style={{ animationDelay: "560ms" }}>
            Something &amp; Co is a plant shop in Bengaluru. Choose a succulent that's ready to give, or{" "}
            <Link to="/make" className="link text-white">make your own</Link> with a pot and a miniature.
          </p>
        </div>
      </div>
    </section>
  );
}
