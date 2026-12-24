import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Footer from "../components/Footer.jsx";
import Reveal from "../components/Reveal.jsx";
import { formatINR } from "../context/CartContext.jsx";

const SHAPES = [
  { id: "ribbed", name: "Ribbed", desc: "Fine vertical lines" },
  { id: "faceted", name: "Faceted", desc: "Geometric planes" },
  { id: "wavy", name: "Wavy", desc: "Soft organic curves" },
  { id: "sculpted", name: "Sculpted", desc: "Flowing parametric swirl" },
];

const COLORS = [
  { name: "Terracotta", hex: "#C47A4A" },
  { name: "Forest", hex: "#0E3B32" },
  { name: "Sand", hex: "#D8C9B0" },
  { name: "Sage", hex: "#8FA68A" },
  { name: "Charcoal", hex: "#3A3A3A" },
  { name: "Cream", hex: "#EFE9DC" },
];

const SIZES = [
  { id: "s", name: "Small", note: "succulents · ⌀8 cm", price: 699 },
  { id: "m", name: "Medium", note: "herbs & leafy · ⌀12 cm", price: 999 },
  { id: "l", name: "Large", note: "statement · ⌀18 cm", price: 1399 },
];

const STEPS = [
  { n: "01", title: "Design it", body: "Pick a shape, colour, and size — or send us a sketch, a photo, or even dimensions to fit an exact nook." },
  { n: "02", title: "We model it", body: "We turn it into a parametric 3D model and share a quick render for your approval before anything prints." },
  { n: "03", title: "We print it", body: "Printed to order in a durable, plant-safe matte material. Drainage and a tray, built in." },
  { n: "04", title: "It arrives", body: "Gift-ready packing, a care card, and same-week delivery across Bengaluru." },
];

