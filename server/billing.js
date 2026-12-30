import { readOrder } from "./order.js";
import { isTest } from "./razorpay.js";

/**
 * Sends a paid Razorpay order to the billing app, which makes the bill and reduces stock.
 * Safe to call twice: billing keeps one bill per Razorpay order.
 */
export async function recordOrder(paid, paymentId) {
  if (paid.status !== "paid") return null; // not collected yet: Razorpay notifies api/webhook when it is
  const order = readOrder(paid, paymentId);
  if (!order) return null;

  const base = (process.env.BILLING_URL || "https://admin.somethingandco.in").replace(/\/$/, "");
  const res = await fetch(`${base}/api/website-orders`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${process.env.BILLING_ORDERS_SECRET}` },
    body: JSON.stringify({ ...order, test: isTest() }),
    redirect: "error",
    signal: AbortSignal.timeout(10000),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(`Billing answered ${res.status} ${data.error || ""}`);
  return data;
}
