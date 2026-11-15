import { useState } from "react";
import { useCart, formatINR } from "../context/CartContext.jsx";

export default function ProductCard({ product, onQuickLook }) {
  const { addToCart } = useCart();
  const [hover, setHover] = useState(false);
  const [added, setAdded] = useState(false);

  const gallery = product.gallery?.length ? product.gallery : [product.image];
  const altImage = gallery[1] || gallery[0];

  const handleAdd = (e) => {
    e.stopPropagation();
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1400);
  };

  return (
    <article
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      className="group flex flex-col overflow-hidden rounded-4xl bg-cream-50 shadow-soft transition-all duration-500 ease-spring hover:shadow-lift hover:-translate-y-1"
    >
      {/* Media */}
      <button
        type="button"
        onClick={() => onQuickLook(product)}
        className="relative block aspect-square overflow-hidden bg-white"
        aria-label={`Quick look at ${product.name}`}
      >
        <img
          src={gallery[0]}
          alt={product.name}
          loading="lazy"
          className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ease-spring ${
            hover ? "opacity-0 scale-105" : "opacity-100 scale-100"
          }`}
        />
        <img
          src={altImage}
          alt=""
          aria-hidden
          loading="lazy"
          className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ease-spring ${
            hover ? "opacity-100 scale-100" : "opacity-0 scale-105"
          }`}
        />

        {product.badge && (
          <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-forest backdrop-blur">
            {product.badge}
          </span>
        )}

        {/* Quick look hint */}
        <span
          className={`absolute inset-x-3 bottom-3 rounded-full bg-ink/80 py-2 text-center text-xs font-medium text-white backdrop-blur transition-all duration-300 ${
            hover ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
          }`}
        >
          Quick look
        </span>
      </button>

      {/* Body */}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-base font-semibold tracking-tight text-ink">
            {product.name}
          </h3>
          <div className="flex -space-x-1 shrink-0 pt-1">
            {product.colors.slice(0, 3).map((c) => (
              <span
                key={c.name}
                className="h-3 w-3 rounded-full border border-white shadow-sm"
                style={{ backgroundColor: c.hex }}
                title={c.name}
              />
            ))}
          </div>
        </div>

        <p className="mt-1 text-sm text-black/45 leading-snug line-clamp-2">
          {product.tagline}
        </p>

        <div className="mt-auto pt-4">
          <p className="text-sm text-ink">
            <span className="font-semibold">{formatINR(product.price)}</span>
            <span className="text-black/35"> · {formatINR(product.monthly)}/mo*</span>
          </p>

          <div className="mt-3 flex items-center gap-2">
            <button
              type="button"
              onClick={() => onQuickLook(product)}
              className="flex-1 rounded-full border border-black/10 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-black/[0.04]"
            >
              Details
            </button>
            <button
              type="button"
              onClick={handleAdd}
              className={`flex-1 rounded-full py-2.5 text-sm font-medium text-white transition-all active:scale-95 ${
                added ? "bg-forest-500" : "bg-forest hover:bg-forest-600"
              }`}
            >
              {added ? "Added ✓" : "Add"}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
