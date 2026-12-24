import { Link } from "react-router-dom";
import Reveal from "../components/Reveal.jsx";
import Footer from "../components/Footer.jsx";
import { products } from "../data/products.js";
import { useCart, formatINR } from "../context/CartContext.jsx";

const plantCards = [
  "DSC07932", "DSC07934", "DSC07941", "DSC07942", "DSC07948", "DSC07952",
  "DSC07957", "DSC07961", "DSC07966", "DSC07973", "DSC07982", "DSC07987",
  "DSC07995", "DSC07996", "DSC08010", "DSC08013", "DSC08020", "DSC08026",
  "DSC08028", "DSC08033", "DSC08043", "DSC08049", "DSC08056", "DSC08062",
  "DSC08065", "DSC08070", "DSC08072", "DSC08077",
].map((id) => ({ imgUrl: `/images/${id}.jpg` }))
  .concat(
    ["IMG_0814.PNG", "IMG_1092.PNG", "IMG_6456.jpg", "IMG_6461.JPG",
     "IMG_6546.jpg", "IMG_6550.jpg", "IMG_6567.jpg", "IMG_7932.PNG"]
      .map((f) => ({ imgUrl: `/images/${f}` }))
  );

const stats = [
  { value: "100%", label: "Gift-ready" },
  { value: "3", label: "Product worlds" },
  { value: "∞", label: "Ways to grow" },
  { value: "1", label: "Philosophy" },
];

const categories = [
  { name: "Plants", cat: "plants", desc: "Succulents, cactus, and indoor plants — each one chosen because it's genuinely beautiful.", img: "/images/DSC07948.jpg" },
  { name: "DIY Kits", cat: "kits", desc: "Everything you need to build something alive. Pot, soil, plant, crystals. Just add you.", img: "/images/DSC08049.jpg" },
  { name: "Miniatures", cat: "miniatures", desc: "Handcrafted clay pieces made for gifting, displaying, and making a shelf feel like yours.", img: "/images/IMG_0814.PNG" },
  { name: "Gift Sets", cat: "gifts", desc: "Curated bundles that arrive feeling thoughtful. Because they are.", img: "/images/DSC08077.jpg" },
];

const marquee = [
  "Bengaluru grown", "Gift-ready packing", "Handmade miniatures",
  "Same-week delivery", "Care guide included", "WhatsApp checkout",
];

