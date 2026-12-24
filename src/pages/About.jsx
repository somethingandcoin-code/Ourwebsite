import { Link } from "react-router-dom";
import Footer from "../components/Footer.jsx";
import Reveal from "../components/Reveal.jsx";

const journey = [
  { year: "2021", title: "A single succulent", body: "It began with one plant on a windowsill — then a few more, then an obsession with finding the most beautiful, unusual, and quietly joyful plants in Bengaluru.", img: "/images/DSC07948.jpg" },
  { year: "The spark", title: "Plants make the best gifts", body: "They're alive. They grow. They ask something of you. That felt far more meaningful than anything gift-wrapped and forgotten.", img: "/images/DSC08043.jpg" },
  { year: "The kits", title: "Something you build yourself", body: "So we started building kits that turn gifting into an experience — pot, soil, plant, crystals. Something you make, nurture over time, and feel proud to give.", img: "/images/DSC08049.jpg" },
  { year: "Today", title: "Gift-ready, not just gift-wrapped", body: "Succulents, cactus, indoor plants. DIY kits. Handcrafted clay miniatures. And now, custom 3D-printed pots — every product designed to feel like it was made for someone.", img: "/images/DSC08077.jpg" },
];

const values = [
  { n: "01", title: "Thoughtful", body: "Every product is chosen, arranged, and packaged with intent. Nothing is here by accident." },
  { n: "02", title: "Handmade", body: "Our kits, miniatures, and pots are built with care. Making something feels different from buying something." },
  { n: "03", title: "Joyful", body: "We take plants seriously. Everything else, a little less so. Life's too short for dull gifting." },
];

const grid = ["/images/DSC07932.jpg", "/images/DSC07941.jpg", "/images/DSC08033.jpg", "/images/DSC08062.jpg"];

