import { useEffect, useRef, useState } from "react";
import { useCart, formatINR } from "../context/CartContext.jsx";
import { pay } from "../lib/pay.js";
import { whatsapp } from "../lib/links.js";
import { Left, WhatsApp } from "./Icons.jsx";

const FIELDS = [
  { id: "name", label: "Full name", autoComplete: "name" },
  { id: "phone", label: "Mobile number", type: "tel", inputMode: "tel", autoComplete: "tel" },
  { id: "email", label: "Email, for your receipt", type: "email", autoComplete: "email", optional: true },
  { id: "address", label: "Address", autoComplete: "street-address" },
  { id: "city", label: "City", autoComplete: "address-level2", half: true },
  { id: "pin", label: "PIN code", inputMode: "numeric", autoComplete: "postal-code", half: true },
  { id: "note", label: "Gift message or note", autoComplete: "off", optional: true },
];

/** Delivery details, then Razorpay's window. */
export default function Checkout({ customer, setCustomer, onBack, onDone }) {
  const { items, subtotal, setPrices } = useCart();
  const [busy, setBusy] = useState(null);
  const [error, setError] = useState(null);
  const [fields, setFields] = useState({});
  const form = useRef(null);

  // Runs after the fields are enabled again, so the first one to fix can take focus.
  useEffect(() => {
    if (error) form.current.querySelector('[aria-invalid="true"]')?.focus();
  }, [error]);

  const submit = async (e) => {
    e.preventDefault();
    if (busy) return;
    setBusy("Opening payment");
    setError(null);
    setFields({});
    const result = await pay({ items, total: subtotal, customer, onPaid: () => setBusy("Confirming payment") });
    setBusy(null);
    if (result.status === "paid" || result.status === "unconfirmed") return onDone(result);
    if (result.status === "closed") return setError("The payment wasn't finished. Your bag is still here.");
    if (result.prices) setPrices(result.prices);
    setError(result.error);
    if (result.fields) setFields(result.fields);
  };

  return (
    <form ref={form} onSubmit={submit} noValidate className="flex min-h-0 flex-1 flex-col">
      <div className="flex-1 overflow-y-auto px-6 pb-6">
        <button type="button" onClick={onBack} disabled={!!busy} className="-ml-1 inline-flex min-h-11 items-center gap-1.5 text-sm text-mute transition-colors hover:text-ink">
          <Left /> Back to your bag
        </button>
        <div className="mt-2 grid grid-cols-2 gap-x-3 gap-y-4">
          {FIELDS.map(({ id, label, optional, half, ...input }) => (
            <div key={id} className={half ? "" : "col-span-2"}>
              <label htmlFor={`checkout-${id}`} className="flex justify-between text-sm text-mute">
                {label}{optional && <span>Optional</span>}
              </label>
              <input
                id={`checkout-${id}`}
                name={id}
                className="field mt-1.5"
                value={customer[id] || ""}
                onChange={(e) => {
                  setCustomer({ ...customer, [id]: e.target.value });
                  if (fields[id]) setFields({ ...fields, [id]: undefined });
                }}
                maxLength={id === "address" || id === "note" ? 250 : 120}
                aria-invalid={!!fields[id]}
                aria-describedby={fields[id] ? `checkout-${id}-error` : undefined}
                disabled={!!busy}
                {...input}
              />
              {fields[id] && <p id={`checkout-${id}-error`} className="mt-1.5 text-sm text-[#A3341F]">{fields[id]}</p>}
            </div>
          ))}
        </div>
      </div>
      <div className="border-t border-line p-6">
        <p role="alert" className={error ? "mb-4 text-sm text-[#A3341F]" : ""}>{error}</p>
        <button type="submit" disabled={!!busy} className="btn btn-primary w-full disabled:opacity-60">
          {busy ? `${busy}…` : <>Pay <span className="tnum">{formatINR(subtotal)}</span></>}
        </button>
        <p className="mt-3 text-center text-sm text-mute">Secure payment by Razorpay. Delivery is arranged and charged separately.</p>
      </div>
    </form>
  );
}

export function OrderDone({ result, onClose }) {
  const paid = result.status === "paid";
  return (
    <div className="flex flex-1 animate-rise flex-col justify-end p-6" role="status">
      <p className="title-lg">{paid ? "Thank you." : "One moment."}</p>
      <p className="mt-3 text-mute">
        {paid
          ? "Your payment is in. Message us to arrange delivery."
          : "Your payment was sent, but we couldn't confirm it here. Please don't pay again. Message us and we'll check it."}
      </p>
      <dl className="mt-7 grid grid-cols-[88px_1fr] gap-y-2 text-[15px]">
        <dt className="text-mute">Order</dt><dd className="font-medium">{result.number}</dd>
        <dt className="text-mute">{paid ? "Paid" : "Amount"}</dt><dd className="tnum">{formatINR(result.amount)}</dd>
        <dt className="text-mute">Payment</dt><dd className="break-all">{result.paymentId}</dd>
      </dl>
      <a
        href={whatsapp(paid
          ? `Hi Something & Co! I've just paid for order ${result.number}. When can you deliver it?`
          : `Hi Something & Co! Please check my payment ${result.paymentId} for order ${result.number}.`)}
        target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-7 w-full"
      >
        <WhatsApp /> {paid ? "Arrange delivery" : "Check my payment"}
      </a>
      <button type="button" onClick={onClose} className="btn mt-2 w-full">{paid ? "Keep browsing" : "Close"}</button>
    </div>
  );
}
