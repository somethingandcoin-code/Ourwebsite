import { useCart, formatINR } from "../context/CartContext.jsx";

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

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[80]">
      <button
        type="button"
        aria-label="Close cart"
        className="absolute inset-0 bg-black/40 backdrop-blur-[2px]"
        onClick={closeCart}
      />

      <aside className="absolute right-0 top-0 h-full w-full max-w-md bg-[#F7F5F0] shadow-2xl flex flex-col animate-[slideIn_0.28s_ease-out]">
        <div className="flex items-center justify-between px-6 py-5 border-b border-black/8">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-black/40">Your bag</p>
            <h2 className="text-xl font-semibold text-[#111] mt-1">
              {items.length === 0 ? "Empty for now" : `${items.reduce((s, i) => s + i.quantity, 0)} item${items.reduce((s, i) => s + i.quantity, 0) === 1 ? "" : "s"}`}
            </h2>
          </div>
          <button
            type="button"
            onClick={closeCart}
            className="w-9 h-9 rounded-full border border-black/10 flex items-center justify-center hover:bg-black/5 transition-colors"
            aria-label="Close"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M1 1l12 12M13 1L1 13" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center px-6">
              <p className="text-black/50 text-sm leading-relaxed max-w-[220px]">
                Your bag is empty. Browse the collection and add something beautiful.
              </p>
              <button
                type="button"
                onClick={closeCart}
                className="mt-6 px-5 py-2.5 rounded-full bg-[#002A25] text-white text-sm font-medium hover:bg-[#003d35] transition-colors"
              >
                Continue shopping
              </button>
            </div>
          ) : (
            <ul className="space-y-5">
              {items.map((item) => (
                <li key={item.key} className="flex gap-4">
                  <div className="w-20 h-24 rounded-xl overflow-hidden bg-white shrink-0">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="font-medium text-[#111] text-sm">{item.name}</p>
                        <p className="text-xs text-black/40 mt-0.5">{item.color}</p>
                      </div>
                      <p className="text-sm font-medium text-[#111] whitespace-nowrap">
                        {formatINR(item.price * item.quantity)}
                      </p>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="inline-flex items-center rounded-full border border-black/10 overflow-hidden">
                        <button
                          type="button"
                          className="w-8 h-8 text-sm hover:bg-black/5"
                          onClick={() => updateQuantity(item.key, item.quantity - 1)}
                          aria-label="Decrease quantity"
                        >
                          −
                        </button>
                        <span className="w-8 text-center text-sm">{item.quantity}</span>
                        <button
                          type="button"
                          className="w-8 h-8 text-sm hover:bg-black/5"
                          onClick={() => updateQuantity(item.key, item.quantity + 1)}
                          aria-label="Increase quantity"
                        >
                          +
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.key)}
                        className="text-xs text-black/40 hover:text-black transition-colors"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-black/8 px-6 py-5 space-y-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-black/50">Subtotal</span>
              <span className="font-semibold text-[#111] text-lg">{formatINR(subtotal)}</span>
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
              className="flex items-center justify-center w-full py-3.5 rounded-full bg-[#002A25] text-white text-sm font-medium hover:bg-[#003d35] transition-colors"
            >
              Checkout on WhatsApp
            </a>
            <button
              type="button"
              onClick={clearCart}
              className="w-full text-xs text-black/40 hover:text-black transition-colors py-1"
            >
              Clear bag
            </button>
          </div>
        )}
      </aside>

      <style>{`
        @keyframes slideIn {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }
      `}</style>
    </div>
  );
}