export default function CustomPots() {
  const [shape, setShape] = useState("ribbed");
  const [color, setColor] = useState("Terracotta");
  const [size, setSize] = useState("m");

  const activeSize = SIZES.find((s) => s.id === size);
  const activeShape = SHAPES.find((s) => s.id === shape);

  const waLink = useMemo(() => {
    const msg =
      `Hi Something & Co! I'd like a custom 3D-printed pot:\n` +
      `• Shape: ${activeShape?.name}\n• Colour: ${color}\n• Size: ${activeSize?.name} (${activeSize?.note})\n\n` +
      `Estimated from ${formatINR(activeSize?.price || 699)}. Can we start the design?`;
    return `https://wa.me/916360212713?text=${encodeURIComponent(msg)}`;
  }, [activeShape, color, activeSize]);

  return (
    <div className="min-h-screen bg-cream">
      {/* ── Hero ── */}
      <section className="relative overflow-hidden mesh-cream -mt-[68px]">
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <div className="absolute -top-16 -left-20 h-96 w-96 rounded-full bg-clay-200/40 blur-[100px] animate-float" />
          <div className="absolute top-32 right-0 h-80 w-80 rounded-full bg-forest-300/25 blur-[100px] animate-float" style={{ animationDelay: "-3s" }} />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10 pt-28 md:pt-32 pb-16 md:pb-20 grid lg:grid-cols-[1.05fr_0.95fr] gap-12 lg:gap-16 items-center min-h-[86vh]">
          {/* Copy */}
          <div className="text-center lg:text-left">
            <p className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-forest/15 bg-white/50 px-4 py-1.5 text-xs uppercase tracking-[0.2em] text-forest/70 backdrop-blur-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-clay animate-pulse" />
              New · Made to order
            </p>
            <h1 className="mt-6 text-balance font-semibold tracking-tight leading-[0.95] text-ink text-5xl md:text-7xl lg:text-[5rem] animate-fade-up" style={{ animationDelay: "90ms" }}>
              Custom pots,{" "}
              <span className="font-display italic font-normal text-forest">3D-printed</span>{" "}
              to your plant.
            </h1>
            <p className="mx-auto lg:mx-0 mt-6 max-w-[44ch] text-base md:text-lg text-black/55 leading-relaxed animate-fade-up" style={{ animationDelay: "170ms" }}>
              Choose a shape, a colour, a size — or hand us an idea. We model it,
              print it to order, and plant it. A pot that exists because you
              imagined it.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-center lg:items-start justify-center lg:justify-start gap-3 animate-fade-up" style={{ animationDelay: "250ms" }}>
              <a href="#design" className="group inline-flex items-center gap-2 rounded-full bg-forest px-8 py-4 text-sm font-medium text-white press hover:bg-forest-600 hover:shadow-glow">
                Design yours
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="transition-transform group-hover:translate-y-0.5"><path d="M8 3v9m0 0L4 8m4 4l4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </a>
              <span className="text-sm text-black/45">from <span className="font-semibold text-ink tnum">{formatINR(699)}</span></span>
            </div>
          </div>
          {/* Visual */}
          <div className="relative animate-fade-up mx-auto w-full max-w-md lg:max-w-none" style={{ animationDelay: "200ms" }}>
            <div className="group relative overflow-hidden rounded-6xl shadow-float-lg ring-1 ring-black/5 aspect-[4/5]">
              <img src="/images/pots/pot-hero.jpg" alt="A custom 3D-printed planter pot" className="h-full w-full object-cover transition-transform duration-[1200ms] ease-smooth group-hover:scale-[1.04]" />
              <div className="absolute top-4 left-4 flex items-center gap-1.5 rounded-full bg-white/85 backdrop-blur-md px-3 py-1.5 text-xs font-medium text-forest shadow-soft">
                <span className="h-1.5 w-1.5 rounded-full bg-clay" /> 3D printed
              </div>
            </div>
            <div className="hidden lg:block absolute -bottom-6 -left-6 rounded-4xl bg-white/90 backdrop-blur-md shadow-float px-5 py-3 ring-1 ring-black/5">
              <p className="text-[11px] uppercase tracking-widest text-black/40">Made to order</p>
              <p className="text-sm font-semibold text-ink">Yours in ~1 week</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Concept band ── */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 py-16 md:py-24">
        <Reveal className="relative overflow-hidden rounded-7xl bg-forest text-white shadow-float-lg grid md:grid-cols-2 items-center">
          <div className="relative p-9 md:p-14">
            <p className="text-xs uppercase tracking-[0.25em] text-forest-300 mb-5">From screen to shelf</p>
            <h2 className="text-3xl md:text-5xl font-semibold tracking-tight leading-tight text-balance">
              A 3D model becomes a real thing.
            </h2>
            <p className="mt-5 max-w-md text-white/65 leading-relaxed">
              Every custom pot starts as a parametric model we can tweak to the
              millimetre — ridges, proportions, drainage. You approve the render;
              we print the object. No moulds, no minimums, no two the same.
            </p>
          </div>
          <div className="relative min-h-[18rem] md:h-full border-t-2 md:border-t-0 md:border-l border-white/10">
            <img src="/images/pots/pot-concept.jpg" alt="A 3D wireframe model transforming into a printed pot" className="absolute inset-0 h-full w-full object-cover" />
          </div>
        </Reveal>
      </section>

      {/* ── Configurator ── */}
      <section id="design" className="max-w-7xl mx-auto px-6 md:px-10 pb-16 md:pb-24 scroll-mt-28">
        <Reveal className="mb-10">
          <p className="text-xs uppercase tracking-[0.25em] text-black/40 mb-3">Design studio</p>
          <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-ink">Make it yours.</h2>
        </Reveal>

        <div className="grid lg:grid-cols-2 gap-6 lg:gap-10 items-start">
          {/* Preview */}
          <Reveal className="lg:sticky lg:top-28">
            <div className="overflow-hidden rounded-6xl shadow-float ring-1 ring-black/5 bg-cream-50">
              <img src="/images/pots/pot-trio.jpg" alt="Custom pot shapes and finishes" className="w-full aspect-[3/2] object-cover" />
              <div className="p-6 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-ink">{activeShape?.name} · {color}</p>
                  <p className="text-xs text-black/45">{activeSize?.name} — {activeSize?.note}</p>
                </div>
                <p className="text-lg font-semibold text-ink tnum">from {formatINR(activeSize?.price || 699)}</p>
              </div>
            </div>
          </Reveal>

          {/* Controls */}
          <Reveal delay={80} className="flex flex-col gap-7">
            {/* Shape */}
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-black/45 mb-3">Shape</p>
              <div className="grid grid-cols-2 gap-2.5">
                {SHAPES.map((s) => (
                  <button key={s.id} type="button" onClick={() => setShape(s.id)}
                    className={`press text-left rounded-3xl border px-4 py-3.5 ${shape === s.id ? "border-forest bg-forest/[0.05]" : "border-black/10 bg-white hover:border-black/25"}`}>
                    <span className="block text-sm font-medium text-ink">{s.name}</span>
                    <span className="block text-xs text-black/45">{s.desc}</span>
                  </button>
                ))}
              </div>
            </div>
            {/* Colour */}
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-black/45 mb-3">Finish — {color}</p>
              <div className="flex flex-wrap gap-2.5">
                {COLORS.map((c) => (
                  <button key={c.name} type="button" onClick={() => setColor(c.name)} aria-label={c.name}
                    className={`press h-11 w-11 rounded-full ring-2 ring-offset-2 ring-offset-cream transition ${color === c.name ? "ring-forest" : "ring-transparent hover:ring-black/15"}`}
                    style={{ backgroundColor: c.hex }} title={c.name} />
                ))}
              </div>
            </div>
            {/* Size */}
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-black/45 mb-3">Size</p>
              <div className="grid sm:grid-cols-3 gap-2.5">
                {SIZES.map((s) => (
                  <button key={s.id} type="button" onClick={() => setSize(s.id)}
                    className={`press text-left rounded-3xl border px-4 py-3.5 ${size === s.id ? "border-forest bg-forest/[0.05]" : "border-black/10 bg-white hover:border-black/25"}`}>
                    <span className="block text-sm font-medium text-ink">{s.name}</span>
                    <span className="block text-xs text-black/45">{s.note}</span>
                    <span className="block mt-1 text-xs font-semibold text-forest tnum">{formatINR(s.price)}</span>
                  </button>
                ))}
              </div>
            </div>

            <a href={waLink} target="_blank" rel="noopener noreferrer"
              className="mt-1 inline-flex items-center justify-center gap-2 rounded-full bg-forest px-8 py-4 text-sm font-medium text-white press hover:bg-forest-600 hover:shadow-glow">
              <svg viewBox="0 0 24 24" className="w-4 h-4 fill-white"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51l-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487 2.981 1.287 2.981.858 3.518.806.537-.052 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" /></svg>
              Start my pot on WhatsApp
            </a>
            <p className="text-xs text-black/40 text-center">We'll confirm the design with a render before anything prints.</p>
          </Reveal>
        </div>
      </section>

      {/* ── How it works ── */}
      <section className="bg-cream-50 border-y border-black/[0.06]">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-16 md:py-24">
          <Reveal className="mb-10 md:mb-12">
            <p className="text-xs uppercase tracking-[0.25em] text-black/40 mb-3">How it works</p>
            <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-ink">Four steps to something one-of-one.</h2>
          </Reveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
            {STEPS.map((s, i) => (
              <Reveal key={s.n} delay={i * 80}>
                <div className="lift h-full rounded-5xl bg-white/80 ring-1 ring-black/[0.04] shadow-soft hover:shadow-lift p-7">
                  <span className="text-sm font-semibold text-forest tnum">{s.n}</span>
                  <h3 className="mt-4 text-lg font-semibold text-ink">{s.title}</h3>
                  <p className="mt-2 text-sm text-black/50 leading-relaxed">{s.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Detail / material ── */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 py-16 md:py-24 grid md:grid-cols-2 gap-10 lg:gap-16 items-center">
        <Reveal>
          <div className="overflow-hidden rounded-6xl shadow-float ring-1 ring-black/5">
            <img src="/images/pots/pot-texture.jpg" alt="Close-up of the printed pot texture" className="w-full aspect-[4/3] object-cover" />
          </div>
        </Reveal>
        <Reveal delay={100}>
          <p className="text-xs uppercase tracking-[0.25em] text-forest/60 mb-4">The finish</p>
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-ink leading-tight text-balance">
            Matte, tactile, and quietly made.
          </h2>
          <ul className="mt-6 space-y-3">
            {["Durable, plant-safe matte material", "Built-in drainage and a matching tray", "Fine printed layer lines you can feel", "Made to order — nothing sits in a warehouse"].map((t) => (
              <li key={t} className="flex gap-3 text-sm md:text-base text-black/55 leading-relaxed">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-forest shrink-0" />{t}
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      {/* ── CTA ── */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 pb-20 md:pb-28">
        <Reveal className="relative overflow-hidden rounded-7xl bg-forest text-white shadow-float-lg px-8 md:px-16 py-16 md:py-20 text-center">
          <div aria-hidden className="pointer-events-none absolute inset-0 opacity-80" style={{ background: "radial-gradient(50% 70% at 80% 10%, rgba(168,213,192,0.2) 0%, transparent 60%), radial-gradient(40% 60% at 15% 100%, rgba(196,122,74,0.2) 0%, transparent 55%)" }} />
          <div className="relative">
            <h2 className="text-3xl md:text-5xl font-semibold tracking-tight leading-tight max-w-2xl mx-auto text-balance">
              Have something in mind? Let's make it.
            </h2>
            <p className="mt-4 text-white/65 max-w-md mx-auto">Send us a shape, a colour, or a dimension. We'll take it from there.</p>
            <a href="#design" className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-sm font-medium text-forest press hover:bg-white/90">
              Start designing →
            </a>
          </div>
        </Reveal>
      </section>

      <Footer />
    </div>
  );
}
