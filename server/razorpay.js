import { createHmac, timingSafeEqual } from "node:crypto";

const keys = () => ({ id: process.env.RAZORPAY_KEY_ID, secret: process.env.RAZORPAY_KEY_SECRET });

export const keyId = () => keys().id;
/** Payment needs the keys, and the stock database to know what to charge. */
export const isReady = () =>
  Boolean(keys().id && keys().secret && process.env.VITE_SUPABASE_URL && process.env.VITE_SUPABASE_ANON_KEY);

export async function razorpay(path, body) {
  const { id, secret } = keys();
  const res = await fetch(`https://api.razorpay.com/v1${path}`, {
    method: body ? "POST" : "GET",
    headers: {
      Authorization: `Basic ${Buffer.from(`${id}:${secret}`).toString("base64")}`,
      ...(body && { "Content-Type": "application/json" }),
    },
    body: body && JSON.stringify(body),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(`Razorpay ${path.split("/")[1]}: ${res.status} ${data.error?.description || ""}`);
  return data;
}

/** True only when Razorpay itself signed this order and payment together. */
export function signatureMatches(orderId, paymentId, signature) {
  const expected = createHmac("sha256", keys().secret).update(`${orderId}|${paymentId}`).digest();
  const given = Buffer.from(String(signature), "hex");
  return given.length === expected.length && timingSafeEqual(given, expected);
}
