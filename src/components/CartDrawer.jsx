import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { products } from "../data/products.js";
import { useCart, formatINR, FREE_GIFT_THRESHOLD } from "../context/CartContext.jsx";
import { paymentReady } from "../lib/pay.js";
import Checkout, { OrderDone, OrderSent } from "./Checkout.jsx";
import Quantity from "./Quantity.jsx";
import { Close, WhatsApp } from "./Icons.jsx";

// Billing-app listings have no finish to choose.
const finish = (i) => (i.color && i.color !== "Default" ? ` (${i.color})` : "");

export default function CartDrawer() {
  const { items, isOpen, openCart, closeCart, removeFromCart, updateQuantity, clearCart, subtotal } = useCart();
  const [step, setStep] = useState("bag"); // bag, details, sent or done
  const [via, setVia] = useState("whatsapp"); // or "pay"
  const [customer, setCustomer] = useState({});
  const [result, setResult] = useState(null);
  const [canPay, setCanPay] = useState(false);

  useEffect(() => {
    if (isOpen) paymentReady().then(setCanPay);
    else setStep("bag");
  }, [isOpen]);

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

  const remaining = Math.max(0, FREE_GIFT_THRESHOLD - subtotal);
  const askAddress = (how) => { setVia(how); setStep("details"); };

  return (
    <div className="fixed inset-0 z-[80]" role="dialog" aria-modal="true" aria-label="Your bag">
      <button type="button" aria-label="Close bag" className="absolute inset-0 animate-fade-in bg-ink/30" onClick={closeCart} />
      <aside className="absolute bottom-2 right-2 top-2 flex w-[calc(100%-16px)] max-w-[440px] animate-slide-in flex-col overflow-hidden rounded-media bg-white shadow-drawer">
        <div className="flex items-center justify-between py-4 pl-6 pr-4">
          <h2 className="title-md">{step === "bag" ? "Your bag" : step === "details" ? "Delivery" : "Your order"}</h2>
          <button type="button" onClick={closeCart} autoFocus className="grid h-11 w-11 place-items-center rounded-lg transition-colors hover:bg-stage" aria-label="Close"><Close /></button>
        </div>

        {step === "sent" ? (
          <OrderSent url={result.url} onBack={() => setStep("bag")} onEmpty={() => { clearCart(); setStep("bag"); }} />
        ) : step === "done" ? (
          <OrderDone result={result} onClose={closeCart} />
        ) : items.length > 0 && step === "details" ? (
          <Checkout
            via={via}
            customer={customer}
            setCustomer={setCustomer}
            onBack={() => setStep("bag")}
            onDone={(r) => {
              setResult(r);
              if (r.status === "whatsapp") return setStep("sent");
              setStep("done");
              clearCart();
              openCart();
            }}
          />
        ) : items.length === 0 ? (
          <div className="flex flex-1 flex-col items-start justify-end p-6">
            <p className="title-lg">Nothing here yet.</p>
            <p className="mt-3 text-mute">Pick a plant, a kit or a miniature and it will wait for you here.</p>
            <Link to="/shop" onClick={closeCart} className="btn btn-primary mt-7 w-full">Browse the shop</Link>
          </div>
        ) : (
          <>
            <ul className="flex-1 overflow-y-auto px-6">
              {items.map((item) => {
                // Older saved bags hold outdated photos, so read the picture from the catalogue.
                const image = products.find((p) => p.id === item.id)?.image || item.image;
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
              <p className="text-sm text-mute">
                {remaining > 0
                  ? <>Add <span className="text-ink tnum">{formatINR(remaining)}</span> more for complimentary gift wrap and a care card.</>
                  : "Complimentary gift wrap and a care card are included."}
              </p>
              <div className="title-md mt-5 flex justify-between"><span>Subtotal</span><span className="tnum">{formatINR(subtotal)}</span></div>
              {canPay && <button type="button" onClick={() => askAddress("pay")} className="btn btn-primary mt-5 w-full">Check out</button>}
              <button type="button" onClick={() => askAddress("whatsapp")} className={`btn w-full ${canPay ? "mt-2 bg-stage" : "btn-primary mt-5"}`}><WhatsApp /> Order on WhatsApp</button>
              {!canPay && <p className="mt-3 text-center text-sm text-mute">Next, tell us where to deliver.</p>}
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
