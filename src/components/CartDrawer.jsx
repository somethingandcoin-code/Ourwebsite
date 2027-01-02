import { useEffect, useRef } from "react";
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
  const { items, isOpen, closeCart, removeFromCart, updateQuantity, subtotal, removed, undoRemove } = useCart();
  const box = useRef(null);

  useEffect(() => {
    if (!isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const from = document.activeElement; // the button that opened the bag gets focus back
    box.current.querySelector("button").focus();
    const onKey = (e) => {
      if (e.key === "Escape") return closeCart();
      if (e.key !== "Tab") return;
      // Tab goes round inside the bag and never to the page behind it
      const all = [...box.current.querySelectorAll("a[href], button:not(:disabled), input")];
      const edge = e.shiftKey ? all[0] : all.at(-1);
      if (document.activeElement !== edge && box.current.contains(document.activeElement)) return;
      e.preventDefault();
      (e.shiftKey ? all.at(-1) : all[0]).focus();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
      if (from?.isConnected) from.focus({ preventScroll: true });
    };
  }, [isOpen, closeCart]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[80]" role="dialog" aria-modal="true" aria-label="Your bag">
      <button type="button" tabIndex={-1} aria-label="Close bag" className="absolute inset-0 animate-fade-in bg-ink/30" onClick={closeCart} />
      <aside ref={box} className="absolute bottom-2 right-2 top-2 flex w-[calc(100%-16px)] max-w-[440px] animate-slide-in flex-col overflow-hidden rounded-media bg-white shadow-drawer">
        <div className="flex items-center justify-between py-4 pl-6 pr-4">
          <h2 className="title-md">Your bag</h2>
          <button type="button" onClick={closeCart} className="grid h-11 w-11 place-items-center rounded-lg transition-colors hover:bg-stage" aria-label="Close"><Close /></button>
        </div>
        <div role="status">
          {removed && (
            <p className="mx-6 mb-4 flex items-center justify-between gap-4 rounded-panel bg-stage pl-4 pr-1 text-[15px]">
              <span className="min-w-0 truncate">{removed.item.name} removed</span>
              <button type="button" onClick={undoRemove} className="h-11 shrink-0 rounded-lg px-3 font-medium underline underline-offset-4">Undo</button>
            </p>
          )}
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
