import { Link } from "react-router-dom";
import Footer from "../components/Footer.jsx";
import Reveal from "../components/Reveal.jsx";

const benefits = [
  { title: "Calmer air, quieter mind", body: "A living plant softens a room. Succulents ask little and give a steady sense of care — a small ritual that pulls you out of the scroll.", img: "/images/DSC07934.jpg", place: "Home · Desk · Shelf" },
  { title: "Made for small spaces", body: "Apartments, studios, shared offices — succulents thrive in pots that fit a windowsill or monitor ledge. Big presence, tiny footprint.", img: "/images/DSC07941.jpg", place: "Windowsill · Ledge" },
  { title: "Low effort, high reward", body: "Busy weeks? They wait. Water when dry, give them light, and they keep looking sculptural. Green without a second job.", img: "/images/DSC07982.jpg", place: "Office · Home" },
  { title: "A gentler workday", body: "On a desk, a plant is a pause button. Something to look at between meetings — a reminder that growth can be slow and still count.", img: "/images/DSC08013.jpg", place: "Workstation · Studio" },
  { title: "Natural focus cue", body: "Soft texture and colour break up screens and white walls. Many people find a plant nearby makes deep work feel a little more human.", img: "/images/DSC08028.jpg", place: "Study · Creative space" },
  { title: "Gifts that keep growing", body: "Unlike flowers that fade in days, a succulent becomes part of someone's routine. It lasts — and that makes the gesture feel lasting too.", img: "/images/DSC08077.jpg", place: "Gifting · Hosting" },
];

const places = [
  { title: "At home", img: "/images/DSC07948.jpg", points: ["Brightens entryways and kitchen corners", "Teaches kids a simple care habit", "Pairs beautifully with books and ceramics", "Looks intentional without clutter"] },
  { title: "At the office", img: "/images/DSC08033.jpg", points: ["Personalises a shared desk or cabin", "Survives weekends without drama", "Starts conversations that aren't about work", "Fits corporate gifting and welcome kits"] },
];

const stats = [
  { v: "Low", l: "Maintenance" },
  { v: "Small", l: "Space needed" },
  { v: "Years", l: "Of growth" },
  { v: "Any", l: "Room with light" },
];

