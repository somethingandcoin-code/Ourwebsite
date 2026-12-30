const KEY = "sco_layouts_v1";

const all = () => {
  try {
    const list = JSON.parse(localStorage.getItem(KEY));
    return Array.isArray(list) ? list : [];
  } catch {
    return [];
  }
};

/** Remembers how a pot was arranged when its pieces go in the bag, so the order can say so. */
export function keepLayout(ids, url) {
  try {
    localStorage.setItem(KEY, JSON.stringify([{ ids, url }, ...all().filter((l) => l.url !== url)].slice(0, 3)));
  } catch {
    /* the order still goes through without it */
  }
}

/** Links to the arrangements whose pieces are all still in the bag. */
export const layoutsIn = (items) => all().filter((l) => l.ids.every((id) => items.some((i) => i.id === id))).map((l) => l.url);
