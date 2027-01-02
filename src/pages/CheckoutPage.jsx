import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Footer from "../components/Footer.jsx";
import { WhatsApp } from "../components/Icons.jsx";
import { FREE_GIFT_THRESHOLD, formatINR, useCart } from "../context/CartContext.jsx";
import { checkCustomer, orderMessage } from "../lib/customer.js";
import { deliveryFee, FREE_DELIVERY_FROM, inBengaluru } from "../lib/delivery.js";
import { layoutsIn } from "../lib/layouts.js";
import { whatsapp } from "../lib/links.js";
import { keepOrder } from "../lib/lastOrder.js";
import { pay, paymentReady } from "../lib/pay.js";
import { BagLine, Row } from "../components/OrderLines.jsx";

const GROUPS = [
  ["Your details", [
    { id: "name", label: "Full name", autoComplete: "name" },
    { id: "phone", label: "Mobile number", type: "tel", inputMode: "tel", autoComplete: "tel", half: true },
    { id: "email", label: "Email, for your receipt", type: "email", autoComplete: "email", optional: true, half: true },
  ]],
  ["Where it goes", [
    { id: "address", label: "Flat, building and street", autoComplete: "street-address" },
    { id: "pin", label: "PIN code", inputMode: "numeric", autoComplete: "postal-code", half: true },
    { id: "city", label: "City", autoComplete: "address-level2", half: true },
  ]],
  ["If it's a gift", [{ id: "note", label: "Gift message or note", autoComplete: "off", optional: true }]],
];

const SAVED = "sco_details_v1"; // this tab only, so a refresh doesn't empty the form
const saved = () => {
  try {
    return JSON.parse(sessionStorage.getItem(SAVED)) || {};
  } catch {
    return {};
  }
};

