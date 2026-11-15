import { useEffect } from "react";
import { useCart, formatINR, FREE_GIFT_THRESHOLD } from "../context/CartContext.jsx";

export default function CartDrawer() {
  const {
    items,
    isOpen,
    closeCart,
    removeFromCart,
    updateQuantity,
    subtotal,
    clearCart,
  } = useCart();

  useEffect(() => {
    if (!isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => e.key === "Escape" && closeCart();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, closeCart]);

  if (!isOpen) return null;

  const totalQty = items.reduce((s, i) => s + i.quantity, 0);
  const remaining = Math.max(0, FREE_GIFT_THRESHOLD - subtotal);
  const progress = Math.min(100, (subtotal / FREE_GIFT_THRESHOLD) * 100);

  return (
    <div className="fixed inset-0 z-[80]">
      <button
        type="button"
        aria-label="Close cart"
        className="absolute inset-0 bg-ink/50 backdrop-blur-[3px] animate-fade-in"
        onClick={closeCart}
      />

      <aside className="absolute right-0 top-0 h-full w-full max-w-md bg-cream shadow-2xl flex flex-col animate-slide-in-right">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-black/8">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-black/40">Your bag</p>
            <h2 className="text-xl font-semibold text-ink mt-1">
              {items.length === 0 ? "Empty for now" : `${totalQty} item${totalQty === 1 ? "" : "s"}`}
            </h2>
          </div>
          <button
            type="button"
            onClick={closeCart}
            className="w-9 h-9 rounded-full border border-black/10 flex items-center justify-center hover:bg-black/5 transition-colors"
            aria-label="Close"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M1 1l12 12M13 1L1 13" stroke="currentColor" strokeWidth="1.5" /></svg>
          </button>
        </div>

        {/* Free-gift progress */}
        {items.length > 0 && (
          <div className="px-6 pt-4">
            <p className="text-xs text-black/50 mb-2">
              {remaining > 0 ? (
                <>
                  Add <span className="font-semibold text-forest">{formatINR(remaining)}</span> more
                  for complimentary gift wrap &amp; a care card.
                </>
              ) : (
                <span className="font-medium text-forest">✓ Free gift wrap &amp; care card unlocked!</span>
              )}
            </p>
            <div className="h-1.5 w-full rounded-full bg-black/8 overflow-hidden">
              <div
                className="h-full rounded-full bg-forest transition-all duration-500 ease-spring"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        )}

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center px-6">
              <div className="w-16 h-16 rounded-full bg-forest/[0.06] flex items-center justify-center mb-5">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#002A25" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6 7h15l-1.4 8.2a2 2 0 01-2 1.8H9a2 2 0 01-2-1.7L5 3H2" />
                </svg>
              </div>
              <p className="text-black/50 text-sm leading-relaxed max-w-[220px]">
                Your bag is empty. Browse the collection and add something beautiful.
              </p>
              <button
                type="button"
                onClick={closeCart}
                className="mt-6 px-5 py-2.5 rounded-full bg-forest text-white text-sm font-medium hover:bg-forest-600 transition-colors"
              >
                Continue shopping
              </button>
            </div>
          ) : (
            <ul className="space-y-5">
              {items.map((item) => (
                <li key={item.key} className="flex gap-4">
                  <div className="w-20 h-24 rounded-2xl overflow-hidden bg-white shrink-0">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="font-medium text-ink text-sm">{item.name}</p>
                        <p className="text-xs text-black/40 mt-0.5">{item.color}</p>
                      </div>
                      <p className="text-sm font-medium text-ink whitespace-nowrap">
                        {formatINR(item.price * item.quantity)}
                      </p>
                    </div>
                    <div className="mt-3 flex items-center justify-between">
                      <div className="inline-flex items-center rounded-full border border-black/10 bg-white overflow-hidden">
                        <button type="button" className="w-8 h-8 text-sm hover:bg-black/5 transition-colors" onClick={() => updateQuantity(item.key, item.quantity - 1)} aria-label="Decrease quantity">−</button>
                        <span className="w-8 text-center text-sm">{item.quantity}</span>
                        <button type="button" className="w-8 h-8 text-sm hover:bg-black/5 transition-colors" onClick={() => updateQuantity(item.key, item.quantity + 1)} aria-label="Increase quantity">+</button>
                      </div>
                      <button type="button" onClick={() => removeFromCart(item.key)} className="text-xs text-black/40 hover:text-clay transition-colors">
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-black/8 px-6 py-5 space-y-4 bg-cream-50">
            <div className="flex items-center justify-between text-sm">
              <span className="text-black/50">Subtotal</span>
              <span className="font-semibold text-ink text-lg">{formatINR(subtotal)}</span>
            </div>
            <p className="text-xs text-black/40 leading-relaxed">
              Checkout opens on WhatsApp — we'll confirm availability and delivery in Bengaluru.
            </p>
            <a
              href={`https://wa.me/916360212713?text=${encodeURIComponent(
                `Hi Something & Co! I'd like to order:\n${items
                  .map((i) => `• ${i.name} (${i.color}) × ${i.quantity}`)
                  .join("\n")}\n\nSubtotal: ${formatINR(subtotal)}`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full py-3.5 rounded-full bg-forest text-white text-sm font-medium hover:bg-forest-600 transition-all hover:shadow-glow"
            >
              <svg viewBox="0 0 24 24" className="w-4 h-4 fill-white">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51l-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487 2.981 1.287 2.981.858 3.518.806.537-.052 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
              </svg>
              Checkout on WhatsApp
            </a>
            <button type="button" onClick={clearCart} className="w-full text-xs text-black/40 hover:text-clay transition-colors py-1">
              Clear bag
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
