import { plants, sets } from "../src/data/products.js";
import { byName, livePrice, priced, stockKey, tidyName } from "../src/lib/pricing.js";

export const GIFT_WRAP_FROM = 1500; // rupees, same as FREE_GIFT_THRESHOLD in CartContext

/** A problem the customer can read and act on. */
export class OrderError extends Error {
  constructor(message, { status = 400, ...extra } = {}) {
    super(message);
    this.status = status;
    this.extra = extra;
  }
}

/** Every listing in the billing app, sold out ones included. */
export async function loadStock() {
  const url = process.env.VITE_SUPABASE_URL;
  const key = process.env.VITE_SUPABASE_ANON_KEY;
  const res = await fetch(`${url}/rest/v1/Product?select=id,name,price,quantity&order=name`, {
    headers: { apikey: key, Authorization: `Bearer ${key}` },
  });
  if (!res.ok) throw new Error(`Stock lookup failed: ${res.status}`);
  return res.json();
}

const curated = new Map([...plants, ...sets].map((p) => [p.id, p]));

/** Works out each line from our own data. Only ids, finishes and quantities come from the browser. */
export function priceLines(items, stock) {
  if (!Array.isArray(items) || !items.length) throw new OrderError("Your bag is empty.");
  if (items.length > 30) throw new OrderError("That's a big order. Please send it to us on WhatsApp.");
  const live = byName(stock.filter((p) => p.quantity > 0));
  const all = byName(stock);
  const ids = new Map(stock.map((p) => [String(p.id), p]));
  const wanted = new Map(); // the same plant in two finishes shares one stock count

  return items.map(({ id, color, quantity }) => {
    if (!Number.isInteger(quantity) || quantity < 1 || quantity > 99) throw new OrderError("Please check the quantities in your bag.");
    const item = curated.get(id);
    const listing = item ? live.get(stockKey(item)) || all.get(stockKey(item)) : ids.get(String(id));
    if (!item && !listing) throw new OrderError("Something in your bag is no longer sold. Please remove it and try again.", { status: 409 });
    const name = item?.name || tidyName(listing.name);

    if (listing) {
      const total = (wanted.get(listing.id) || 0) + quantity;
      wanted.set(listing.id, total);
      const left = Math.max(0, listing.quantity);
      if (left === 0) throw new OrderError(`${name} has just sold out. Please remove it to continue.`, { status: 409 });
      if (total > left) throw new OrderError(`We only have ${left} of ${name} left. Please lower the quantity.`, { status: 409 });
    }
    const price = item ? livePrice(item, listing) : priced(listing.price);
    if (price == null) throw new OrderError(`${name} has no price online yet. Please ask us on WhatsApp.`, { status: 409 });
    const finish = item?.colors.length > 1 ? item.colors.find((c) => c.name === color)?.name : undefined;
    return { id: String(id), listingId: listing ? String(listing.id) : null, name, finish, quantity, price, paise: Math.round(price * 100) * quantity };
  });
}

const clean = (v, max) =>
  String(v ?? "").replace(/[^\u0020-\uD7FF\uE000-\uFFFD]/g, " ").replace(/\s+/g, " ").trim().slice(0, max);

export function readCustomer(input = {}) {
  const c = {
    name: clean(input.name, 80),
    phone: String(input.phone ?? "").replace(/\D/g, "").replace(/^(?:0|91)(?=\d{10}$)/, ""),
    email: clean(input.email, 120),
    address: clean(input.address, 250),
    city: clean(input.city, 60),
    pin: String(input.pin ?? "").replace(/\s/g, ""),
    note: clean(input.note, 250),
  };
  const fields = {};
  if (c.name.length < 2) fields.name = "Enter a name";
  if (!/^[6-9]\d{9}$/.test(c.phone)) fields.phone = "Enter a 10-digit mobile number";
  if (c.email && !/^\S+@\S+\.\S+$/.test(c.email)) fields.email = "Check this email address";
  if (c.address.length < 8) fields.address = "Enter the full address";
  if (c.city.length < 2) fields.city = "Enter a city";
  if (!/^[1-9]\d{5}$/.test(c.pin)) fields.pin = "Enter a 6-digit PIN code";
  if (Object.keys(fields).length) throw new OrderError("Please check the highlighted details.", { fields });
  return c;
}

/** Joins texts into as few notes as possible. */
function pack(texts, glue) {
  const rows = [""];
  for (const text of texts) {
    if (rows.at(-1) && rows.at(-1).length + glue.length + text.length > 250) rows.push("");
    rows[rows.length - 1] += (rows.at(-1) ? glue : "") + text;
  }
  return rows;
}

const ITEM_NOTES = 8; // the other 7 are the customer's

/**
 * What you see on the payment in the Razorpay dashboard. Razorpay allows 15 notes of 256 characters.
 * "items" is for people. "stock" is the same list for the billing app, read back by readOrder.
 */
export function orderNotes(lines, customer, total) {
  const stock = pack(lines.map((l) => [l.listingId || `web:${l.id}`, l.quantity, l.paise / l.quantity, l.finish || ""].join("*")), "|");
  const rows = pack(lines.map((l) => `${l.quantity} x ${l.name}${l.finish ? ` (${l.finish})` : ""} @ Rs ${l.price}`.slice(0, 200)), "; ");
  const room = ITEM_NOTES - stock.length;
  if (room < 1) throw new OrderError("That's a big order. Please send it to us on WhatsApp.");
  if (rows.length > room) rows.splice(room - 1, Infinity, `${lines.length} products in all. See the bill for the full list.`);
  const named = (name, list) => Object.fromEntries(list.map((r, i) => [list.length > 1 ? `${name}_${i + 1}` : name, r]));
  return {
    ...named("items", rows),
    ...named("stock", stock),
    name: customer.name,
    phone: customer.phone,
    ...(customer.email && { email: customer.email }),
    address: customer.address,
    city: `${customer.city} ${customer.pin}`,
    ...(customer.note && { note: customer.note }),
    gift_wrap: total >= GIFT_WRAP_FROM * 100 ? "Yes, complimentary" : "No",
  };
}

/** Turns a paid Razorpay order back into what the billing app needs. Null if the website didn't make it. */
export function readOrder(order, paymentId) {
  const notes = order.notes || {};
  const stock = Object.keys(notes).filter((k) => /^stock(_\d)?$/.test(k)).sort().map((k) => notes[k]).join("|");
  if (!stock) return null;
  return {
    orderNumber: order.receipt,
    razorpayOrderId: order.id,
    razorpayPaymentId: paymentId,
    customer: { name: notes.name, phone: notes.phone, email: notes.email, address: notes.address, city: notes.city, note: notes.note },
    giftWrap: /^yes/i.test(notes.gift_wrap),
    items: stock.split("|").map((row) => {
      const [ref, qty, paise, finish] = row.split("*");
      const web = ref.startsWith("web:");
      return {
        productId: web ? null : ref,
        name: (web && curated.get(ref.slice(4))?.name) || "Removed from billing",
        finish: finish || null,
        qty: Number(qty),
        price: Number(paise) / 100,
      };
    }),
  };
}
