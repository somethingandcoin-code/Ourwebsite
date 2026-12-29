import { useMemo } from "react";
import { plants, sets } from "../data/products.js";
import small from "../data/stockPhotos.js";
import { byName, known, livePrice, nameKey, priced, stockKey, tidyName } from "./pricing.js";
import { useProducts } from "./useProducts.js";

/** Uploads are several MB each, so use our small copy whenever there is one. */
function photo(url) {
  const id = url?.split("/").pop().replace(/\.\w+$/, "");
  return small.has(id) ? `/images/stock/${id}.webp` : url;
}

/** A listing that only exists in the billing app: shown with its own photo, sold from the bag. */
const fromStock = (p) => ({
  id: String(p.id),
  name: tidyName(p.name),
  category: p.category,
  price: priced(p.price),
  mrp: p.mrp,
  tagline: p.description || "",
  image: photo(p.imagePath),
  colors: [],
  features: [],
  gallery: [],
  fromStock: true,
});

// Filed under plants in the billing app, but not single succulents.
const isSet = (p) => /\bset\b/i.test(p.name);
const notSucculent = (p) => /cryptanthus/i.test(p.name);

/** The curated shelves with live prices, plus everything else in stock. */
export function useCatalogue() {
  const { products: stock, loading, error } = useProducts();
  return useMemo(() => {
    const live = byName(stock);
    const withStock = (item) => {
      const match = live.get(stockKey(item));
      return match ? { ...item, price: livePrice(item, match), mrp: match.mrp } : item;
    };
    const extra = stock.filter((p) => !known.has(nameKey(p.name))).map(fromStock);
    const green = extra.filter((p) => p.category === "plants");
    return {
      plants: plants.map(withStock),
      sets: sets.map(withStock),
      extraPlants: green.filter((p) => !isSet(p) && !notSucculent(p)),
      extraSets: green.filter(isSet),
      extraOther: extra.filter((p) => p.category !== "plants" || notSucculent(p)),
      loading,
      error,
    };
  }, [stock, loading, error]);
}
