import assert from "node:assert/strict";
import { createHmac } from "node:crypto";
import { beforeEach, test } from "node:test";
import { GET, POST as checkout } from "../api/checkout.js";
import { POST as verify } from "../api/verify.js";
import { POST as webhook } from "../api/webhook.js";

const SECRET = "not-a-real-secret";
const customer = { name: "Test Person", phone: "+91 98765 43210", address: "12 Example Street, Indiranagar", city: "Bengaluru", pin: "560038" };
const HOOK = "not-a-real-hook-secret";
let sent, stock, payment, order, billing;

beforeEach(() => {
  Object.assign(process.env, { RAZORPAY_KEY_ID: "rzp_test_x", RAZORPAY_KEY_SECRET: SECRET, VITE_SUPABASE_URL: "https://db.test", VITE_SUPABASE_ANON_KEY: "k", RAZORPAY_WEBHOOK_SECRET: HOOK, BILLING_ORDERS_SECRET: "shared", BILLING_URL: "https://billing.test/" });
  sent = [];
  payment = { status: "captured", amount: 49800, currency: "INR" };
  order = { id: "order_1", status: "paid", receipt: "SC-1", notes: [] };
  billing = 201;
  stock = [
    { id: "a1", name: "donkey tail", price: 249, quantity: 3 },
    { id: "b2", name: "Moon Cactus", price: 149.5, quantity: 5 },
    { id: "c3", name: "Golden Cactus", price: 0, quantity: 5 },
    { id: "d4", name: "Zebra Haworthia", price: 199, quantity: 0 },
  ];
  console.error = () => {};
  globalThis.fetch = async (url, init) => {
    if (url.startsWith("https://db.test")) return Response.json(stock);
    const body = init.body && JSON.parse(init.body);
    sent.push({ url, body, ...(url.startsWith("https://billing.test") && { auth: init.headers.Authorization }) });
    if (url.startsWith("https://billing.test")) return Response.json({}, { status: billing });
    if (url.endsWith("/orders/order_1")) return Response.json(order);
    if (url.endsWith("/orders")) return Response.json({ id: "order_1", amount: body.amount, receipt: body.receipt });
    return Response.json(payment);
  };
});

const call = async (fn, body) => {
  const res = await fn(new Request("http://x", { method: "POST", body: JSON.stringify(body) }));
  return { status: res.status, ...(await res.json()) };
};
const buy = (items, total, who = customer, layout) => call(checkout, { items, total, customer: who, layout });

test("charges the live price, in paise", async () => {
  const r = await buy([{ id: "donkey-tail", quantity: 2 }, { id: "b2", quantity: 1 }], 746.5);
  assert.equal(r.status, 200);
  assert.equal(r.amount, 74650); // 647.50 and 99 for delivery in Bengaluru
  assert.match(r.number, /^SC-\d{6}-\w{5}$/);
  assert.equal(sent[0].body.notes.items, "2 x Donkey Tail @ Rs 249; 1 x Moon Cactus @ Rs 149.5; Delivery @ Rs 99");
  assert.equal(sent[0].body.notes.phone, "9876543210");
  assert.ok(!JSON.stringify(r).includes(SECRET));
});

test("ignores a price sent by the browser", async () => {
  const r = await buy([{ id: "donkey-tail", quantity: 1, price: 1 }], 1);
  assert.equal(r.status, 409);
  assert.deepEqual(r.prices, [{ id: "donkey-tail", price: 249 }]);
  assert.equal(sent.length, 0);
});

test("refuses what can't be sold", async () => {
  assert.match((await buy([{ id: "zebra-haworthia", quantity: 1 }], 199)).error, /sold out/);
  assert.match((await buy([{ id: "donkey-tail", quantity: 4 }], 996)).error, /only have 3/);
  assert.match((await buy([{ id: "donkey-tail", quantity: 2 }, { id: "a1", quantity: 2 }], 996)).error, /only have 3/);
  assert.match((await buy([{ id: "c3", quantity: 1 }], 0)).error, /no price/);
  assert.match((await buy([{ id: "nope", quantity: 1 }], 1)).error, /no longer sold/);
  for (const quantity of [0, -1, 1.5, "2", 1000]) assert.equal((await buy([{ id: "donkey-tail", quantity }], 249)).status, 400);
  assert.equal((await buy([], 0)).status, 400);
  assert.equal(sent.length, 0);
});

