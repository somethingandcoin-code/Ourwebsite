import { Link } from "react-router-dom";
import Footer from "../components/Footer.jsx";
import Reveal from "../components/Reveal.jsx";

const values = [
  { n: "01", title: "Thoughtful", body: "Every product is chosen, arranged, and packaged with intent. Nothing is here by accident." },
  { n: "02", title: "Handmade", body: "Our DIY kits and miniatures are built by hand. Making something feels different from buying something." },
  { n: "03", title: "Joyful", body: "We take plants seriously. Everything else, a little less so. Life's too short for dull gifting." },
];

const stats = [
  { v: "2021", l: "Started on a windowsill" },
  { v: "3", l: "Product worlds" },
  { v: "1,200+", l: "Gifts delivered" },
];

const grid = ["/images/DSC07932.jpg", "/images/DSC07941.jpg", "/images/DSC08033.jpg", "/images/DSC08062.jpg"];

export default function About() {
  return (
    <div className="min-h-screen bg-cream">
      {/* ── Hero — bleeds up behind the nav ── */}
      <section className="relative overflow-hidden mesh-cream -mt-[68px]">
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <div className="absolute -top-20 right-0 h-96 w-96 rounded-full bg-clay-200/40 blur-[110px] animate-float" />
          <div className="absolute top-40 -left-16 h-72 w-72 rounded-full bg-forest-300/25 blur-[90px] animate-float" style={{ animationDelay: "-3s" }} />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10 pt-36 md:pt-44 pb-16 md:pb-20">
          <p className="text-xs uppercase tracking-[0.25em] text-forest/60 mb-6 animate-fade-up">Our story</p>
          <h1 className="text-balance text-5xl md:text-7xl lg:text-[5rem] font-semibold tracking-tight text-ink leading-[0.98] max-w-3xl animate-fade-up" style={{ animationDelay: "90ms" }}>
            Something started with a{" "}
            <span className="font-display italic font-normal text-forest">small plant.</span>
          </h1>
          <p className="mt-6 max-w-[48ch] text-base md:text-lg text-black/55 leading-relaxed animate-fade-up" style={{ animationDelay: "170ms" }}>
            A Bengaluru studio for plants, DIY kits, and handmade miniatures —
            built on the belief that a gift should feel alive.
          </p>
        </div>
      </section>

      {/* ── Story ── */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 py-16 md:py-24 grid md:grid-cols-2 gap-10 lg:gap-16 items-center">
        <Reveal>
          <div className="overflow-hidden rounded-6xl shadow-float ring-1 ring-black/5">
            <img src="/images/DSC08010.jpg" alt="Something & Co plants" className="w-full aspect-[4/5] object-cover" />
          </div>
        </Reveal>
        <Reveal delay={100} className="flex flex-col gap-5">
          <p className="text-xs uppercase tracking-[0.2em] text-forest/60">Bengaluru, India</p>
          <p className="text-xl md:text-2xl text-ink leading-snug font-medium text-balance">
            Something &amp; Co began the way most good things do — not with a
            business plan, but with a feeling.
          </p>
          <p className="text-base text-black/55 leading-relaxed">
            It started with a single succulent on a windowsill. Then a few more.
            Then an obsession with finding the most beautiful, unusual, and
            quietly joyful plants in Bengaluru.
          </p>
          <p className="text-base text-black/55 leading-relaxed">
            We noticed that plants make incredible gifts — they're alive, they
            grow, they ask something of you. So we started building kits that
            turn gifting into an experience: something you make yourself,
            nurture over time, and feel proud to give.
          </p>

          {/* Stat row */}
          <div className="mt-4 grid grid-cols-3 gap-4 border-t border-black/8 pt-6">
            {stats.map((s) => (
              <div key={s.l}>
                <p className="text-2xl md:text-3xl font-semibold text-forest tnum">{s.v}</p>
                <p className="mt-1 text-xs text-black/45 leading-snug">{s.l}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* ── Philosophy band ── */}
      <section className="px-6 md:px-10 pb-16 md:pb-24">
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
      <section className="max-w-7xl mx-auto px-6 md:px-10 pb-16 md:pb-24">
        <Reveal className="mb-10">
          <p className="text-xs uppercase tracking-[0.25em] text-black/40 mb-3">How we work</p>
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-ink">Three things we never skip.</h2>
        </Reveal>
        <div className="grid sm:grid-cols-3 gap-5 md:gap-6">
          {values.map((v, i) => (
            <Reveal key={v.title} delay={i * 90}>
              <div className="lift h-full rounded-5xl bg-white/80 ring-1 ring-black/[0.04] shadow-soft hover:shadow-lift p-7">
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
      <section className="max-w-7xl mx-auto px-6 md:px-10 pb-20">
        <Reveal className="rounded-6xl bg-cream-50 ring-1 ring-black/[0.05] shadow-soft px-8 md:px-14 py-12 md:py-16 flex flex-col md:flex-row md:items-center md:justify-between gap-6 text-center md:text-left">
          <div>
            <h2 className="text-2xl md:text-4xl font-semibold tracking-tight text-ink">Ready to make something?</h2>
            <p className="mt-2 text-black/50">Browse plants, kits, and gift sets — made in Bengaluru.</p>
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
