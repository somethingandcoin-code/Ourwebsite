import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Close, Left, Pause, Play, Right } from "../Icons.jsx";
import Reveal from "../Reveal.jsx";

/** Our own photos: file, width / height (the strip crops them all to one size, the closer look shows them whole), and what it shows. */
const PHOTOS = [
  ["teal-garden", 0.75, "A garden path in a glazed bowl"],
  ["lake-bowl", 0.75, "A lake with a lily pad"],
  ["cup-couple", 0.75, "Two in a coffee cup"],
  ["tray", 1.767, "A fresh tray of cacti and rosettes"],
  ["river-bridge", 0.75, "A bridge over a sand river"],
  ["lamp-boat", 0.75, "A boat-shaped pot with a working lamp"],
  ["kit-tray", 0.75, "Everything in a DIY kit"],
  ["hut-bowl", 0.75, "A hut among haworthias"],
  ["own-pot", 0.673, "An echeveria in our own pot"],
  ["swans", 0.75, "Swans, a boat and a picket fence"],
  ["christmas", 0.75, "A Christmas tray"],
  ["box-of-nine", 0.639, "A box of nine succulents"],
  ["houseboat", 0.75, "A houseboat on the backwaters"],
  ["llama", 0.75, "A llama planter at sunset"],
  ["rosettes", 0.75, "Young succulents, still in their tray"],
  ["birthday-box", 0.75, "A kit packed as a birthday gift"],
];
const src = (file) => `/images/gallery/${file}.webp`;
const SPEED = 24; // px per second
const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/** With a mouse the strip drifts round without end, and can be dragged. A finger just swipes it. */
function useStrip(strip, { on, resting }) {
  const rest = useRef(resting);
  rest.current = resting;
  const dragged = useRef(false);
  useEffect(() => {
    const el = strip.current;
    if (!on || !el) return;
    let frame = 0, last = 0, x = el.scrollLeft, seen = false, drag = null;
    const round = () => el.querySelector("[data-again]").offsetLeft - el.firstElementChild.offsetLeft; // one full set
    const put = (to) => {
      const length = round();
      x = ((to % length) + length) % length;
      el.scrollLeft = x;
    };
    const tick = (t) => {
      const dt = Math.min(0.05, (t - last) / 1000);
      last = t;
      if (Math.abs(el.scrollLeft - x) > 2) x = el.scrollLeft; // moved by a trackpad or the keyboard
      if (!rest.current && !drag && !el.matches(":hover") && !el.querySelector(":focus-visible")) put(x + SPEED * dt);
      frame = seen ? requestAnimationFrame(tick) : 0;
    };
    const down = (e) => {
      if (e.pointerType !== "mouse" || e.button) return;
      drag = { from: e.clientX, x: el.scrollLeft };
      dragged.current = false;
    };
    const move = (e) => {
      if (!drag) return;
      const dx = e.clientX - drag.from;
      if (Math.abs(dx) > 6) dragged.current = true;
      if (dragged.current) put(drag.x - dx);
    };
    const up = () => { drag = null; };
    const view = new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      if (seen && !frame) { last = performance.now(); frame = requestAnimationFrame(tick); }
    });
    view.observe(el);
    el.addEventListener("pointerdown", down);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    return () => {
      cancelAnimationFrame(frame);
      view.disconnect();
      el.removeEventListener("pointerdown", down);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
    };
  }, [strip, on]);
  return dragged;
}

