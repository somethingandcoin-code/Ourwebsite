import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import Footer from "../components/Footer.jsx";
import Reveal from "../components/Reveal.jsx";
import { BASE, gridEdge, lineUp } from "../components/Stage.jsx";
import { plants } from "../data/products.js";

/** The story, told by a shelf that fills up as you scroll. */
const CHAPTERS = [
  { title: "It started with one.", body: "A single succulent on a windowsill. No business plan, just a feeling.", show: ["hercules-echeveria"], max: 25 },
  { title: "Then a few more.", body: "Then an obsession with finding the most beautiful, unusual and quietly joyful plants in Bengaluru.", show: ["hercules-echeveria", "california-sunset", "zebra-haworthia", "donkey-tail"], max: 18 },
  { title: "Then we gave them away.", body: "They're alive, they grow, they ask something of you. No other gift felt quite like it.", show: ["california-sunset", "white-fox-aloe"], max: 22 },
  { title: "Now it's a whole shelf.", body: "Every one chosen because it's genuinely beautiful, and potted to feel like it was meant for someone.", show: plants.filter((p) => p.inLineUp).map((p) => p.id), max: 14 },
];

const VALUES = [
  ["Thoughtful", "Every product is chosen, arranged and packed with intent. Nothing is here by accident."],
  ["Handmade", "Every plant is potted by hand, and our kits let you do it yourself. Making something feels different from buying something."],
  ["Joyful", "We take plants seriously. Everything else, a little less so. Life's too short for dull gifting."],
];

function Shelf() {
  const outer = useRef(null);
  const inner = useRef(null);
  const [box, setBox] = useState(null);
  const [at, setAt] = useState(0);

  useLayoutEffect(() => {
    const el = inner.current;
    const measure = () =>
      setBox({ w: el.clientWidth, h: el.clientHeight, gutter: gridEdge(el) });
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const r = outer.current.getBoundingClientRect();
      const p = -r.top / (r.height - window.innerHeight);
      setAt(Math.min(CHAPTERS.length - 1, Math.max(0, Math.floor(p * CHAPTERS.length))));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const chapter = CHAPTERS[at];
  const list = plants.filter((p) => chapter.show.includes(p.id));
  const pos = box ? lineUp(list, box, { max: chapter.max, topOffset: box.w >= 900 ? 60 : 40 }) : {};

  return (
    <section ref={outer} style={{ height: `${CHAPTERS.length * 90 + 20}svh` }} aria-label="Our story">
      <div ref={inner} className="sticky top-0 h-[100svh] min-h-[620px] overflow-hidden">
        <div className="wrap grid pt-28 lg:pt-32">
          {CHAPTERS.map((c, i) => (
            <div
              key={c.title}
              className="col-start-1 row-start-1 transition-[opacity,transform] duration-500 ease-out"
              style={{ opacity: i === at ? 1 : 0, transform: `translateY(${i === at ? 0 : i < at ? -14 : 14}px)` }}
            >
              {i === 0 ? <h1 className="title-xl max-w-[18ch]">{c.title}</h1> : <h2 className="title-xl max-w-[18ch]">{c.title}</h2>}
              <p className="lede mt-5 max-w-[40ch]">{c.body}</p>
            </div>
          ))}
        </div>
        {box &&
          plants.map((item) => {
            const p = pos[item.id] || { x: box.w / 2, y: box.h * 0.8, s: 0.12, o: 0 };
            const w = BASE * item.ratio;
            return (
              <div key={item.id} aria-hidden className="stage-item" style={{ width: w, height: BASE, transform: `translate3d(${p.x - w / 2}px, ${p.y - BASE}px, 0) scale(${p.s})`, opacity: p.o }}>
                <img src={item.cut} alt="" />
              </div>
            );
          })}
        <div className="absolute inset-x-0 bottom-0">
          <div className="wrap flex gap-1.5 pb-7" aria-hidden>
            {CHAPTERS.map((c, i) => (
              <span key={c.title} className={`h-0.5 flex-1 transition-colors duration-500 ${i <= at ? "bg-ink" : "bg-line"}`} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default function About() {
  return (
    <main>
      <Shelf />
      <section data-nav="dark" className="bg-forest text-white">
        <div className="wrap section grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-20">
          <Reveal>
            <h2 className="title-xl max-w-[11ch]">Gift-ready, not just <span className="whitespace-nowrap">gift-wrapped.</span></h2>
            <p className="lede mt-6 max-w-[40ch] !text-white/75">
              Something to nurture over time, and feel proud to give. That's still what we do.
            </p>
            <Link to="/shop" className="btn btn-light mt-8">See the succulents</Link>
          </Reveal>
          <img src="/images/photos/dsc07996.webp" alt="Two haworthias in white pots beside a brass plant mister" loading="lazy" className="aspect-[4/5] w-full rounded-media object-cover lg:max-h-[80svh]" />
        </div>
      </section>
      <section className="section">
        <div className="wrap grid gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal><h2 className="title-xl max-w-[9ch]">How we work</h2></Reveal>
          <dl>
            {VALUES.map(([t, d]) => (
              <div key={t} className="border-t border-line py-8 lg:py-10">
                <dt className="title-md">{t}</dt>
                <dd className="mt-2 max-w-[48ch] text-mute">{d}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <Footer />
    </main>
  );
}