export default function About() {
  return (
    <div className="min-h-screen bg-cream">
      {/* ── Hero ── */}
      <section className="relative overflow-hidden mesh-cream -mt-[68px]">
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <div className="absolute -top-20 right-0 h-96 w-96 rounded-full bg-clay-200/40 blur-[110px] animate-float" />
          <div className="absolute top-40 -left-16 h-72 w-72 rounded-full bg-forest-300/25 blur-[90px] animate-float" style={{ animationDelay: "-3s" }} />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10 pt-36 md:pt-44 pb-20 md:pb-28">
          <p className="text-xs uppercase tracking-[0.25em] text-forest/60 mb-6 animate-fade-up">Our story</p>
          <h1 className="text-balance text-5xl md:text-7xl lg:text-[5rem] font-semibold tracking-tight text-ink leading-[0.98] max-w-3xl animate-fade-up" style={{ animationDelay: "90ms" }}>
            Something started with a{" "}
            <span className="font-display italic font-normal text-forest">small plant.</span>
          </h1>
          <p className="mt-7 max-w-[46ch] text-lg md:text-2xl text-black/60 leading-relaxed font-medium animate-fade-up text-balance" style={{ animationDelay: "170ms" }}>
            Something &amp; Co began the way most good things do — not with a
            business plan, but with a feeling.
          </p>
        </div>
      </section>

      {/* ── Journey timeline ── */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 py-20 md:py-28">
        <Reveal className="mb-14 md:mb-20 flex items-end justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-black/40 mb-3">How we got here</p>
            <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-ink">The journey.</h2>
          </div>
          <span className="hidden sm:block font-display italic text-2xl text-forest/40">est. Bengaluru</span>
        </Reveal>

        <div className="relative flex flex-col gap-16 md:gap-28">
          {/* center connective line */}
          <div aria-hidden className="hidden md:block absolute left-1/2 top-4 bottom-4 w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-forest/20 to-transparent" />
          {journey.map((m, i) => (
            <Reveal key={m.title}>
              <div className={`relative grid md:grid-cols-2 gap-8 lg:gap-16 items-center ${i % 2 ? "md:[&>*:first-child]:order-2" : ""}`}>
                <div className="relative overflow-hidden rounded-6xl shadow-float ring-1 ring-black/5 group">
                  <img src={m.img} alt={m.title} className="w-full aspect-[5/4] object-cover transition-transform duration-[1200ms] ease-smooth group-hover:scale-[1.04]" />
                </div>
                <div className={i % 2 ? "md:pr-6 lg:pr-12" : "md:pl-6 lg:pl-12"}>
                  <span className="inline-flex items-center rounded-full bg-forest/[0.07] px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-forest">{m.year}</span>
                  <h3 className="mt-5 text-2xl md:text-3xl font-semibold tracking-tight text-ink leading-tight text-balance">{m.title}</h3>
                  <p className="mt-4 text-base md:text-lg text-black/55 leading-relaxed max-w-md">{m.body}</p>
                </div>
                {/* node dot */}
                <div aria-hidden className="hidden md:block absolute left-1/2 top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cream ring-4 ring-forest/15">
                  <div className="absolute inset-[3px] rounded-full bg-forest" />
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── Philosophy band ── */}
      <section className="px-6 md:px-10 pb-20 md:pb-28">
        <Reveal className="relative overflow-hidden rounded-7xl bg-forest text-white max-w-7xl mx-auto shadow-float-lg">
          <div aria-hidden className="pointer-events-none absolute inset-0 opacity-80" style={{ background: "radial-gradient(50% 70% at 85% 10%, rgba(168,213,192,0.22) 0%, transparent 60%), radial-gradient(45% 60% at 10% 100%, rgba(196,122,74,0.2) 0%, transparent 55%)" }} />
          <div className="relative px-8 md:px-16 py-20 md:py-28 text-center">
            <p className="text-xs uppercase tracking-[0.25em] text-forest-300 mb-6">What we believe</p>
            <p className="font-display italic text-3xl md:text-5xl lg:text-6xl leading-[1.05] max-w-3xl mx-auto text-balance">
              Every gift should become something memorable.
            </p>
          </div>
        </Reveal>
      </section>

      {/* ── Values ── */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 pb-20 md:pb-28">
        <Reveal className="mb-10 md:mb-12">
          <p className="text-xs uppercase tracking-[0.25em] text-black/40 mb-3">How we work</p>
          <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-ink">Three things we never skip.</h2>
        </Reveal>
        <div className="grid sm:grid-cols-3 gap-5 md:gap-6">
          {values.map((v, i) => (
            <Reveal key={v.title} delay={i * 90}>
              <div className="lift h-full rounded-5xl bg-white/80 ring-1 ring-black/[0.04] shadow-soft hover:shadow-lift p-7 md:p-8">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-forest/[0.07] text-sm font-semibold text-forest tnum">{v.n}</span>
                <h3 className="mt-5 text-lg font-semibold text-ink">{v.title}</h3>
                <p className="mt-2 text-sm text-black/50 leading-relaxed">{v.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── Image grid ── */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 pb-20 md:pb-28">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
          {grid.map((src, i) => (
            <Reveal key={src} delay={i * 70} className={i === 1 ? "md:mt-10" : i === 3 ? "md:-mt-8" : ""}>
              <div className="group overflow-hidden rounded-4xl shadow-soft ring-1 ring-black/[0.04]">
                <img src={src} alt="" className="w-full aspect-[3/4] object-cover transition-transform duration-[900ms] ease-smooth group-hover:scale-105" />
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 pb-20 md:pb-28">
        <Reveal className="rounded-6xl bg-cream-50 ring-1 ring-black/[0.05] shadow-soft px-8 md:px-14 py-12 md:py-16 flex flex-col md:flex-row md:items-center md:justify-between gap-6 text-center md:text-left">
          <div>
            <h2 className="text-2xl md:text-4xl font-semibold tracking-tight text-ink">Ready to make something?</h2>
            <p className="mt-2 text-black/50">Browse plants, kits, gift sets, and custom pots — made in Bengaluru.</p>
          </div>
          <Link to="/shop" className="self-center shrink-0 inline-flex items-center gap-2 rounded-full bg-forest px-8 py-4 text-sm font-medium text-white press hover:bg-forest-600 hover:shadow-glow">
            Shop the collection →
          </Link>
        </Reveal>
      </section>

      <Footer />
    </div>
  );
}
