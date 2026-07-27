import { useMemo, useRef, useState } from "react";
import { categories, products } from "../data/products.js";
import { useCart, formatINR } from "../context/CartContext.jsx";
import ProductModal from "../components/ProductModal.jsx";

export default function Shop() {
  const { addToCart } = useCart();
  const [activeCategory, setActiveCategory] = useState("all");
  const [selected, setSelected] = useState(null);
  const scrollerRef = useRef(null);

  const filtered = useMemo(() => {
    if (activeCategory === "all") return products;
    return products.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const latest = products.filter((p) => p.badge === "New" || p.badge === "Best gift" || p.badge === "Popular");

  const scrollModels = (dir) => {
    scrollerRef.current?.scrollBy({ left: dir * 340, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-[#F5F5F7]">
      {/* Store hero */}
      <section className="bg-[#F7F5F0]">
        <div className="max-w-7xl mx-auto px-6 md:px-10 pt-16 pb-10">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
            <h1 className="text-4xl md:text-5xl lg:text-[3.5rem] font-semibold tracking-tight leading-[1.1] max-w-2xl">
              <span className="text-[#111]">Shop. </span>
              <span className="text-black/40">The best way to bring something home.</span>
            </h1>
            <div className="flex flex-col gap-4 text-sm shrink-0">
              <div className="flex items-center gap-3">
                <img
                  src="/images/DSC07932.jpg"
                  alt=""
                  className="w-9 h-9 rounded-full object-cover"
                />
                <div>
                  <p className="text-[#111]">Need help choosing?</p>
                  <a
                    href="https://wa.me/916360212713"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#002A25] font-medium hover:underline"
                  >
                    Ask us on WhatsApp
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="w-9 h-9 rounded-full bg-[#002A25]/10 flex items-center justify-center">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#002A25" strokeWidth="1.8">
                    <path d="M12 21s7-5.2 7-11a7 7 0 10-14 0c0 5.8 7 11 7 11z" />
                    <circle cx="12" cy="10" r="2.5" />
                  </svg>
                </span>
                <div>
                  <p className="text-[#111]">Bengaluru delivery</p>
                  <p className="text-black/40">Same-week gifting available</p>
                </div>
              </div>
            </div>
          </div>

          {/* Category icons */}
          <div className="mt-12 flex gap-8 md:gap-12 overflow-x-auto pb-2 scrollbar-hide">
            {categories.map((cat) => {
              const thumb = {
                all: "/images/DSC08033.jpg",
                plants: "/images/DSC07948.jpg",
                kits: "/images/DSC08049.jpg",
                miniatures: "/images/IMG_0814.PNG",
                gifts: "/images/DSC08077.jpg",
              }[cat.id];
              const active = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className="flex flex-col items-center gap-3 shrink-0 group"
                >
                  <span
                    className={`w-16 h-16 md:w-20 md:h-20 rounded-full overflow-hidden bg-white shadow-sm ring-2 transition-all ${
                      active ? "ring-[#002A25]" : "ring-transparent group-hover:ring-black/10"
                    }`}
                  >
                    <img src={thumb} alt="" className="w-full h-full object-cover" />
                  </span>
                  <span className={`text-sm ${active ? "text-[#111] font-medium" : "text-black/50"}`}>
                    {cat.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* The latest */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 py-14">
        <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-8">
          <span className="text-[#111]">The latest. </span>
          <span className="text-black/40">Take a look at what’s new.</span>
        </h2>

        <div className="flex gap-5 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide">
          {latest.map((product, i) => (
            <article
              key={product.id}
              className={`snap-start shrink-0 w-[280px] md:w-[320px] rounded-[28px] overflow-hidden flex flex-col ${
                i % 2 === 0 ? "bg-[#002A25] text-white" : "bg-white text-[#111]"
              }`}
            >
              <div className="p-7 pb-4">
                {product.badge && (
                  <p
                    className={`text-[11px] font-semibold uppercase tracking-wider mb-2 ${
                      i % 2 === 0 ? "text-[#A8D5C0]" : "text-[#C45C26]"
                    }`}
                  >
                    {product.badge}
                  </p>
                )}
                <h3 className="text-2xl font-semibold tracking-tight">{product.name}</h3>
                <p className={`mt-1 text-sm ${i % 2 === 0 ? "text-white/60" : "text-black/45"}`}>
                  {product.tagline}
                </p>
                <p className={`mt-3 text-sm ${i % 2 === 0 ? "text-white/70" : "text-black/55"}`}>
                  From {formatINR(product.price)}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelected(product)}
                className="flex-1 px-6 pb-2"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-52 object-cover rounded-2xl"
                />
              </button>
              <div className="p-6 pt-2">
                <button
                  type="button"
                  onClick={() => addToCart(product)}
                  className={`w-full py-2.5 rounded-full text-sm font-medium transition-colors ${
                    i % 2 === 0
                      ? "bg-white text-[#002A25] hover:bg-white/90"
                      : "bg-[#002A25] text-white hover:bg-[#003d35]"
                  }`}
                >
                  Add to Cart
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* All models */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 pb-20">
        <div className="flex items-end justify-between gap-4 mb-3">
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">
            <span className="text-[#111]">All models. </span>
            <span className="text-black/40">Take your pick.</span>
          </h2>
          <div className="hidden md:flex gap-2">
            <button
              type="button"
              onClick={() => scrollModels(-1)}
              className="w-10 h-10 rounded-full bg-black/5 hover:bg-black/10 flex items-center justify-center transition-colors"
              aria-label="Scroll left"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M10 3L5 8l5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => scrollModels(1)}
              className="w-10 h-10 rounded-full bg-black/5 hover:bg-black/10 flex items-center justify-center transition-colors"
              aria-label="Scroll right"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M6 3l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </div>

        {/* Sub-nav pills */}
        <div className="flex gap-2 overflow-x-auto pb-8 scrollbar-hide">
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCategory(cat.id)}
              className={`shrink-0 px-4 py-2 rounded-full text-sm transition-colors ${
                activeCategory === cat.id
                  ? "bg-[#111] text-white"
                  : "bg-white text-black/60 hover:text-black"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div
          ref={scrollerRef}
          className="flex gap-5 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide"
        >
          {filtered.map((product) => (
            <article
              key={product.id}
              className="snap-start shrink-0 w-[280px] md:w-[300px] bg-white rounded-[28px] p-6 flex flex-col shadow-[0_2px_16px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_28px_rgba(0,0,0,0.08)] transition-shadow"
            >
              {product.badge ? (
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#C45C26] mb-2 min-h-[16px]">
                  {product.badge}
                </p>
              ) : (
                <p className="min-h-[16px] mb-2" />
              )}

              <button type="button" onClick={() => setSelected(product)} className="text-left">
                <h3 className="text-2xl font-semibold tracking-tight text-[#111]">{product.name}</h3>
                <div className="mt-5 mb-4 h-44 flex items-center justify-center">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="max-h-full max-w-full object-contain rounded-xl"
                  />
                </div>
              </button>

              <div className="flex justify-center gap-1.5 mb-5">
                {product.colors.map((c) => (
                  <span
                    key={c.name}
                    className="w-3.5 h-3.5 rounded-full border border-black/10"
                    style={{ backgroundColor: c.hex }}
                    title={c.name}
                  />
                ))}
              </div>

              <p className="text-xs text-black/45 leading-relaxed mb-5">
                From {formatINR(product.price)} or {formatINR(product.monthly)}/mo. for 12 mo.*
              </p>

              <div className="mt-auto flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setSelected(product)}
                  className="flex-1 py-2.5 rounded-full border border-black/10 text-sm font-medium text-[#111] hover:bg-black/[0.03] transition-colors"
                >
                  Quick look
                </button>
                <button
                  type="button"
                  onClick={() => addToCart(product)}
                  className="flex-1 py-2.5 rounded-full bg-[#002A25] text-white text-sm font-medium hover:bg-[#003d35] transition-colors"
                >
                  Add to Cart
                </button>
              </div>
            </article>
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="text-black/40 text-sm py-10">No products in this category yet.</p>
        )}
      </section>

      {/* Help footer strip */}
      <section className="border-t border-black/8 bg-[#F7F5F0]">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-14 grid md:grid-cols-3 gap-8">
          {[
            {
              title: "Free care guide",
              desc: "Every order includes simple tips so your plant thrives.",
            },
            {
              title: "Gift-ready packing",
              desc: "Arrives looking considered — ribbon optional, thoughtfulness included.",
            },
            {
              title: "WhatsApp checkout",
              desc: "Add to cart, then confirm with us. Easy, personal, local.",
            },
          ].map((item) => (
            <div key={item.title}>
              <p className="font-semibold text-[#111] mb-1">{item.title}</p>
              <p className="text-sm text-black/45 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <ProductModal product={selected} onClose={() => setSelected(null)} />

      <style>{`
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </div>
  );
}
