import { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { categories, products } from "../data/products.js";
import { useCart, formatINR } from "../context/CartContext.jsx";
import ProductModal from "../components/ProductModal.jsx";
import ProductCard from "../components/ProductCard.jsx";
import Reveal from "../components/Reveal.jsx";
import Footer from "../components/Footer.jsx";

const SORTS = [
  { id: "featured", label: "Featured" },
  { id: "price-asc", label: "Price: Low to High" },
  { id: "price-desc", label: "Price: High to Low" },
  { id: "name", label: "Name A–Z" },
];

const CAT_THUMBS = {
  all: "/images/DSC08033.jpg",
  plants: "/images/DSC07948.jpg",
  kits: "/images/DSC08049.jpg",
  miniatures: "/images/IMG_0814.PNG",
  gifts: "/images/DSC08077.jpg",
};

export default function Shop() {
  const { addToCart } = useCart();
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCat = searchParams.get("category") || "all";

  const [activeCategory, setActiveCategory] = useState(
    categories.some((c) => c.id === initialCat) ? initialCat : "all"
  );
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("featured");
  const [selected, setSelected] = useState(null);
  const latestRef = useRef(null);

  // Sync category -> URL (shareable / back-button friendly).
  useEffect(() => {
    const next = new URLSearchParams(searchParams);
    if (activeCategory === "all") next.delete("category");
    else next.set("category", activeCategory);
    setSearchParams(next, { replace: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeCategory]);

  const filtered = useMemo(() => {
    let list =
      activeCategory === "all"
        ? products
        : products.filter((p) => p.category === activeCategory);

    const q = query.trim().toLowerCase();
    if (q) {
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.tagline.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      );
    }

    const sorted = [...list];
    if (sort === "price-asc") sorted.sort((a, b) => a.price - b.price);
    else if (sort === "price-desc") sorted.sort((a, b) => b.price - a.price);
    else if (sort === "name") sorted.sort((a, b) => a.name.localeCompare(b.name));
    return sorted;
  }, [activeCategory, query, sort]);

  const latest = products.filter((p) =>
    ["New", "Best gift", "Popular"].includes(p.badge)
  );

  const scrollLatest = (dir) =>
    latestRef.current?.scrollBy({ left: dir * 340, behavior: "smooth" });

  return (
    <div className="min-h-screen bg-cream">
      {/* ── Store hero ── */}
      <section className="mesh-cream border-b border-black/8">
        <div className="max-w-7xl mx-auto px-6 md:px-10 pt-16 pb-10">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
            <h1 className="text-4xl md:text-5xl lg:text-[3.5rem] font-semibold tracking-tight leading-[1.08] max-w-2xl animate-fade-up">
              <span className="text-ink">Shop. </span>
              <span className="font-display italic font-normal text-black/40">
                The best way to bring something home.
              </span>
            </h1>
            <div className="flex flex-col gap-4 text-sm shrink-0 animate-fade-up" style={{ animationDelay: "120ms" }}>
              <div className="flex items-center gap-3">
                <img src="/images/DSC07932.jpg" alt="" className="w-9 h-9 rounded-full object-cover" />
                <div>
                  <p className="text-ink">Need help choosing?</p>
                  <a
                    href="https://wa.me/916360212713"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-forest font-medium hover:underline"
                  >
                    Ask us on WhatsApp
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="w-9 h-9 rounded-full bg-forest/10 flex items-center justify-center">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#002A25" strokeWidth="1.8">
                    <path d="M12 21s7-5.2 7-11a7 7 0 10-14 0c0 5.8 7 11 7 11z" />
                    <circle cx="12" cy="10" r="2.5" />
                  </svg>
                </span>
                <div>
                  <p className="text-ink">Bengaluru delivery</p>
                  <p className="text-black/40">Same-week gifting available</p>
                </div>
              </div>
            </div>
          </div>

          {/* Category image chips */}
          <div className="mt-12 flex gap-8 md:gap-12 overflow-x-auto pb-2 scrollbar-hide">
            {categories.map((cat) => {
              const active = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className="flex flex-col items-center gap-3 shrink-0 group"
                >
                  <span
                    className={`w-16 h-16 md:w-20 md:h-20 rounded-full overflow-hidden bg-white shadow-sm ring-2 transition-all duration-300 ${
                      active ? "ring-forest scale-105" : "ring-transparent group-hover:ring-black/10"
                    }`}
                  >
                    <img src={CAT_THUMBS[cat.id]} alt="" className="w-full h-full object-cover" />
                  </span>
                  <span className={`text-sm transition-colors ${active ? "text-ink font-medium" : "text-black/50"}`}>
                    {cat.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── The latest rail ── */}
      {latest.length > 0 && (
        <section className="max-w-7xl mx-auto px-6 md:px-10 py-14">
          <div className="flex items-end justify-between gap-4 mb-8">
            <h2 className="text-2xl md:text-4xl font-semibold tracking-tight">
              <span className="text-ink">The latest. </span>
              <span className="text-black/40">What’s new.</span>
            </h2>
            <div className="hidden md:flex gap-2">
              <button type="button" onClick={() => scrollLatest(-1)} className="w-10 h-10 rounded-full bg-black/5 hover:bg-black/10 flex items-center justify-center transition-colors" aria-label="Scroll left">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M10 3L5 8l5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </button>
              <button type="button" onClick={() => scrollLatest(1)} className="w-10 h-10 rounded-full bg-black/5 hover:bg-black/10 flex items-center justify-center transition-colors" aria-label="Scroll right">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M6 3l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </button>
            </div>
          </div>

          <div ref={latestRef} className="flex gap-5 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide">
            {latest.map((product, i) => (
              <article
                key={product.id}
                className={`snap-start shrink-0 w-[280px] md:w-[340px] rounded-6xl overflow-hidden flex flex-col lift ${
                  i % 2 === 0 ? "bg-forest text-white shadow-float" : "bg-white/80 ring-1 ring-black/[0.04] text-ink shadow-soft"
                }`}
              >
                <div className="p-7 pb-4">
                  {product.badge && (
                    <p className={`text-[11px] font-semibold uppercase tracking-wider mb-2 ${i % 2 === 0 ? "text-forest-300" : "text-clay"}`}>
                      {product.badge}
                    </p>
                  )}
                  <h3 className="text-2xl font-semibold tracking-tight">{product.name}</h3>
                  <p className={`mt-1 text-sm ${i % 2 === 0 ? "text-white/60" : "text-black/45"}`}>{product.tagline}</p>
                  <p className={`mt-3 text-sm ${i % 2 === 0 ? "text-white/70" : "text-black/55"}`}>From {formatINR(product.price)}</p>
                </div>
                <button type="button" onClick={() => setSelected(product)} className="flex-1 px-6 pb-2">
                  <img src={product.image} alt={product.name} className="w-full h-56 object-cover rounded-4xl" />
                </button>
                <div className="p-6 pt-2">
                  <button
                    type="button"
                    onClick={() => addToCart(product)}
                    className={`w-full py-2.5 rounded-full text-sm font-medium transition-all active:scale-95 ${
                      i % 2 === 0 ? "bg-white text-forest hover:bg-white/90" : "bg-forest text-white hover:bg-forest-600"
                    }`}
                  >
                    Add to bag
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* ── All products grid ── */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 pb-20">
        <div className="mb-6">
          <h2 className="text-2xl md:text-4xl font-semibold tracking-tight">
            <span className="text-ink">All products. </span>
            <span className="text-black/40">Take your pick.</span>
          </h2>
        </div>

        {/* Sticky toolbar: filters + search + sort */}
        <div className="sticky top-[76px] z-30 px-3.5 py-2.5 glass-card rounded-5xl shadow-float ring-1 ring-black/[0.05] mb-8">
          <div className="flex flex-col lg:flex-row lg:items-center gap-3">
            <div className="flex gap-2 overflow-x-auto scrollbar-hide -my-1 py-1">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`shrink-0 px-4 py-2 rounded-full text-sm transition-all ${
                    activeCategory === cat.id
                      ? "bg-ink text-white"
                      : "bg-white text-black/60 hover:text-ink border border-black/8"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2 lg:ml-auto">
              <div className="relative flex-1 lg:flex-none">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="absolute left-3 top-1/2 -translate-y-1/2 text-black/30">
                  <circle cx="11" cy="11" r="7" />
                  <path d="M21 21l-4.3-4.3" strokeLinecap="round" />
                </svg>
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search products…"
                  className="w-full lg:w-52 rounded-full border border-black/10 bg-white py-2 pl-9 pr-3 text-sm text-ink outline-none transition-all focus:border-forest/40 focus:ring-2 focus:ring-forest/10"
                />
              </div>
              <div className="relative">
                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                  className="appearance-none rounded-full border border-black/10 bg-white py-2 pl-4 pr-9 text-sm text-ink outline-none transition-all focus:border-forest/40 cursor-pointer"
                  aria-label="Sort products"
                >
                  {SORTS.map((s) => (
                    <option key={s.id} value={s.id}>{s.label}</option>
                  ))}
                </select>
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-black/40">
                  <path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        <p className="text-sm text-black/40 mb-6">
          {filtered.length} {filtered.length === 1 ? "product" : "products"}
          {activeCategory !== "all" && ` in ${categories.find((c) => c.id === activeCategory)?.label}`}
        </p>

        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 md:gap-6">
            {filtered.map((product, i) => (
              <Reveal key={product.id} delay={Math.min(i, 6) * 60}>
                <ProductCard product={product} onQuickLook={setSelected} />
              </Reveal>
            ))}
          </div>
        ) : (
          <div className="py-20 text-center">
            <p className="text-ink font-medium">No products found</p>
            <p className="text-sm text-black/40 mt-1">
              Try a different category or clear your search.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setActiveCategory("all");
              }}
              className="mt-5 rounded-full bg-forest px-6 py-2.5 text-sm font-medium text-white hover:bg-forest-600 transition-colors"
            >
              Reset filters
            </button>
          </div>
        )}
      </section>

      {/* ── Help strip ── */}
      <section className="border-t border-black/8 bg-cream-50">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-14 grid md:grid-cols-3 gap-8">
          {[
            { title: "Free care guide", desc: "Every order includes simple tips so your plant thrives." },
            { title: "Gift-ready packing", desc: "Arrives looking considered — ribbon optional, thoughtfulness included." },
            { title: "WhatsApp checkout", desc: "Add to bag, then confirm with us. Easy, personal, local." },
          ].map((item) => (
            <Reveal key={item.title}>
              <p className="font-semibold text-ink mb-1">{item.title}</p>
              <p className="text-sm text-black/45 leading-relaxed">{item.desc}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <ProductModal product={selected} onClose={() => setSelected(null)} />
      <Footer />
    </div>
  );
}
