import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { formatINR } from "../../context/CartContext.jsx";
import { chosen, miniSpot, parts, room, spread, tooBig, write } from "../../lib/make.js";
import { slugOf } from "../../lib/size.js";
import { H, W, draw } from "../make/draw.js";
import Reveal from "../Reveal.jsx";

// First choices, by picture. If one sells out, the next thing that fits takes its place.
const POT = "caramel-glaze-basin-medium";
const PLANTS = ["echeveria", "zebra", "blush"];
const MINI = "bridge-white";
const PACE = 1150; // ms between one piece and the next

const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/** A pot for three out of what is in stock today, or null while there is nothing to plant. */
function pick(catalogue) {
  const stock = parts(catalogue);
  const sold = (p) => p.price != null;
  const pots = stock.pots.filter((p) => sold(p) && room(p) >= 3);
  const pot = pots.find((p) => slugOf(p) === POT) || pots[0];
  const green = stock.plants.filter(sold);
  const first = PLANTS.map((slug) => green.find((p) => slugOf(p) === slug)).filter(Boolean);
  const plants = [...first, ...green.filter((p) => !first.includes(p))].slice(0, 3);
  const minis = pot ? stock.minis.filter((m) => sold(m) && !tooBig(pot, m)) : [];
  const mini = minis.find((p) => slugOf(p) === MINI) || minis[0];
  if (!pot || plants.length < 3 || !mini) return null;
  return { pot, plants: spread(plants), mini: { product: mini, ...miniSpot }, sand: null };
}

/** Plants one real pot in front of you: the pot, then the plants, then the miniature, with today's prices. */
export default function PlantOne({ catalogue }) {
  const layout = useMemo(() => pick(catalogue), [catalogue]);
  const box = useRef(null);
  const sheets = useRef([]);
  const [near, setNear] = useState(false); // close enough to start fetching pictures
  const [seen, setSeen] = useState(false);
  const [drawn, setDrawn] = useState(false);
  const [step, setStep] = useState(0);

  useEffect(() => {
    const soon = new IntersectionObserver(([e]) => e.isIntersecting && setNear(true), { rootMargin: "600px" });
    const now = new IntersectionObserver(([e]) => e.isIntersecting && setSeen(true), { threshold: 0.45 });
    soon.observe(box.current);
    now.observe(box.current);
    return () => { soon.disconnect(); now.disconnect(); };
  }, []);

  useEffect(() => {
    if (!near || !layout) return;
    let live = true;
    const stages = [() => false, (t) => t.plant, () => true];
    Promise.all(stages.map((shown, i) => draw(sheets.current[i], layout, () => live, shown)))
      .then((done) => live && done.every(Boolean) && setDrawn(true), () => {});
    return () => { live = false; };
  }, [near, layout]);

  useEffect(() => {
    if (!seen || !drawn || step >= 3) return;
    const t = setTimeout(() => setStep(calm() ? 3 : step + 1), step ? PACE : 250);
    return () => clearTimeout(t);
  }, [seen, drawn, step]);

  const rows = layout && [
    ["Pot", layout.pot.name, layout.pot.price],
    ["Plants", layout.plants.map((p) => p.product.name).join(", "), layout.plants.reduce((sum, p) => sum + p.product.price, 0)],
    ["Miniature", layout.mini.product.name, layout.mini.product.price],
  ];
  const total = layout && chosen(layout).reduce((sum, p) => sum + p.price, 0);

  return (
    <section className="section bg-white">
      <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center lg:gap-20">
        <Reveal>
          <h2 className="title-xl">You choose the pieces. We plant it.</h2>
          <p className="lede mt-6 max-w-[40ch]">Pick a pot, up to three plants and a miniature. You see it planted before you order, and the price as you go.</p>
          <Link to={layout ? `/make?${write(layout)}` : "/make"} className="btn btn-primary mt-8">Make your own</Link>
        </Reveal>
        <div ref={box}>
          <div className="relative overflow-hidden rounded-media" style={{ aspectRatio: W / H }} role="img"
            aria-label={layout ? `${layout.pot.name} planted with ${rows[1][1]} and a ${layout.mini.product.name}` : "A glazed bowl planted with three succulents"}>
            {/* A phone stands a little closer */}
            <div className="absolute inset-0 max-md:origin-[50%_72%] max-md:scale-[1.32]">
              {/* An empty table until the real one is drawn, or a picture of one if billing can't be reached */}
              <img src={layout || catalogue.loading ? "/images/room/table.webp" : "/images/home/planted.webp"} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
              {[0, 1, 2].map((i) => (
                <canvas key={i} ref={(el) => { sheets.current[i] = el; }} width={W} height={H} className="absolute inset-0 h-full w-full transition-opacity duration-700 ease-out"
                  style={{ opacity: drawn && step >= i ? 1 : 0, transitionDuration: i ? undefined : "0ms" }} />
              ))}
            </div>
          </div>
          {rows && (
            <dl className="mt-3">
              {rows.map(([what, name, price], i) => (
                <div key={what} className="flex items-baseline gap-4 border-b border-line py-3.5 transition-opacity duration-500 ease-out" style={{ opacity: step > i ? 1 : 0.28 }}>
                  <dt className="w-[5.5rem] shrink-0 text-mute">{what}</dt>
                  <dd className="min-w-0 flex-1">{name}</dd>
                  <dd className="shrink-0 tnum">{formatINR(price)}</dd>
                </div>
              ))}
              <div className="title-md flex justify-between pt-4 transition-opacity duration-500 ease-out" style={{ opacity: step > 2 ? 1 : 0.28 }}>
                <dt>Total</dt>
                <dd className="tnum">{formatINR(total)}</dd>
              </div>
            </dl>
          )}
        </div>
      </div>
    </section>
  );
}