export default function CheckoutPage() {
  const { items, subtotal, setPrices, clearCart, openCart } = useCart();
  const [customer, setCustomer] = useState(saved);
  const [canPay, setCanPay] = useState(null); // null while we ask
  const [busy, setBusy] = useState(null);
  const [error, setError] = useState(null);
  const [fields, setFields] = useState({});
  const form = useRef(null);
  const go = useNavigate();

  useEffect(() => { paymentReady().then(setCanPay); }, []);
  useEffect(() => {
    try {
      sessionStorage.setItem(SAVED, JSON.stringify(customer));
    } catch { /* they type it again */ }
  }, [customer]);
  // Runs after the fields are enabled again, so the first one to fix can take focus.
  useEffect(() => {
    if (error) form.current?.querySelector('[aria-invalid="true"]')?.focus();
  }, [error]);

  if (!items.length && !busy) {
    return (
      <main>
        <section className="page-top section min-h-[80svh]">
          <div className="wrap">
            <h1 className="title-xl">Your bag is empty.</h1>
            <p className="lede mt-6">Pick a plant, a pot or a miniature, then come back here to pay.</p>
            <Link to="/shop" className="btn btn-primary mt-8">Browse the shop</Link>
          </div>
        </section>
        <Footer />
      </main>
    );
  }

  const fee = deliveryFee(customer.pin, subtotal);
  const total = subtotal + (fee ?? 0);
  const [layout] = layoutsIn(items);

  const change = (id, value) => {
    const next = { ...customer, [id]: value };
    if (id === "pin" && inBengaluru(value) && !customer.city) next.city = "Bengaluru";
    setCustomer(next);
    setFields({ ...fields, [id]: undefined, ...(next.city && { city: undefined }) });
  };

  const check = () => {
    const checked = checkCustomer(customer);
    setFields(checked.fields || {});
    setError(checked.fields ? { text: "Please check the highlighted details." } : null); // a new object each time, so focus moves again
    return checked.fields ? null : checked.customer;
  };

  const submit = async (e) => {
    e.preventDefault();
    const ready = !busy && canPay && check();
    if (!ready) return;
    setBusy("Opening payment");
    const result = await pay({ items, total, customer, layout, onPaid: () => setBusy("Confirming payment") });
    if (result.status === "paid" || result.status === "unconfirmed") {
      keepOrder({ ...result, items, delivery: fee, customer: ready });
      go("/order", { replace: true });
      clearCart();
      return;
    }
    setBusy(null);
    if (result.status === "closed") return setError({ text: "The payment wasn't finished. Nothing was charged, and your bag is still here." });
    if (result.prices) setPrices(result.prices);
    setError({ text: result.error });
    if (result.fields) setFields(result.fields);
  };

  const message = () => {
    const ready = check();
    if (ready) window.open(whatsapp(orderMessage(items, subtotal, ready, layoutsIn(items))), "_blank", "noopener");
  };

  return (
    <main>
      <section className="pb-[clamp(72px,9vw,144px)] pt-[112px] lg:pt-[136px]">
        <form ref={form} onSubmit={submit} noValidate className="wrap">
          <h1 className="title-lg">Checkout.</h1>
          <div className="mt-6 grid grid-cols-1 items-start gap-3 lg:mt-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-5">
            <div className="rounded-media bg-white p-5 sm:p-8">
              {GROUPS.map(([title, list]) => (
                <fieldset key={title} disabled={!!busy} className="mt-10 border-t border-line pt-8 first:mt-0 first:border-0 first:pt-0">
                  <legend className="title-md float-left mb-5 w-full">{title}</legend>
                  <div className="clear-left grid grid-cols-2 gap-x-3 gap-y-4">
                    {list.map(({ id, label, optional, half, ...input }) => (
                      <div key={id} className={half ? "col-span-2 sm:col-span-1" : "col-span-2"}>
                        <label htmlFor={`checkout-${id}`} className="flex justify-between text-sm text-mute">
                          {label}{optional && <span>Optional</span>}
                        </label>
                        <input
                          id={`checkout-${id}`}
                          name={id}
                          className="field mt-1.5"
                          value={customer[id] || ""}
                          onChange={(e) => change(id, e.target.value)}
                          maxLength={id === "address" || id === "note" ? 250 : 120}
                          aria-invalid={!!fields[id]}
                          aria-describedby={fields[id] ? `checkout-${id}-error` : undefined}
                          {...input}
                        />
                        {fields[id] && <p id={`checkout-${id}-error`} className="mt-1.5 text-sm text-[#A3341F]">{fields[id]}</p>}
                      </div>
                    ))}
                  </div>
                  {title === "Where it goes" && fee !== null && (
                    <p className="mt-4 animate-fade-in text-pretty text-[15px] text-mute" role="status">
                      {inBengaluru(customer.pin)
                        ? "We deliver this in Bengaluru, and message you to agree a time."
                        : "Outside Bengaluru, plants and sets go as a DIY kit, packed with a guide to planting them."}
                    </p>
                  )}
                </fieldset>
              ))}
            </div>

            <div className="rounded-media bg-white p-5 sm:p-8 lg:sticky lg:top-28">
              <div className="flex items-baseline justify-between">
                <h2 className="title-md">Your order</h2>
                <button type="button" onClick={openCart} disabled={!!busy} className="link text-[15px] text-mute">Change</button>
              </div>
              <ul className="scrollbar-hide mt-5 max-h-[min(38svh,360px)] overflow-y-auto">
                {items.map((item) => <BagLine key={item.key} item={item} />)}
              </ul>
              {layout && <p className="border-t border-line py-4 text-[15px] text-mute">Your arrangement goes with this order. <Link to={layout.slice(layout.indexOf("/make"))} className="link text-ink">See it</Link></p>}
              <dl className="border-t border-line pt-4">
                <Row label="Subtotal">{formatINR(subtotal)}</Row>
                <Row label="Delivery">{fee === null ? <span className="text-mute">Enter your PIN code</span> : fee ? formatINR(fee) : "Free"}</Row>
                {subtotal >= FREE_GIFT_THRESHOLD && <Row label="Gift wrap and care card">Free</Row>}
                <div className="title-md mt-3 flex justify-between border-t border-line pt-4"><dt>Total</dt><dd className="tnum">{formatINR(total)}</dd></div>
              </dl>
              {fee > 0 && <p className="mt-2 text-[15px] text-mute">Add <span className="text-ink tnum">{formatINR(FREE_DELIVERY_FROM - subtotal)}</span> more for free delivery.</p>}

              <p role="alert" className={error ? "mt-5 text-[15px] text-[#A3341F]" : ""}>{error?.text}</p>
              <button type="submit" disabled={!!busy || !canPay} className="btn btn-primary mt-6 w-full disabled:opacity-50">
                {busy ? `${busy}…` : <>Pay <span className="tnum">{formatINR(total)}</span></>}
              </button>
              {canPay === false ? (
                <div className="mt-4 rounded-panel bg-stage p-4 text-[15px]" role="status">
                  <p>Online payment isn't switched on yet.</p>
                  <button type="button" onClick={message} className="mt-1 flex min-h-11 items-center gap-2.5 text-left"><span className="shrink-0"><WhatsApp /></span><span className="link">Order on WhatsApp instead</span></button>
                </div>
              ) : (
                <p className="mt-3 text-center text-sm text-mute">UPI, cards and net banking. Secure payment by Razorpay.</p>
              )}
            </div>
          </div>
        </form>
      </section>
      <Footer />
    </main>
  );
}
