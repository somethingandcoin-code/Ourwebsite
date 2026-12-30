import { createHmac, timingSafeEqual } from "node:crypto";

const keys = () => ({ id: process.env.RAZORPAY_KEY_ID, secret: process.env.RAZORPAY_KEY_SECRET });

export const keyId = () => keys().id;
export const isTest = () => keys().id.startsWith("rzp_test_");

/** Payment needs the keys, the stock database to know what to charge, and billing to record the sale. */
export const isReady = () =>
  Boolean(
    keys().id && keys().secret && process.env.VITE_SUPABASE_URL && process.env.VITE_SUPABASE_ANON_KEY &&
      process.env.BILLING_ORDERS_SECRET && process.env.RAZORPAY_WEBHOOK_SECRET
  );

export async function razorpay(path, body) {
  const { id, secret } = keys();
  const res = await fetch(`https://api.razorpay.com/v1${path}`, {
    method: body ? "POST" : "GET",
    headers: {
      Authorization: `Basic ${Buffer.from(`${id}:${secret}`).toString("base64")}`,
      ...(body && { "Content-Type": "application/json" }),
    },
    body: body && JSON.stringify(body),
    signal: AbortSignal.timeout(15000),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(`Razorpay ${path.split("/")[1]}: ${res.status} ${data.error?.description || ""}`);
  return data;
}

function signed(secret, text, signature) {
  const expected = createHmac("sha256", secret).update(text).digest();
  const given = Buffer.from(String(signature), "hex");
  return given.length === expected.length && timingSafeEqual(given, expected);
}

/** True only when Razorpay itself signed this order and payment together. */
export const signatureMatches = (orderId, paymentId, signature) => signed(keys().secret, `${orderId}|${paymentId}`, signature);

/** True only when Razorpay sent this notification. Needs the body exactly as it arrived. */
export const webhookMatches = (rawBody, signature) => signed(process.env.RAZORPAY_WEBHOOK_SECRET, rawBody, signature);