test("checks the delivery details", async () => {
  const r = await buy([{ id: "donkey-tail", quantity: 1 }], 249, { name: "A", phone: "12345", email: "x", address: "", city: "", pin: "012345" });
  assert.deepEqual(Object.keys(r.fields), ["name", "phone", "email", "address", "city", "pin"]);
});

test("keeps notes inside Razorpay's limits", async () => {
  stock = Array.from({ length: 30 }, (_, i) => ({ id: `p${i}`, name: `A fairly long succulent name number ${i}`, price: 100, quantity: 9 }));
  const long = { ...customer, email: "a@b.co", address: "x".repeat(900), note: "Happy birthday 🎂 ".repeat(60) };
  const r = await buy(stock.map((p) => ({ id: p.id, quantity: 9 })), 27000, long);
  assert.equal(r.status, 200);
  const { notes } = sent[0].body;
  assert.ok(Object.keys(notes).length <= 15);
  assert.ok(Object.values(notes).every((v) => v.length <= 256));
});

test("says when payment is off", async () => {
  delete process.env.RAZORPAY_KEY_SECRET;
  assert.deepEqual(await GET().json(), { ready: false });
  assert.equal((await buy([{ id: "donkey-tail", quantity: 1 }], 249)).status, 503);
  assert.equal((await call(verify, { razorpay_order_id: "order_1", razorpay_payment_id: "pay_1", razorpay_signature: "" })).paid, false);
});

test("only accepts Razorpay's own signature", async () => {
  const razorpay_signature = createHmac("sha256", SECRET).update("order_1|pay_1").digest("hex");
  const good = { razorpay_order_id: "order_1", razorpay_payment_id: "pay_1", razorpay_signature };
  assert.equal((await call(verify, good)).paid, true);
  assert.equal((await call(verify, { ...good, razorpay_payment_id: "pay_2" })).paid, false);
  assert.equal((await call(verify, { ...good, razorpay_signature: "00" })).paid, false);
  assert.equal((await call(verify, null)).paid, false);
});

test("collects a payment that is still waiting", async () => {
  payment.status = "authorized";
  const razorpay_signature = createHmac("sha256", SECRET).update("order_1|pay_1").digest("hex");
  await call(verify, { razorpay_order_id: "order_1", razorpay_payment_id: "pay_1", razorpay_signature });
  assert.deepEqual(sent.find((s) => s.url.endsWith("/capture")), { url: "https://api.razorpay.com/v1/payments/pay_1/capture", body: { amount: 49800, currency: "INR" } });
});

const notify = async (event, { secret = HOOK, payload = { order: { entity: order }, payment: { entity: { id: "pay_1" } } } } = {}) => {
  const body = JSON.stringify({ event, payload });
  const headers = { "X-Razorpay-Signature": createHmac("sha256", secret).update(body).digest("hex") };
  return (await webhook(new Request("http://x", { method: "POST", body, headers }))).status;
};
const toBilling = () => sent.filter((s) => s.url === "https://billing.test/api/website-orders");

test("sends a paid order to billing, exactly as it was charged", async () => {
  await buy([{ id: "donkey-tail", quantity: 2 }, { id: "b2", quantity: 1 }, { id: "jade-succulent", quantity: 1 }], 1245.5);
  Object.assign(order, { notes: sent[0].body.notes, amount: sent[0].body.amount });
  assert.equal(await notify("order.paid"), 200);
  const [{ body, auth }] = toBilling();
  assert.equal(auth, "Bearer shared");
  assert.equal(body.test, true);
  assert.deepEqual([body.delivery, body.layout], [99, null]);
  assert.deepEqual(body.items, [
    { productId: "a1", name: "Removed from billing", finish: null, qty: 2, price: 249 },
    { productId: "b2", name: "Removed from billing", finish: null, qty: 1, price: 149.5 },
    { productId: null, name: "Jade Succulent", finish: null, qty: 1, price: 499 },
  ]);
  assert.deepEqual([body.razorpayOrderId, body.razorpayPaymentId, body.customer.phone, body.customer.city], ["order_1", "pay_1", "9876543210", "Bengaluru 560038"]);
});

test("reads every line of a big order back", async () => {
  stock = Array.from({ length: 30 }, (_, i) => ({ id: `cmsrecokg00008opoj6p8${1000 + i}`, name: `A fairly long succulent name number ${i}`, price: 1234.5, quantity: 99 }));
  const r = await buy(stock.map((p) => ({ id: p.id, quantity: 99 })), 1234.5 * 99 * 30, { ...customer, email: "a@b.co", note: "Hi" });
  assert.equal(r.status, 200);
  order.notes = sent[0].body.notes;
  assert.ok(Object.keys(order.notes).length <= 15);
  assert.ok(Object.values(order.notes).every((v) => v.length <= 256));
  await notify("order.paid");
  assert.deepEqual(toBilling()[0].body.items.map((i) => [i.productId, i.qty, i.price]), stock.map((p) => [p.id, 99, 1234.5]));
});

