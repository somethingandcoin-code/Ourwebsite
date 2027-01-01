import { useMemo } from "react";
import { plants, sets } from "../data/products.js";
import small from "../data/stockPhotos.js";
import studio from "../data/studioPhotos.js";
import { byName, known, livePrice, nameKey, priced, stockKey, tidyName } from "./pricing.js";
import { useProducts } from "./useProducts.js";

/** Our studio image of the item if there is one, or its billing photo (uploads are several MB, so our small copy first). */
function picture(url) {
  const id = url?.split("/").pop().replace(/\.\w+$/, "");
  if (studio[id]) {
    const [file, size, ratio] = studio[id];
    const cut = `/images/studio/${file}.webp`;
    return { image: cut, cut, size, ratio };
  }
  return { image: small.has(id) ? `/images/stock/${id}.webp` : url };
}

/** Billing descriptions sometimes carry notes meant for us, not for customers. */
const publicText = (text) => (/second listing|duplicate|verify/i.test(text || "") ? "" : text || "");

/** Inches, as measured in the billing app. Missing until someone has measured it. */
const inches = (n) => (n > 0 ? n : null);
const measured = (p) => ({ widthIn: inches(p.widthIn), depthIn: inches(p.depthIn), heightIn: inches(p.heightIn) });

/** A listing that only exists in the billing app, sold from the bag. */
const fromStock = (p) => ({
  id: String(p.id),
  name: tidyName(p.name),
  category: p.category,
  price: priced(p.price),
  mrp: p.mrp,
  tagline: publicText(p.description),
  ...picture(p.imagePath),
  ...measured(p),
  colors: [],
  features: [],
  gallery: [],
  fromStock: true,
});

// Filed under plants in the billing app, but not single succulents.
const isSet = (p) => /\bset\b/i.test(p.name);
const notSucculent = (p) => /cryptanthus/i.test(p.name);

/** The same item is sometimes entered twice in the billing app. Show it once, with a price if either has one. */
function once(list) {
  const seen = new Map();
  for (const p of list) {
    const key = p.cut ? `${p.name}|${p.cut}` : p.id;
    if (!seen.has(key) || (seen.get(key).price == null && p.price != null)) seen.set(key, p);
  }
  return [...seen.values()];
}

/** The curated shelves with live prices, plus everything else in stock. */
export function useCatalogue() {
  const { products, loading, error } = useProducts();
  return useMemo(() => {
    const stock = products.filter((p) => p.quantity > 0);
    const live = byName(stock);
    const all = byName(products);
    const withStock = (item) => {
      const match = live.get(stockKey(item)) || all.get(stockKey(item));
      return match ? { ...item, price: livePrice(item, match), mrp: match.mrp, soldOut: match.quantity <= 0, ...measured(match) } : item;
    };
    const extra = stock.filter((p) => !known.has(nameKey(p.name))).map(fromStock);
    const green = extra.filter((p) => p.category === "plants");
    return {
      plants: plants.map(withStock),
      sets: sets.map(withStock),
      extraPlants: once(green.filter((p) => !isSet(p) && !notSucculent(p))),
      extraSets: green.filter(isSet),
      extraOther: once(extra.filter((p) => p.category !== "plants" || notSucculent(p))),
      loading,
      error,
    };
  }, [products, loading, error]);
}
