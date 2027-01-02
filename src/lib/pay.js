const post = async (path, body) => {
  const res = await fetch(path, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
  return { ok: res.ok, ...(await res.json()) };
};

let script;
/** Razorpay's own payment window. It has to come from their server, and only when it's needed. */
function loadRazorpay() {
  if (window.Razorpay) return Promise.resolve();
  script ||= new Promise((resolve, reject) => {
    const el = document.createElement("script");
    el.src = "https://checkout.razorpay.com/v1/checkout.js";
    el.onload = resolve;
    el.onerror = () => { script = null; el.remove(); reject(new Error("offline")); };
    document.head.append(el);
  });
  return script;
}

export const paymentReady = () => fetch("/api/checkout").then((r) => r.json()).then((r) => r.ready === true).catch(() => false);

const wait = (ms) => new Promise((r) => setTimeout(r, ms));

async function confirmPayment(response) {
  for (const pause of [0, 1500, 4000]) {
    await wait(pause);
    try {
      return (await post("/api/verify", response)).paid === true;
    } catch { /* connection dropped: try again */ }
  }
  return false;
}

// Trying again with the same bag reuses the same order, so one order can never be paid twice.
let last = { key: null, order: null };

/**
 * Runs one payment. Resolves with:
 *   { status: "paid" | "unconfirmed", number, amount, paymentId }
 *   { status: "closed" }                        the customer closed the window
 *   { status: "error", error, fields, prices }  nothing was charged
 */
export async function pay({ items, total, customer, layout, onPaid }) {
  const body = { items: items.map(({ id, color, quantity }) => ({ id, color, quantity })), total, customer, layout: layout?.split("?")[1] };
  const key = JSON.stringify(body);
  let order = last.key === key ? last.order : null;
  try {
    const [created] = await Promise.all([order || post("/api/checkout", body), loadRazorpay()]);
    if (created.error) return { status: "error", ...created };
    order = created;
    last = { key, order };
  } catch {
    return { status: "error", error: "We couldn't reach the payment page. Check your connection and try again." };
  }

  return new Promise((resolve) => {
    let paid = false;
    new window.Razorpay({
      key: order.key,
      order_id: order.orderId,
      amount: order.amount,
      currency: "INR",
      name: "Something & Co",
      description: `Order ${order.number}`,
      prefill: { name: customer.name, email: customer.email, contact: `+91${customer.phone.replace(/\D/g, "").slice(-10)}` },
      theme: { color: "#002A25" },
      modal: { ondismiss: () => !paid && resolve({ status: "closed" }) },
      handler: async (response) => {
        paid = true;
        last = { key: null, order: null };
        onPaid();
        const ok = await confirmPayment(response);
        resolve({ status: ok ? "paid" : "unconfirmed", number: order.number, amount: order.amount / 100, paymentId: response.razorpay_payment_id });
      },
    }).open();
  });
}
