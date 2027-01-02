import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useCart, formatINR, FREE_GIFT_THRESHOLD } from "../context/CartContext.jsx";
import { FREE_DELIVERY_FROM } from "../lib/delivery.js";
import { finish, pictureOf } from "./OrderLines.jsx";
import Quantity from "./Quantity.jsx";
import { Close } from "./Icons.jsx";

/** The next thing a bigger bag gets you. */
function Next({ subtotal }) {
  const [from, what] = subtotal < FREE_GIFT_THRESHOLD ? [FREE_GIFT_THRESHOLD, "complimentary gift wrap and a care card"] : [FREE_DELIVERY_FROM, "free delivery"];
  if (subtotal >= from) return "Free delivery, gift wrap and a care card are included.";
  return <>Add <span className="text-ink tnum">{formatINR(from - subtotal)}</span> more for {what}.</>;
}

export default function CartDrawer() {
  const { items, isOpen, closeCart, removeFromCart, updateQuantity, subtotal } = useCart();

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

  return (
    <div className="fixed inset-0 z-[80]" role="dialog" aria-modal="true" aria-label="Your bag">
      <button type="button" aria-label="Close bag" className="absolute inset-0 animate-fade-in bg-ink/30" onClick={closeCart} />
      <aside className="absolute bottom-2 right-2 top-2 flex w-[calc(100%-16px)] max-w-[440px] animate-slide-in flex-col overflow-hidden rounded-media bg-white shadow-drawer">
        <div className="flex items-center justify-between py-4 pl-6 pr-4">
          <h2 className="title-md">Your bag</h2>
          <button type="button" onClick={closeCart} autoFocus className="grid h-11 w-11 place-items-center rounded-lg transition-colors hover:bg-stage" aria-label="Close"><Close /></button>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-start justify-end p-6">
            <p className="title-lg">Nothing here yet.</p>
            <p className="mt-3 text-mute">Pick a plant, a kit or a miniature and it will wait for you here.</p>
            <Link to="/shop" onClick={closeCart} className="btn btn-primary mt-7 w-full">Browse the shop</Link>
          </div>
        ) : (
          <>
            <ul className="flex-1 overflow-y-auto px-6">
              {items.map((item) => {
                const image = pictureOf(item);
                return (
                  <li key={item.key} className="flex gap-4 border-t border-line py-5">
                    <div className="h-24 w-24 shrink-0 rounded-panel bg-stage p-2.5">
                      {image && <img src={image} alt="" className="h-full w-full rounded-lg object-contain" />}
                    </div>
                    <div className="flex min-w-0 flex-1 flex-col justify-between">
                      <div className="flex justify-between gap-3 text-[15px]">
                        <div>
                          <p className="font-medium">{item.name}</p>
                          {finish(item) && <p className="text-mute">{item.color}</p>}
                        </div>
                        <p className="tnum">{formatINR(item.price * item.quantity)}</p>
                      </div>
                      <div className="flex items-center justify-between">
                        <Quantity value={item.quantity} onChange={(q) => updateQuantity(item.key, q)} className="-ml-3.5" />
                        <button type="button" onClick={() => removeFromCart(item.key)} className="link min-h-11 text-sm text-mute">Remove</button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
            <div className="border-t border-line p-6">
              <p className="text-sm text-mute"><Next subtotal={subtotal} /></p>
              <div className="title-md mt-5 flex justify-between"><span>Subtotal</span><span className="tnum">{formatINR(subtotal)}</span></div>
              <Link to="/checkout" onClick={closeCart} className="btn btn-primary mt-5 w-full">Check out</Link>
              <p className="mt-3 text-center text-sm text-mute">Delivery is worked out from your PIN code.</p>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