export default function Home() {
  const { addToCart } = useCart();
  const featured = products.find((p) => p.id === "something-bundle") || products[0];

  const photos = plantCards.map((c) => c.imgUrl);
  const rowA = photos.slice(0, Math.ceil(photos.length / 2));
  const rowB = photos.slice(Math.ceil(photos.length / 2));

  return (
    <>
      {/* ── Hero ── editorial split, mesh bleeds up behind the floating nav */}
      <section className="relative overflow-hidden mesh-cream -mt-[68px]">
        {/* Ambient floating orbs */}
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <div className="absolute -top-16 -left-24 h-80 w-80 rounded-full bg-forest-300/30 blur-[90px] animate-float" />
          <div className="absolute top-32 right-0 h-96 w-96 rounded-full bg-clay-200/40 blur-[110px] animate-float" style={{ animationDelay: "-3s" }} />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto w-full px-6 md:px-10 pt-28 md:pt-32 pb-16 md:pb-20 grid lg:grid-cols-[1.05fr_0.95fr] gap-12 lg:gap-16 items-center min-h-[88vh]">
          {/* Left — copy */}
          <div className="text-center lg:text-left">
            <p className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-forest/15 bg-white/50 px-4 py-1.5 text-xs uppercase tracking-[0.2em] text-forest/70 backdrop-blur-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-clay animate-pulse" />
              Bengaluru · Lifestyle Gifting
            </p>
            <h1
              className="mt-6 text-balance font-semibold tracking-tight leading-[0.95] text-ink text-5xl md:text-7xl lg:text-[5.5rem] animate-fade-up"
              style={{ animationDelay: "90ms" }}
            >
              Make{" "}
              <span className="font-display italic font-normal text-forest">Something</span>
              <br />
              Beautiful.
            </h1>
            <p
              className="mx-auto lg:mx-0 mt-6 max-w-[42ch] text-base md:text-lg text-black/55 leading-relaxed animate-fade-up"
              style={{ animationDelay: "170ms" }}
            >
              Plants, DIY kits, and handmade miniatures — thoughtfully made so
              every gift becomes something memorable.
            </p>
            <div
              className="mt-8 flex flex-col sm:flex-row items-center lg:items-start lg:justify-start justify-center gap-3 animate-fade-up"
              style={{ animationDelay: "250ms" }}
            >
              <Link
                to="/shop"
                className="group inline-flex items-center gap-2 rounded-full bg-forest px-8 py-4 text-sm font-medium text-white press hover:bg-forest-600 hover:shadow-glow"
              >
                Shop the collection
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="transition-transform group-hover:translate-x-1">
                  <path d="M3 8h9m0 0L8.5 4.5M12 8l-3.5 3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 rounded-full border border-black/15 bg-white/60 px-8 py-4 text-sm font-medium text-ink press hover:border-black/30 hover:bg-white"
              >
                Our story
              </Link>
            </div>

            {/* Trust row */}
            <div
              className="mt-10 flex items-center justify-center lg:justify-start gap-3 animate-fade-up"
              style={{ animationDelay: "330ms" }}
            >
              <div className="flex -space-x-2">
                {["DSC07948", "DSC08013", "DSC08065", "IMG_0814"].map((id, i) => (
                  <img
                    key={id}
                    src={`/images/${id}.${id.startsWith("IMG") ? "PNG" : "jpg"}`}
                    alt=""
                    className="h-8 w-8 rounded-full border-2 border-cream object-cover"
                    style={{ zIndex: 10 - i }}
                  />
                ))}
              </div>
              <p className="text-xs text-black/50 leading-tight text-left">
                <span className="font-semibold text-ink tnum">1,200+</span> happy
                gifts<br className="hidden sm:block" /> delivered across Bengaluru
              </p>
            </div>
          </div>

          {/* Right — framed visual with shop chips */}
          <div
            className="relative animate-fade-up mx-auto w-full max-w-md lg:max-w-none"
            style={{ animationDelay: "200ms" }}
          >
            <div className="group relative overflow-hidden rounded-6xl shadow-float-lg ring-1 ring-black/5 aspect-[4/5]">
              <img
                src="/images/DSC08013.jpg"
                alt="A Something & Co plant"
                className="h-full w-full object-cover transition-transform duration-[1200ms] ease-smooth group-hover:scale-[1.04]"
              />
              {/* Soft grounding gradient for chip legibility */}
              <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-ink/30 via-ink/5 to-transparent" />

              {/* Gift-ready badge */}
              <div className="absolute top-4 left-4 flex items-center gap-1.5 rounded-full bg-white/85 backdrop-blur-md px-3 py-1.5 text-xs font-medium text-forest shadow-soft">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 3c-2.5 4-6 6.5-6 10a6 6 0 0012 0c0-3.5-3.5-6-6-10z" /></svg>
                Gift-ready
              </div>
              {/* Price / add mini-card */}
              <div className="absolute inset-x-4 bottom-4 flex items-center gap-3 rounded-4xl bg-white/90 backdrop-blur-md p-2.5 shadow-float">
                <img src={featured.image} alt="" className="h-12 w-12 rounded-3xl object-cover shrink-0" />
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-ink truncate">{featured.name}</p>
                  <p className="text-xs text-black/50 tnum">From {formatINR(featured.price)}</p>
                </div>
                <button
                  type="button"
                  onClick={() => addToCart(featured, { openDrawer: true })}
                  className="shrink-0 rounded-full bg-forest text-white text-xs font-medium px-4 py-2 press hover:bg-forest-600"
                >
                  Add
                </button>
              </div>
            </div>

            {/* Floating accent image */}
            <div className="hidden lg:block absolute -top-7 -right-7 h-28 w-28 rounded-4xl overflow-hidden shadow-float ring-4 ring-cream rotate-6 animate-float" style={{ animationDelay: "-2s" }}>
              <img src="/images/DSC07948.jpg" alt="" className="h-full w-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* ── Gallery: dual scrolling photo rows ── */}
      <section className="relative overflow-hidden bg-cream-50 border-y border-black/[0.06] py-12 md:py-16">
        <Reveal className="max-w-7xl mx-auto px-6 md:px-10 mb-8 flex items-end justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-black/40 mb-2">The garden</p>
            <h2 className="text-2xl md:text-4xl font-semibold tracking-tight text-ink">
              Fresh from <span className="font-display italic font-normal text-forest">Bengaluru</span>.
            </h2>
          </div>
          <Link to="/shop" className="hidden sm:inline-flex text-sm text-forest hover:underline shrink-0">
            Shop all →
          </Link>
        </Reveal>

        <div className="relative flex flex-col gap-4 md:gap-5">
          {/* edge fades */}
          <div aria-hidden className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 md:w-32 bg-gradient-to-r from-cream-50 to-transparent" />
          <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 md:w-32 bg-gradient-to-l from-cream-50 to-transparent" />

          {[rowA, rowB].map((row, r) => (
            <div
              key={r}
              className="flex w-max gap-4 md:gap-5 animate-marquee hover:[animation-play-state:paused]"
              style={{
                animationDirection: r === 1 ? "reverse" : "normal",
                animationDuration: r === 1 ? "60s" : "50s",
              }}
            >
              {[...row, ...row].map((src, i) => (
                <div
                  key={i}
                  className="group relative h-44 md:h-60 aspect-[3/4] shrink-0 overflow-hidden rounded-4xl shadow-soft ring-1 ring-black/[0.04] lift"
                >
                  <img
                    src={src}
                    alt=""
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 ease-spring group-hover:scale-105"
                  />
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* ── Marquee trust strip ── */}
      <div className="border-y border-black/8 bg-forest text-white overflow-hidden">
        <div className="flex whitespace-nowrap py-3.5 animate-marquee">
          {[...marquee, ...marquee].map((item, i) => (
            <span key={i} className="mx-8 inline-flex items-center gap-3 text-sm text-white/80">
              {item}
              <span className="h-1 w-1 rounded-full bg-forest-300" />
            </span>
          ))}
        </div>
      </div>

      {/* ── Stats ── */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 py-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 80} className="text-center">
              <p className="text-4xl md:text-6xl font-semibold tracking-tight text-forest mb-2 tnum">
                {s.value}
              </p>
              <p className="text-sm text-black/40 tracking-wide uppercase">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── Featured product spotlight ── */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 pb-20">
        <Reveal className="relative overflow-hidden rounded-7xl bg-forest text-white shadow-float-lg">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-80"
            style={{
              background:
                "radial-gradient(50% 70% at 85% 20%, rgba(168,213,192,0.22) 0%, transparent 60%), radial-gradient(40% 60% at 10% 90%, rgba(196,122,74,0.2) 0%, transparent 55%)",
            }}
          />
          <div className="relative grid md:grid-cols-2 items-center gap-6">
            <div className="p-9 md:p-14">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-forest-300 mb-4">
                Featured · {featured.badge || "Bestseller"}
              </p>
              <h2 className="text-3xl md:text-5xl font-semibold tracking-tight leading-tight">
                {featured.name}
              </h2>
              <p className="mt-4 text-white/65 leading-relaxed max-w-md">
                {featured.tagline} The fullest Something &amp; Co experience —
                plant, DIY kit, and a handmade miniature, arriving ready to give.
              </p>
              <p className="mt-6 text-lg">
                From <span className="font-semibold">{formatINR(featured.price)}</span>
                <span className="text-white/45 text-sm"> · {formatINR(featured.monthly)}/mo for 12 mo*</span>
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => addToCart(featured, { openDrawer: true })}
                  className="rounded-full bg-white px-7 py-3.5 text-sm font-medium text-forest transition-transform hover:scale-[1.03] active:scale-[0.97]"
                >
                  Add to bag
                </button>
                <Link
                  to="/shop"
                  className="rounded-full border border-white/25 px-7 py-3.5 text-sm font-medium text-white transition-colors hover:bg-white/10"
                >
                  Explore all
                </Link>
              </div>
            </div>
            <div className="relative h-72 md:h-[26rem] md:pr-10">
              <img
                src={featured.image}
                alt={featured.name}
                className="h-full w-full object-cover md:rounded-4xl"
              />
            </div>
          </div>
        </Reveal>
      </section>

      {/* ── Categories ── */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 pb-24">
        <Reveal className="flex items-end justify-between gap-4 mb-12">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-black/40 mb-3">What we make</p>
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-ink">
              Four little worlds.
            </h2>
          </div>
          <Link to="/shop" className="hidden sm:inline-flex text-sm text-forest hover:underline shrink-0">
            View all →
          </Link>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((c, i) => (
            <Reveal key={c.name} delay={i * 90}>
              <Link
                to={`/shop?category=${c.cat}`}
                className="group lift block overflow-hidden rounded-6xl bg-white/80 ring-1 ring-black/[0.04] shadow-soft hover:shadow-lift"
              >
                <div className="aspect-[4/5] overflow-hidden">
                  <img
                    src={c.img}
                    alt={c.name}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-ink mb-2">{c.name}</h3>
                  <p className="text-sm text-black/45 leading-relaxed mb-4">{c.desc}</p>
                  <span className="text-xs uppercase tracking-widest text-forest inline-flex items-center gap-1">
                    Discover
                    <span className="transition-transform group-hover:translate-x-1">→</span>
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── Custom Pots teaser ── */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 pb-16 md:pb-24">
        <Reveal className="group relative overflow-hidden rounded-7xl bg-forest text-white shadow-float-lg grid md:grid-cols-2 items-stretch">
          <div className="relative p-9 md:p-14 flex flex-col justify-center">
            <p className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-forest-300 mb-5">
              <span className="h-1.5 w-1.5 rounded-full bg-clay" /> New · Made to order
            </p>
            <h2 className="text-3xl md:text-5xl font-semibold tracking-tight leading-[1.0] text-balance">
              Custom pots,{" "}
              <span className="font-display italic font-normal text-forest-300">3D-printed</span>{" "}
              to your plant.
            </h2>
            <p className="mt-5 max-w-md text-white/65 leading-relaxed">
              Pick a shape, a colour, a size — or hand us an idea. We model it,
              print it to order, and plant it. No two the same.
            </p>
            <div className="mt-8">
              <Link to="/pots" className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-medium text-forest press hover:bg-white/90">
                Design your pot →
              </Link>
            </div>
          </div>
          <div className="relative min-h-[18rem] md:min-h-0 border-t-2 md:border-t-0 md:border-l border-white/10 overflow-hidden">
            <img src="/images/pots/pot-trio.jpg" alt="Custom 3D-printed pots" className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] ease-smooth group-hover:scale-105" />
          </div>
        </Reveal>
      </section>

      {/* ── Quote / philosophy ── */}
      <section className="mesh-cream border-t border-black/8">
        <Reveal className="max-w-4xl mx-auto px-6 md:px-10 py-24 text-center">
          <svg width="40" height="40" viewBox="0 0 24 24" className="mx-auto mb-8 fill-forest/15">
            <path d="M9 11H6.5A2.5 2.5 0 014 8.5V8a4 4 0 014-4v2a2 2 0 00-2 2v.5A.5.5 0 006.5 9H9a2 2 0 012 2v4a2 2 0 01-2 2H7a2 2 0 01-2-2h2v-4zm10 0h-2.5A2.5 2.5 0 0114 8.5V8a4 4 0 014-4v2a2 2 0 00-2 2v.5a.5.5 0 00.5.5H19a2 2 0 012 2v4a2 2 0 01-2 2h-2a2 2 0 01-2-2h2v-4z" />
          </svg>
          <p className="font-display italic text-3xl md:text-5xl leading-tight text-ink text-balance">
            Every gift should become something memorable.
          </p>
          <p className="mt-8 text-sm uppercase tracking-[0.2em] text-black/40">
            The Something &amp; Co philosophy
          </p>
        </Reveal>
      </section>

      <Footer />
    </>
  );
}
