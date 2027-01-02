import assert from "node:assert/strict";
import { test } from "node:test";
import { checkGifts, earliest, giftMessage } from "../src/lib/gifts.js";

const now = new Date(2027, 0, 20, 23, 30);

test("return gifts need two weeks", () => {
  assert.equal(earliest(now), "2027-02-03");
  assert.match(checkGifts({ count: "25", date: "2027-02-02" }, now).date, /earliest is 3 February 2027/);
  assert.equal(checkGifts({ count: "25", date: "2027-02-03" }, now), null);
  assert.deepEqual(Object.keys(checkGifts({ count: "0", date: "" }, now)), ["count", "date"]);
});

test("the request says what was chosen", () => {
  const text = giftMessage({ kind: "Pots", extras: ["Charms", "Stickers"], count: "25", date: "2027-02-03", words: " " });
  assert.match(text, /25 pots\n• Needed by 3 February 2027\n• With charms, stickers\n\nCan you/);
  assert.doesNotMatch(text, /Message/);
});
