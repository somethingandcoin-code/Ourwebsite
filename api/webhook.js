import { recordOrder } from "../server/billing.js";
import { isReady, webhookMatches } from "../server/razorpay.js";

/**
 * Razorpay calls this itself after a payment, so an order is recorded even if the customer
 * closed the page. Any answer but 2xx, or none within 5 seconds, makes Razorpay try again
 * for the next 24 hours.
 */
export async function POST(request) {
  if (!isReady()) return Response.json({ error: "Not set up" }, { status: 503 });
  const raw = await request.text();
  if (!webhookMatches(raw, request.headers.get("x-razorpay-signature"))) {
    return Response.json({ error: "Not from Razorpay" }, { status: 400 });
  }
  const { event, payload } = JSON.parse(raw);
  if (event !== "order.paid") return Response.json({ ignored: event });
  try {
    await recordOrder(payload.order.entity, payload.payment?.entity.id);
    return Response.json({ ok: true });
  } catch (err) {
    console.error("webhook", payload?.order?.entity?.id, err.message);
    return Response.json({ error: "Not recorded yet" }, { status: 500 });
  }
}