test("asks Razorpay to send it again when billing is down", async () => {
  order.notes = { stock: "a1*1*24900*" };
  billing = 500;
  assert.equal(await notify("order.paid"), 500);
  billing = 201;
  assert.equal(await notify("order.paid"), 200);
});

test("only records real, paid website orders", async () => {
  order.notes = { stock: "a1*1*24900*" };
  assert.equal(await notify("order.paid", { secret: "wrong" }), 400);
  assert.equal(await notify("payment.failed"), 200);
  order.status = "attempted";
  assert.equal(await notify("order.paid"), 200);
  order = { ...order, status: "paid", notes: [] }; // a payment link, not the website
  assert.equal(await notify("order.paid"), 200);
  assert.equal(toBilling().length, 0);
});

test("tells the customer they paid even if billing is down", async () => {
  order.notes = { stock: "a1*1*24900*" };
  billing = 500;
  const razorpay_signature = createHmac("sha256", SECRET).update("order_1|pay_1").digest("hex");
  assert.equal((await call(verify, { razorpay_order_id: "order_1", razorpay_payment_id: "pay_1", razorpay_signature })).paid, true);
  assert.equal(toBilling().length, 1);
});

test("keeps payment off until orders can be recorded", async () => {
  delete process.env.BILLING_ORDERS_SECRET;
  assert.deepEqual(await GET().json(), { ready: false });
});

test("the WhatsApp message carries the order and the address", async () => {
  const { checkCustomer, orderMessage } = await import("../src/lib/customer.js");
  assert.ok(checkCustomer({}).fields.address);
  const { customer, fields } = checkCustomer({ name: "Test  Person", phone: "+91 98765 43210", address: "12 Test Street, Indiranagar", city: "Bengaluru", pin: "560 038" });
  assert.equal(fields, null);
  const text = orderMessage([{ name: "Aloe", color: "Default", quantity: 2, price: 1250 }], 2500, customer);
  assert.match(text, /Aloe × 2, ₹2,500/);
  assert.match(text, /Test Person\n12 Test Street, Indiranagar\nBengaluru 560038\nPhone: 9876543210/);
  assert.doesNotMatch(text, /Arranged/);
  assert.match(orderMessage([], 0, customer, ["https://x/make?pot=1"]), /Arranged like this:\nhttps:\/\/x\/make\?pot=1/);
});

test("delivery depends on the PIN code and the size of the order", async () => {
  const one = [{ id: "donkey-tail", quantity: 1 }];
  const away = { ...customer, city: "Mumbai", pin: "400 001" };
  assert.equal((await buy(one, 249)).status, 409); // left out the delivery
  assert.equal((await buy(one, 348)).amount, 34800);
  assert.equal((await buy(one, 348, away)).status, 409); // the Bengaluru price for a Mumbai address
  assert.equal((await buy(one, 398, away)).amount, 39800);
  stock.push({ id: "e5", name: "Big Pot", price: 1999, quantity: 1 }, { id: "f6", name: "Bigger Pot", price: 2000, quantity: 1 });
  assert.equal((await buy([{ id: "e5", quantity: 1 }], 2148, away)).amount, 214800);
  assert.equal((await buy([{ id: "f6", quantity: 1 }], 2000, away)).amount, 200000);
  assert.ok(!sent.at(-1).body.notes.items.includes("Delivery"));
});

test("an arranged pot reaches billing, anything else in its place doesn't", async () => {
  const layout = "pot=p1&plants=a1.-46.-10+b2.44.10&mini=m1.6.80";
  await buy([{ id: "donkey-tail", quantity: 1 }], 348, customer, layout);
  Object.assign(order, { notes: sent[0].body.notes, amount: 34800 });
  await notify("order.paid");
  assert.equal(toBilling()[0].body.layout, layout);
  for (const bad of ["javascript:alert(1)", "x".repeat(251), { a: 1 }, '"><b>']) {
    sent = [];
    await buy([{ id: "donkey-tail", quantity: 1 }], 348, customer, bad);
    assert.equal(sent[0].body.notes.layout, undefined);
  }
});