export default function Benefits() {
  return (
    <div className="min-h-screen bg-cream">
      {/* ── Hero ── */}
      <section className="relative overflow-hidden mesh-cream -mt-[68px]">
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <div className="absolute -top-16 -left-20 h-96 w-96 rounded-full bg-forest-300/30 blur-[100px] animate-float" />
          <div className="absolute top-32 right-0 h-80 w-80 rounded-full bg-clay-200/40 blur-[100px] animate-float" style={{ animationDelay: "-3s" }} />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10 pt-36 md:pt-44 pb-16 md:pb-20">
          <p className="text-xs uppercase tracking-[0.25em] text-forest/60 mb-6 animate-fade-up">Benefits</p>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
            <h1 className="text-balance text-5xl md:text-7xl font-semibold tracking-tight text-ink leading-[0.98] max-w-3xl animate-fade-up" style={{ animationDelay: "90ms" }}>
              Why keep succulents at{" "}
              <span className="font-display italic font-normal text-forest">home or office.</span>
            </h1>
            <div className="max-w-sm animate-fade-up" style={{ animationDelay: "170ms" }}>
              <p className="text-base text-black/55 leading-relaxed mb-4">
                Not just decoration — a small living presence that makes everyday spaces feel more yours.
              </p>
              <Link to="/care" className="inline-flex text-sm font-medium text-forest hover:underline">
                How to care for them →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Atmosphere image ── */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 py-14 md:py-16">
        <Reveal className="relative overflow-hidden rounded-6xl shadow-float-lg h-[320px] md:h-[500px]">
          <img src="/images/DSC07952.jpg" alt="Succulents in a lived-in space" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-ink/10 to-transparent" />
          <p className="absolute bottom-8 left-8 md:bottom-12 md:left-12 text-white font-display italic text-2xl md:text-4xl max-w-md leading-tight">
            A little green goes further than you'd think.
          </p>
        </Reveal>
      </section>

      {/* ── Stats ── */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 pb-16 md:pb-20">
        <Reveal className="grid grid-cols-2 md:grid-cols-4 gap-px overflow-hidden rounded-5xl bg-black/8 ring-1 ring-black/[0.05]">
          {stats.map((s) => (
            <div key={s.l} className="bg-cream-50 p-7 md:p-9">
              <p className="text-2xl md:text-4xl font-semibold text-forest">{s.v}</p>
              <p className="mt-1 text-xs uppercase tracking-widest text-black/40">{s.l}</p>
            </div>
          ))}
        </Reveal>
      </section>

      {/* ── Benefit stories ── */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 pb-16 md:pb-24">
        <Reveal className="mb-10">
          <p className="text-xs uppercase tracking-[0.25em] text-black/40 mb-3">What they bring</p>
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-ink max-w-xl text-balance">
            Six quiet reasons people keep coming back.
          </h2>
        </Reveal>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {benefits.map((b, i) => (
            <Reveal key={b.title} delay={(i % 3) * 80}>
              <article className="lift h-full overflow-hidden rounded-5xl bg-white/80 ring-1 ring-black/[0.04] shadow-soft hover:shadow-lift flex flex-col">
                <div className="aspect-[4/3] overflow-hidden group">
                  <img src={b.img} alt={b.title} className="w-full h-full object-cover transition-transform duration-[900ms] ease-smooth group-hover:scale-105" />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <p className="text-[11px] uppercase tracking-wider text-forest/60 mb-2">{b.place}</p>
                  <h3 className="text-lg font-semibold text-ink mb-2">{b.title}</h3>
                  <p className="text-sm text-black/50 leading-relaxed flex-1">{b.body}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── Home vs office ── */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 pb-16 md:pb-24">
        <Reveal className="mb-10">
          <p className="text-xs uppercase tracking-[0.25em] text-black/40 mb-3">Where they shine</p>
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-ink">Same plant — different joy.</h2>
        </Reveal>
        <div className="grid md:grid-cols-2 gap-5 md:gap-6">
          {places.map((place, i) => (
            <Reveal key={place.title} delay={i * 100}>
              <div className="overflow-hidden rounded-6xl bg-white/80 ring-1 ring-black/[0.04] shadow-soft">
                <div className="aspect-[16/10] overflow-hidden group">
                  <img src={place.img} alt={place.title} className="w-full h-full object-cover transition-transform duration-[900ms] ease-smooth group-hover:scale-105" />
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-semibold text-ink mb-5">{place.title}</h3>
                  <ul className="space-y-3">
                    {place.points.map((point) => (
                      <li key={point} className="flex gap-3 text-sm text-black/55 leading-relaxed">
                        <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-forest shrink-0" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── Closing band ── */}
      <section className="px-6 md:px-10 pb-16 md:pb-24">
        <Reveal className="relative overflow-hidden rounded-7xl bg-forest text-white max-w-7xl mx-auto shadow-float-lg grid md:grid-cols-2">
          <div aria-hidden className="pointer-events-none absolute inset-0 opacity-80" style={{ background: "radial-gradient(50% 70% at 20% 10%, rgba(168,213,192,0.2) 0%, transparent 60%)" }} />
          <div className="relative p-9 md:p-14 flex flex-col justify-center">
            <p className="text-xs uppercase tracking-[0.25em] text-forest-300 mb-5">Our take</p>
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight leading-tight mb-5 text-balance">
              You don't need a garden to feel a little more alive at home.
            </h2>
            <p className="text-white/65 leading-relaxed max-w-md">
              One well-chosen succulent on a sill or desk is enough to start.
              Grow from there — or stay with one. Both count.
            </p>
          </div>
          <div className="relative min-h-[16rem] md:min-h-0 border-t-2 md:border-t-0 md:border-l border-white/10">
            <img src="/images/DSC08010.jpg" alt="Something & Co plants" className="absolute inset-0 h-full w-full object-cover" />
          </div>
        </Reveal>
      </section>

      {/* ── CTAs ── */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 pb-20">
        <div className="grid md:grid-cols-2 gap-5 md:gap-6">
          {[
            { to: "/shop", k: "Shop", title: "Find your plant →", body: "Plants, DIY kits, and gift sets — ready for home or office." },
            { to: "/care", k: "Care", title: "Step-by-step care guide →", body: "Unpack, pot, place, and keep them thriving with simple visuals." },
          ].map((c) => (
            <Reveal key={c.to}>
              <Link to={c.to} className="lift block h-full rounded-5xl bg-cream-50 ring-1 ring-black/[0.05] shadow-soft hover:shadow-lift p-8">
                <p className="text-xs uppercase tracking-widest text-black/35 mb-3">{c.k}</p>
                <h3 className="text-xl font-semibold text-ink mb-2">{c.title}</h3>
                <p className="text-sm text-black/50 leading-relaxed">{c.body}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}
