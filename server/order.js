import { plants, sets } from "../src/data/products.js";
import { checkCustomer } from "../src/lib/customer.js";
import { deliveryFee } from "../src/lib/delivery.js";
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

async function products(columns) {
  const url = process.env.VITE_SUPABASE_URL;
  const key = process.env.VITE_SUPABASE_ANON_KEY;
  if (!url || !key) throw new Error("The stock database isn't connected");
  const res = await fetch(`${url}/rest/v1/Product?select=${columns}&order=name`, {
    headers: { apikey: key, Authorization: `Bearer ${key}` },
  });
  if (!res.ok) throw new Error(`Stock lookup failed: ${res.status}`);
  return res.json();
}

/** Every listing in the billing app, sold out ones included. */
export const loadStock = () => products("id,name,price,quantity");

/** The same list with what the shelves show, and nothing customers don't need. */
export const loadShelf = () => products("id,name,description,category,price,mrp,quantity,imagePath,widthIn,depthIn,heightIn");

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

export function readCustomer(input) {
  const { customer, fields } = checkCustomer(input);
  if (fields) throw new OrderError("Please check the highlighted details.", { fields });
  return customer;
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

const ITEM_NOTES = 7; // the other 8 are the customer's

/**
 * What you see on the payment in the Razorpay dashboard. Razorpay allows 15 notes of 256 characters.
 * "items" is for people. "stock" is the same list for the billing app, read back by readOrder.
 */
export function orderNotes(lines, customer, { delivery, layout }) {
  const total = lines.reduce((sum, l) => sum + l.paise, 0);
  const stock = pack(lines.map((l) => [l.listingId || `web:${l.id}`, l.quantity, l.paise / l.quantity, l.finish || ""].join("*")), "|");
  const list = lines.map((l) => `${l.quantity} x ${l.name}${l.finish ? ` (${l.finish})` : ""} @ Rs ${l.price}`.slice(0, 200));
  const rows = pack(delivery ? [...list, `Delivery @ Rs ${delivery}`] : list, "; ");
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
    ...(layout && { layout }),
    gift_wrap: total >= GIFT_WRAP_FROM * 100 ? "Yes, complimentary" : "No",
  };
}

/** Turns a paid Razorpay order back into what the billing app needs. Null if the website didn't make it. */
export function readOrder(order, paymentId) {
  const notes = order.notes || {};
  const stock = Object.keys(notes).filter((k) => /^stock(_\d)?$/.test(k)).sort().map((k) => notes[k]).join("|");
  if (!stock) return null;
  const items = stock.split("|").map((row) => {
    const [ref, qty, paise, finish] = row.split("*");
    const web = ref.startsWith("web:");
    return {
      productId: web ? null : ref,
      name: (web && curated.get(ref.slice(4))?.name) || "Removed from billing",
      finish: finish || null,
      qty: Number(qty),
      price: Number(paise) / 100,
    };
  });
  const goods = items.reduce((sum, i) => sum + Math.round(i.price * 100) * i.qty, 0);
  return {
    orderNumber: order.receipt,
    razorpayOrderId: order.id,
    razorpayPaymentId: paymentId,
    customer: { name: notes.name, phone: notes.phone, email: notes.email, address: notes.address, city: notes.city, note: notes.note },
    giftWrap: /^yes/i.test(notes.gift_wrap),
    delivery: Math.max(0, (order.amount || goods) - goods) / 100, // whatever was paid on top of the goods
    layout: notes.layout || null,
    items,
  };
}

/** How a pot was arranged on "Make your own". Left out if it isn't one of our links or won't fit in a note. */
export const readLayout = (text) => (typeof text === "string" && text.length <= 250 && /^[\w=&%+.-]+$/.test(text) ? text : null);
/** Delivery for this address, in rupees. */
export const readDelivery = (lines, customer) => deliveryFee(customer.pin, lines.reduce((sum, l) => sum + l.paise, 0) / 100);
