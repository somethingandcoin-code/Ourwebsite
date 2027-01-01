import { GRIT, LIFT, OPENING, SAND } from "../data/arrange.js";
import { slugOf, standing } from "./size.js";

/** A layout is { pot, plants: [{ product, x, y }], mini: { product, x, y } | null, sand: product | null }. x and y run from -1 to 1 across the pot, and y = 1 is the front. */

export const MOST = 3;
/* Everything here is drawn to one scale. Pots and miniatures nobody has measured yet are judged from their pictures with `standing`, which comes out at about 15 to the inch. */
const INCH = 15;
const PLANT_IN = 2; // every plant is kept in a pot this wide
/** Real width from the billing app. The picture decides the height, so nothing is stretched. */
const realWidth = (p) => (p.widthIn ? p.widthIn * INCH : p.heightIn ? p.heightIn * INCH * p.ratio : null);
const NOT_FOR_PLANTING = new Set(["coffee-mug-big"]);

/** What can be put together, out of everything in stock. */
export function parts({ plants, extraPlants, extraOther }) {
  const ok = (p) => p.cut && !p.soldOut;
  return {
    pots: extraOther.filter((p) => ok(p) && p.category === "pots" && OPENING[slugOf(p)] && !NOT_FOR_PLANTING.has(slugOf(p))),
    plants: [...plants, ...extraPlants].filter((p) => ok(p) && LIFT[slugOf(p)]),
    minis: extraOther.filter((p) => ok(p) && p.category === "miniatures"),
    sands: extraOther.filter((p) => ok(p) && SAND[slugOf(p)]),
  };
}

const spots = {
  1: [[0, 0]],
  2: [[-0.46, -0.1], [0.44, 0.1]],
  3: [[-0.62, 0.12], [-0.02, -0.6], [0.64, 0.08]],
};
const height = (p) => LIFT[slugOf(p)][0] / LIFT[slugOf(p)][1];
/** Good starting places for this many plants. Of three, the tallest stands at the back, where it can still be seen. */
export const spread = (products) => (products.length === 3 ? (([a, b, c]) => [b, a, c])([...products].sort((a, b) => height(b) - height(a))) : products).map((product, i) => ({ product, x: spots[products.length][i][0], y: spots[products.length][i][1] }));
/** The good place furthest from the plants already there, so nothing that was moved by hand jumps. */
export const freeSpot = (plants) => {
  const [x, y] = [...spots[3], [0, 0]].map((s) => [s, Math.min(9, ...plants.map((p) => Math.hypot(p.x - s[0], p.y - s[1])))]).sort((a, b) => b[1] - a[1])[0][0];
  return { x, y };
};
export const miniSpot = { x: 0.06, y: 0.8 };

export const potWidth = (pot) => realWidth(pot) ?? standing(pot) * pot.ratio;
export const potHeight = (pot) => potWidth(pot) / pot.ratio;
export const opening = (pot) => {
  const [a, b] = OPENING[slugOf(pot)];
  return (b - a) * potWidth(pot);
};
/** How many plants this pot takes without crowding. */
export const room = (pot) => (opening(pot) < 38 ? 1 : opening(pot) < 52 ? 2 : 3);

const plantUnit = (pot) => Math.min(PLANT_IN * INCH, opening(pot) * 0.8);
export const plantSize = (pot, product) => {
  const [w, aspect, base, , colour] = LIFT[slugOf(product)];
  const width = w * plantUnit(pot);
  return { width, height: width / aspect, base, colour };
};
export const miniSize = (pot, product) => {
  const real = realWidth(product);
  if (real) return { width: real, height: real / product.ratio };
  const height = Math.min(standing(product) * 0.25, opening(pot) * 0.32);
  const width = height * product.ratio;
  const k = Math.min(1, (opening(pot) * 0.36) / width);
  return { width: width * k, height: height * k };
};
/** True when a measured miniature is wider than the pot it stands in. */
export const tooWide = (pot, mini) => !!mini && !!realWidth(mini) && realWidth(mini) > opening(pot);
export const sandColour = (sand) => (sand ? SAND[slugOf(sand)] : GRIT);

export const chosen = ({ pot, plants, mini, sand }) => [pot, ...plants.map((p) => p.product), mini?.product, sand].filter(Boolean);

/* The layout lives in the address, so it can be shared and survives a reload */
const at = (n) => Math.round(n * 100);
const place = (o) => `${o.product.id}.${at(o.x)}.${at(o.y)}`;
export function write({ pot, plants, mini, sand }) {
  const q = new URLSearchParams();
  if (pot) q.set("pot", pot.id);
  if (plants.length) q.set("plants", plants.map(place).join(" "));
  if (mini) q.set("mini", place(mini));
  if (sand) q.set("sand", sand.id);
  return q;
}
const limit = (n) => Math.max(-1, Math.min(1, Number(n) / 100 || 0));
export function read(q, stock) {
  const find = (list, id) => list.find((p) => p.id === id);
  const placed = (list, text) => {
    const [id, x, y] = (text || "").split(".");
    const product = find(list, id);
    return product && { product, x: limit(x), y: limit(y), set: x !== undefined };
  };
  let plants = (q.get("plants") || "").split(" ").map((t) => placed(stock.plants, t)).filter(Boolean).slice(0, MOST);
  if (plants.length && !plants.every((p) => p.set)) plants = spread(plants.map((p) => p.product)); // from the tray: no places yet
  const mini = placed(stock.minis, q.get("mini"));
  return {
    pot: find(stock.pots, q.get("pot")) || null,
    plants: plants.map(({ product, x, y }) => ({ product, x, y })),
    mini: mini ? { product: mini.product, ...(mini.set ? { x: mini.x, y: mini.y } : miniSpot) } : null,
    sand: find(stock.sands, q.get("sand")) || null,
  };
}

/** Opens "Make your own" with what is on the tray. */
export function linkFor(items) {
  const q = new URLSearchParams();
  const pick = (test) => items.filter((p) => p.cut && test(p));
  const pot = pick((p) => p.category === "pots" && OPENING[slugOf(p)])[0];
  const plants = pick((p) => LIFT[slugOf(p)]).slice(0, MOST);
  const mini = pick((p) => p.category === "miniatures")[0];
  const sand = pick((p) => SAND[slugOf(p)])[0];
  if (pot) q.set("pot", pot.id);
  if (plants.length) q.set("plants", plants.map((p) => p.id).join(" "));
  if (mini) q.set("mini", mini.id);
  if (sand) q.set("sand", sand.id);
  return `/make${q.size ? `?${q}` : ""}`;
}

/** True when "Make your own" has a use for this thing. */
export const canMake = (p) => !p.soldOut && !NOT_FOR_PLANTING.has(slugOf(p)) && linkFor([p]) !== "/make";

const any = (list) => list[Math.floor(Math.random() * list.length)];
export function idea(stock) {
  const pot = any(stock.pots);
  const n = Math.min(room(pot), 3);
  const plants = [];
  while (plants.length < Math.min(n, stock.plants.length)) {
    const p = any(stock.plants);
    if (!plants.includes(p)) plants.push(p);
  }
  return {
    pot,
    plants: spread(plants),
    mini: stock.minis.length && n > 1 ? { product: any(stock.minis), ...miniSpot } : null,
    sand: Math.random() < 0.6 && stock.sands.length ? any(stock.sands) : null,
  };
}
