import assert from "node:assert/strict";
import { test } from "node:test";
import { GET } from "../api/stock.js";

const env = { VITE_SUPABASE_URL: "https://db.test", VITE_SUPABASE_ANON_KEY: "public-key" };

test("the shelves get what customers need, and never the barcode or the key", async (t) => {
  Object.assign(process.env, env);
  let asked;
  t.mock.method(globalThis, "fetch", async (url) => { asked = String(url); return Response.json([{ id: "1", name: "Zebra" }]); });
  const res = await GET();
  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), [{ id: "1", name: "Zebra" }]);
  assert.match(asked, /imagePath/);
  assert.doesNotMatch(asked, /barcode|public-key|select=\*/);
});

test("a stock list that can't be reached is said plainly and not remembered", async (t) => {
  Object.assign(process.env, env);
  t.mock.method(globalThis, "fetch", async () => new Response("no", { status: 500 }));
  t.mock.method(console, "error", () => {});
  const res = await GET();
  assert.equal(res.status, 502);
  assert.equal(res.headers.get("Cache-Control"), "no-store");
});
