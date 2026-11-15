import { useEffect, useState } from "react";
import { useCart, formatINR } from "../context/CartContext.jsx";

const featureIcons = [
  "M12 3c-2.5 4-6 6.5-6 10a6 6 0 0012 0c0-3.5-3.5-6-6-10z", // leaf
  "M12 3s6 6.5 6 11a6 6 0 11-12 0c0-4.5 6-11 6-11z", // droplet
  "M12 2l1.2 6.3L19 12l-5.8 3.7L12 22l-1.2-6.3L5 12l5.8-3.7L12 2z", // spark
  "M4 9h16v11H4V9zm4-4h8l2 4H6l2-4zm4 0V3", // gift
];

export default function ProductModal({ product, onClose }) {
  const { addToCart } = useCart();
  const [activeImage, setActiveImage] = useState(0);
  const [color, setColor] = useState(product?.colors?.[0]?.name || "");
  const [qty, setQty] = useState(1);

  useEffect(() => {
    if (!product) return;
    setActiveImage(0);
    setColor(product.colors?.[0]?.name || "");
    setQty(1);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [product, onClose]);

  if (!product) return null;

  const gallery = product.gallery?.length ? product.gallery : [product.image];

  return (
    <div className="fixed inset-0 z-[70] flex items-end sm:items-center justify-center p-0 sm:p-4 md:p-8">
      <button
        type="button"
        aria-label="Close product"
        className="absolute inset-0 bg-ink/50 backdrop-blur-[3px] animate-fade-in"
        onClick={onClose}
      />

      <div className="relative w-full max-w-5xl max-h-[94vh] sm:max-h-[90vh] overflow-y-auto rounded-t-6xl sm:rounded-6xl bg-cream-50 shadow-float-lg grid md:grid-cols-2 animate-[scale-in_0.4s_cubic-bezier(0.22,1,0.36,1)_both]">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-white border border-black/8 flex items-center justify-center hover:bg-black/5 transition-colors"
          aria-label="Close"
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M1 1l12 12M13 1L1 13" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        </button>

        {/* Media */}
        <div className="bg-white p-6 md:p-10 flex flex-col">
          <div className="relative flex-1 flex items-center justify-center min-h-[280px]">
            <img
              key={activeImage}
              src={gallery[activeImage]}
              alt={product.name}
              className="w-full max-h-[420px] object-contain rounded-4xl animate-fade-in"
            />
            {gallery.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => setActiveImage((i) => (i - 1 + gallery.length) % gallery.length)}
                  className="absolute left-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white border border-black/8 flex items-center justify-center shadow-sm hover:bg-cream transition-colors"
                  aria-label="Previous image"
                >
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M10 3L5 8l5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveImage((i) => (i + 1) % gallery.length)}
                  className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white border border-black/8 flex items-center justify-center shadow-sm hover:bg-cream transition-colors"
                  aria-label="Next image"
                >
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M6 3l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </button>
              </>
            )}
          </div>

          {/* Thumbnails */}
          {gallery.length > 1 && (
            <div className="mt-5 flex gap-2.5 justify-center">
              {gallery.map((g, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setActiveImage(i)}
                  className={`h-14 w-14 overflow-hidden rounded-xl border-2 transition-all ${
                    i === activeImage ? "border-forest" : "border-transparent opacity-60 hover:opacity-100"
                  }`}
                  aria-label={`Image ${i + 1}`}
                >
                  <img src={g} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Details */}
        <div className="p-6 md:p-10 flex flex-col">
          {product.badge && (
            <span className="text-[11px] font-semibold uppercase tracking-wider text-clay mb-2">
              {product.badge}
            </span>
          )}
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-ink">
            {product.name}
          </h2>
          <p className="mt-2 text-black/50 text-sm leading-relaxed">{product.tagline}</p>
          <p className="mt-4 text-ink text-sm">
            From {formatINR(product.price)}{" "}
            <span className="text-black/40">or {formatINR(product.monthly)}/mo. for 12 mo.*</span>
          </p>

          {/* Finish */}
          <div className="mt-6">
            <p className="text-xs font-medium text-black/50 mb-3">Finish</p>
            <div className="grid grid-cols-2 gap-2">
              {product.colors.map((c) => (
                <button
                  key={c.name}
                  type="button"
                  onClick={() => setColor(c.name)}
                  className={`flex items-center gap-3 rounded-xl border px-3 py-3 text-left transition-all ${
                    color === c.name ? "border-forest bg-forest/[0.04]" : "border-black/10 hover:border-black/25"
                  }`}
                >
                  <span className="w-5 h-5 rounded-full border border-black/10 shrink-0" style={{ backgroundColor: c.hex }} />
                  <span className="text-sm text-ink">{c.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Quantity + add */}
          <div className="mt-6 flex items-center gap-3">
            <div className="inline-flex items-center rounded-full border border-black/15 bg-white overflow-hidden">
              <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} className="w-10 h-11 text-lg hover:bg-black/5 transition-colors" aria-label="Decrease quantity">−</button>
              <span className="w-10 text-center text-sm font-medium">{qty}</span>
              <button type="button" onClick={() => setQty((q) => Math.min(99, q + 1))} className="w-10 h-11 text-lg hover:bg-black/5 transition-colors" aria-label="Increase quantity">+</button>
            </div>
            <button
              type="button"
              onClick={() => {
                addToCart(product, { color, quantity: qty, openDrawer: true });
                onClose();
              }}
              className="flex-1 h-11 rounded-full bg-forest text-white text-sm font-medium hover:bg-forest-600 transition-all hover:shadow-glow active:scale-[0.98]"
            >
              Add {qty > 1 ? `${qty} ` : ""}to bag · {formatINR(product.price * qty)}
            </button>
          </div>

          {/* Features */}
          <ul className="mt-8 space-y-5">
            {product.features.map((f, i) => (
              <li key={f.title} className="flex gap-3">
                <span className="mt-0.5 w-8 h-8 rounded-full bg-forest/[0.06] flex items-center justify-center shrink-0">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#002A25" strokeWidth="1.6">
                    <path d={featureIcons[i % featureIcons.length]} />
                  </svg>
                </span>
                <div>
                  <p className="text-sm font-medium text-ink">{f.title}</p>
                  <p className="text-sm text-black/45 leading-relaxed">{f.desc}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
