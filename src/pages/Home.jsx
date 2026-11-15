import { Link } from "react-router-dom";
import SocialCards from "../components/ui/card-fan-carousel.jsx";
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

  return (
    <>
      {/* ── Hero ── bleeds up behind the floating nav */}
      <section className="relative overflow-hidden mesh-cream -mt-[68px] flex flex-col min-h-[88vh]">
        {/* Ambient floating orbs */}
        <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -top-16 -left-20 h-80 w-80 rounded-full bg-forest-300/35 blur-[90px] animate-float" />
          <div className="absolute top-24 -right-16 h-96 w-96 rounded-full bg-clay-200/45 blur-[100px] animate-float" style={{ animationDelay: "-3s" }} />
          <div className="absolute bottom-10 left-1/3 h-72 w-72 rounded-full bg-forest-300/20 blur-[90px] animate-float" style={{ animationDelay: "-1.5s" }} />
        </div>

        {/* Copy */}
        <div className="relative z-10 max-w-7xl mx-auto w-full px-6 md:px-10 pt-28 md:pt-36 text-center">
          <p className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-forest/15 bg-white/50 px-4 py-1.5 text-xs uppercase tracking-[0.2em] text-forest/70 backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-clay animate-pulse" />
            Bengaluru · Lifestyle Gifting
          </p>
          <h1
            className="mt-7 text-balance font-semibold tracking-tight leading-[0.95] text-ink text-6xl md:text-8xl lg:text-[7rem] animate-fade-up"
            style={{ animationDelay: "90ms" }}
          >
            Make{" "}
            <span className="font-display italic font-normal text-forest">Something</span>
            <br />
            Beautiful.
          </h1>
          <p
            className="mx-auto mt-7 max-w-[44ch] text-base md:text-lg text-black/55 leading-relaxed animate-fade-up"
            style={{ animationDelay: "170ms" }}
          >
            Every gift should become something memorable. Plants, DIY kits, and
            handmade miniatures — created for people who care.
          </p>
          <div
            className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-3 animate-fade-up"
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
        </div>

        {/* Card fan gallery — the hero's visual anchor */}
        <div
          className="relative z-10 mt-auto pt-6 pb-10 animate-fade-up"
          style={{ animationDelay: "340ms" }}
        >
          <SocialCards cards={plantCards} />
        </div>

        {/* Scroll cue */}
        <div className="relative z-10 flex justify-center pb-5 animate-fade-in" style={{ animationDelay: "600ms" }}>
          <span className="flex flex-col items-center gap-1 text-[10px] uppercase tracking-[0.2em] text-forest/40">
            Scroll
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" className="animate-bounce">
              <path d="M8 3v9m0 0L4 8m4 4l4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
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
