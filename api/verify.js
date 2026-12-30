import { recordOrder } from "../server/billing.js";
import { isReady, razorpay, signatureMatches } from "../server/razorpay.js";

/** Confirms a finished payment. The signature is the proof; the capture is a safety net. */
export async function POST(request) {
  const body = await request.json().catch(() => ({}));
  const { razorpay_order_id: orderId, razorpay_payment_id: paymentId, razorpay_signature: signature } = body || {};
  const wellFormed = /^order_\w+$/.test(orderId) && /^pay_\w+$/.test(paymentId);
  if (!isReady() || !wellFormed || !signatureMatches(orderId, paymentId, signature)) {
    return Response.json({ paid: false }, { status: 400 });
  }
  try {
    const payment = await razorpay(`/payments/${paymentId}`);
    // Orders are set to capture on their own. If this one is still waiting, collect it now.
    if (payment.status === "authorized") {
      await razorpay(`/payments/${paymentId}/capture`, { amount: payment.amount, currency: payment.currency });
    }
  } catch (err) {
    console.error("verify", err.message); // still paid: Razorpay captures it by itself
  }
  try {
    await recordOrder(await razorpay(`/orders/${orderId}`), paymentId);
  } catch (err) {
    console.error("billing", orderId, err.message); // api/webhook records it when Razorpay notifies us
  }
  return Response.json({ paid: true });
}
