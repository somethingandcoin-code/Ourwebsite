import assert from "node:assert/strict";
import { createHmac } from "node:crypto";
import { beforeEach, test } from "node:test";
import { GET, POST as checkout } from "../api/checkout.js";
import { POST as verify } from "../api/verify.js";

const SECRET = "not-a-real-secret";
const customer = { name: "Test Person", phone: "+91 98765 43210", address: "12 Example Street, Indiranagar", city: "Bengaluru", pin: "560038" };
let sent, stock, payment;

beforeEach(() => {
  Object.assign(process.env, { RAZORPAY_KEY_ID: "rzp_test_x", RAZORPAY_KEY_SECRET: SECRET, VITE_SUPABASE_URL: "https://db.test", VITE_SUPABASE_ANON_KEY: "k" });
  sent = [];
  payment = { status: "captured", amount: 49800, currency: "INR" };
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
    sent.push({ url, body });
    if (url.endsWith("/orders")) return Response.json({ id: "order_1", amount: body.amount, receipt: body.receipt });
    return Response.json(payment);
  };
});

const call = async (fn, body) => {
  const res = await fn(new Request("http://x", { method: "POST", body: JSON.stringify(body) }));
  return { status: res.status, ...(await res.json()) };
};
const buy = (items, total, who = customer) => call(checkout, { items, total, customer: who });

test("charges the live price, in paise", async () => {
  const r = await buy([{ id: "donkey-tail", quantity: 2 }, { id: "b2", quantity: 1 }], 647.5);
  assert.equal(r.status, 200);
  assert.equal(r.amount, 64750);
  assert.match(r.number, /^SC-\d{6}-\w{5}$/);
  assert.equal(sent[0].body.notes.items, "2 x Donkey Tail @ Rs 249; 1 x Moon Cactus @ Rs 149.5");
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
  assert.deepEqual(sent.at(-1), { url: "https://api.razorpay.com/v1/payments/pay_1/capture", body: { amount: 49800, currency: "INR" } });
});
