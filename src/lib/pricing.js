import { plants, sets } from "../data/products.js";

// How the website matches its products to the billing app. The shop and the payment
// server both use this file, so the price shown and the price charged follow one rule.

export const nameKey = (name) => name.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
export const stockKey = (item) => nameKey(item.stockName || item.name);
export const priced = (n) => (n > 0 ? n : null);
export const known = new Set([...plants, ...sets].map(stockKey));
export const tidyName = (name) => name.replace(/\(\s+/g, "(").replace(/\s+\)/g, ")").replace(/^./, (c) => c.toUpperCase());

/** Listings by name. When a name appears twice, the last one in alphabetical order wins. */
export const byName = (stock) => new Map(stock.map((p) => [nameKey(p.name), p]));

export const livePrice = (item, match) => priced(match?.price) ?? item.price;
