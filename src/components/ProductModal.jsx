import { useEffect, useState } from "react";
import { useCart, formatINR } from "../context/CartContext.jsx";

const featureIcons = [
  // leaf
  "M12 3c-2.5 4-6 6.5-6 10a6 6 0 0012 0c0-3.5-3.5-6-6-10z",
  // droplet
  "M12 3s6 6.5 6 11a6 6 0 11-12 0c0-4.5 6-11 6-11z",
  // spark
  "M12 2l1.2 6.3L19 12l-5.8 3.7L12 22l-1.2-6.3L5 12l5.8-3.7L12 2z",
  // gift
  "M4 9h16v11H4V9zm4-4h8l2 4H6l2-4zm4 0V3",
];

export default function ProductModal({ product, onClose }) {
  const { addToCart } = useCart();
  const [activeImage, setActiveImage] = useState(0);
  const [color, setColor] = useState(product?.colors?.[0]?.name || "");

  useEffect(() => {
    if (!product) return;
    setActiveImage(0);
    setColor(product.colors?.[0]?.name || "");
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [product]);

  if (!product) return null;

  const gallery = product.gallery?.length ? product.gallery : [product.image];

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 md:p-8">
      <button
        type="button"
        aria-label="Close product"
        className="absolute inset-0 bg-black/45 backdrop-blur-[2px]"
        onClick={onClose}
      />

      <div className="relative w-full max-w-5xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white shadow-2xl grid md:grid-cols-2">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-[#F7F5F0] border border-black/8 flex items-center justify-center hover:bg-black/5 transition-colors"
          aria-label="Close"
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M1 1l12 12M13 1L1 13" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        </button>

        {/* Media */}
        <div className="bg-[#F7F5F0] p-6 md:p-10 flex flex-col">
          <div className="relative flex-1 flex items-center justify-center min-h-[280px]">
            <img
              src={gallery[activeImage]}
              alt={product.name}
              className="w-full max-h-[420px] object-contain rounded-2xl"
            />
            {gallery.length > 1 && (
              <button
                type="button"
                onClick={() => setActiveImage((i) => (i + 1) % gallery.length)}
                className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white border border-black/8 flex items-center justify-center shadow-sm hover:bg-[#F7F5F0] transition-colors"
                aria-label="Next image"
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M6 3l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            )}
          </div>

          <div className="mt-6 flex items-center justify-between gap-4">
            <div className="flex gap-1.5">
              {gallery.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setActiveImage(i)}
                  className={`h-1.5 rounded-full transition-all ${
                    i === activeImage ? "w-5 bg-[#002A25]" : "w-1.5 bg-black/20"
                  }`}
                  aria-label={`Image ${i + 1}`}
                />
              ))}
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs text-black/40">
                Available in {product.colors.length} finishes
              </span>
              <div className="flex -space-x-1">
                {product.colors.map((c) => (
                  <span
                    key={c.name}
                    className="w-4 h-4 rounded-full border border-white shadow-sm"
                    style={{ backgroundColor: c.hex }}
                    title={c.name}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Details */}
        <div className="p-6 md:p-10 flex flex-col">
          {product.badge && (
            <span className="text-[11px] font-semibold uppercase tracking-wider text-[#C45C26] mb-2">
              {product.badge}
            </span>
          )}
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-[#111]">
            {product.name}
          </h2>
          <p className="mt-2 text-black/50 text-sm leading-relaxed">{product.tagline}</p>
          <p className="mt-4 text-[#111] text-sm">
            From {formatINR(product.price)}{" "}
            <span className="text-black/40">
              or {formatINR(product.monthly)}/mo. for 12 mo.*
            </span>
          </p>

          <div className="mt-6">
            <p className="text-xs font-medium text-black/50 mb-3">Finish</p>
            <div className="grid grid-cols-2 gap-2">
              {product.colors.map((c) => (
                <button
                  key={c.name}
                  type="button"
                  onClick={() => setColor(c.name)}
                  className={`flex items-center gap-3 rounded-xl border px-3 py-3 text-left transition-colors ${
                    color === c.name
                      ? "border-[#002A25] bg-[#002A25]/[0.03]"
                      : "border-black/10 hover:border-black/25"
                  }`}
                >
                  <span
                    className="w-5 h-5 rounded-full border border-black/10 shrink-0"
                    style={{ backgroundColor: c.hex }}
                  />
                  <span className="text-sm text-[#111]">{c.name}</span>
                </button>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              addToCart(product, { color });
              onClose();
            }}
            className="mt-6 w-full py-3.5 rounded-full bg-[#002A25] text-white text-sm font-medium hover:bg-[#003d35] transition-colors"
          >
            Add to Cart
          </button>

          <ul className="mt-8 space-y-5">
            {product.features.map((f, i) => (
              <li key={f.title} className="flex gap-3">
                <span className="mt-0.5 w-8 h-8 rounded-full bg-[#F7F5F0] flex items-center justify-center shrink-0">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#002A25" strokeWidth="1.6">
                    <path d={featureIcons[i % featureIcons.length]} />
                  </svg>
                </span>
                <div>
                  <p className="text-sm font-medium text-[#111]">{f.title}</p>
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
