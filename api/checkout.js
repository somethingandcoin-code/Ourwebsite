import { randomInt } from "node:crypto";
import { loadStock, OrderError, orderNotes, priceLines, readCustomer, readDelivery, readLayout } from "../server/order.js";
import { isReady, keyId, razorpay } from "../server/razorpay.js";

const LETTERS = "23456789ABCDEFGHJKLMNPQRSTUVWXYZ"; // no 0/O or 1/I to misread

/** SC-261229-7K4QX: short enough to read out on a call. */
function orderNumber() {
  const day = new Date(Date.now() + 5.5 * 3600e3).toISOString().slice(2, 10).replace(/-/g, "");
  return `SC-${day}-${Array.from({ length: 5 }, () => LETTERS[randomInt(LETTERS.length)]).join("")}`;
}

/** Is online payment switched on? */
export function GET() {
  return Response.json({ ready: isReady() }, { headers: { "Cache-Control": "no-store" } });
}

/** Prices the bag from our own data, then opens a Razorpay order for exactly that amount. */
export async function POST(request) {
  try {
    const body = await request.json().catch(() => ({}));
    const customer = readCustomer(body?.customer);
    if (!isReady()) throw new OrderError("Online payment isn't switched on yet. Please message us to order.", { status: 503 });

    const lines = priceLines(body.items, await loadStock());
    const delivery = readDelivery(lines, customer);
    const amount = lines.reduce((sum, l) => sum + l.paise, 0) + delivery * 100;
    // Never charge more or less than the total the customer was looking at.
    if (amount !== Math.round(Number(body.total) * 100)) {
      throw new OrderError("A price has changed since you added it. Please check the new total, then pay.", {
        status: 409,
        prices: lines.map(({ id, price }) => ({ id, price })),
      });
    }

    const order = await razorpay("/orders", {
      amount,
      currency: "INR",
      receipt: orderNumber(),
      notes: orderNotes(lines, customer, { delivery, layout: readLayout(body.layout) }),
      payment: {
        capture: "automatic",
        capture_options: { automatic_expiry_period: 30, manual_expiry_period: 7200, refund_speed: "normal" },
      },
    });
    return Response.json({ key: keyId(), orderId: order.id, amount: order.amount, number: order.receipt });
  } catch (err) {
    if (err instanceof OrderError) return Response.json({ error: err.message, ...err.extra }, { status: err.status });
    console.error("checkout", err.message);
    return Response.json({ error: "We couldn't start the payment. Please try again, or message us." }, { status: 502 });
  }
}