export default function Gallery() {
  const strip = useRef(null);
  const [mouse] = useState(() => matchMedia("(hover: hover) and (pointer: fine)").matches);
  const [stopped, setStopped] = useState(calm);
  const [open, setOpen] = useState(null);
  const dragged = useStrip(strip, { on: mouse, resting: stopped || open !== null });
  const close = useCallback(() => setOpen(null), []);

  return (
    <section className="section overflow-hidden bg-white" aria-label="Gallery">
      <div className="wrap">
        <Reveal className="grid gap-5 lg:grid-cols-2 lg:items-end">
          <h2 className="title-xl max-w-[12ch]">Little gardens we've made.</h2>
          <div className="lg:justify-self-end">
            <p className="lede max-w-[42ch]">We've planted a lake with a lily pad, a houseboat on the backwaters and a pot with a working lamp. Choose a photo for a closer look.</p>
            <div className="mt-6 flex items-center gap-2">
              <Link to="/make" className="btn btn-primary">Make one of your own</Link>
              {mouse && (
                <button type="button" onClick={() => setStopped((v) => !v)} aria-label={stopped ? "Let the photos move" : "Pause the moving photos"}
                  className="grid h-14 w-14 place-items-center rounded-[14px] bg-stage text-mute transition-colors hover:text-ink">
                  {stopped ? <Play /> : <Pause />}
                </button>
              )}
            </div>
          </div>
        </Reveal>
      </div>
      <ul ref={strip} className={`strip mt-12 scrollbar-hide lg:mt-16 ${mouse ? "cursor-grab active:cursor-grabbing" : ""}`}>
        {(mouse ? [0, 1] : [0]).map((set) => PHOTOS.map(([file, , text], i) => (
          <li key={file + set} data-again={set && !i ? "" : undefined} aria-hidden={set ? true : undefined}>
            <button type="button" tabIndex={set ? -1 : undefined} className="strip-photo group" onClick={(e) => (!e.detail || !dragged.current) && setOpen(i)} aria-label={`${text}. Look closer`}>
              <span className="strip-frame">
                <img src={src(file)} alt="" loading="lazy" draggable={false} />
              </span>
              <span className="mt-3 block text-[15px] text-mute transition-colors group-hover:text-ink">{text}</span>
            </button>
          </li>
        )))}
      </ul>
      {open !== null && <Closer at={open} go={setOpen} onClose={close} />}
    </section>
  );
}

/** One photo at a time, over the page. */
function Closer({ at, go, onClose }) {
  const box = useRef(null);
  const finger = useRef(null);
  const [file, ratio, text] = PHOTOS[at];
  const step = (d) => go((at + d + PHOTOS.length) % PHOTOS.length);

  useEffect(() => {
    const el = box.current;
    if (!el.open) el.showModal();
    document.documentElement.style.overflow = "hidden";
    return () => { document.documentElement.style.overflow = ""; };
  }, []);

  const b = "grid h-12 w-12 place-items-center rounded-panel bg-white/10 text-white transition-colors hover:bg-white/20";
  return (
    <dialog ref={box} className="closer" aria-label={text} onClose={onClose}
      onClick={(e) => !e.target.closest("button, img") && onClose()}
      onKeyDown={(e) => { if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); }}
      onTouchStart={(e) => { finger.current = e.touches.length === 1 ? e.touches[0].clientX : null; }}
      onTouchEnd={(e) => {
        const dx = finger.current === null ? 0 : e.changedTouches[0].clientX - finger.current;
        finger.current = null;
        if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
      }}>
      <img key={file} src={src(file)} alt={text} className="closer-photo" style={{ aspectRatio: ratio, "--ratio": ratio }} />
      <div className="wrap absolute inset-x-0 bottom-0 flex items-center justify-between gap-4 pb-5 lg:pb-7">
        <p className="min-w-0" aria-live="polite">{text} <span className="tnum whitespace-nowrap text-white/60">{at + 1} of {PHOTOS.length}</span></p>
        <div className="flex shrink-0 gap-2">
          <button type="button" onClick={() => step(-1)} className={b} aria-label="Previous photo"><Left /></button>
          <button type="button" onClick={() => step(1)} className={b} aria-label="Next photo"><Right /></button>
        </div>
      </div>
      <div className="wrap absolute inset-x-0 top-0 flex justify-end pt-5 lg:pt-7">
        <button type="button" onClick={onClose} className={b} aria-label="Close"><Close /></button>
      </div>
    </dialog>
  );
}
