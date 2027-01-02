import { useEffect, useState } from "react";

const FRESH = 60_000;
let last = null; // { at, promise }: several parts of one page need the list, so it is fetched once

async function fetchStock() {
  const res = await fetch("/api/stock");
  if (!res.ok) throw new Error(`Stock lookup failed: ${res.status}`);
  // The billing app stores PLANTS, POTS, MINIATURES and MISC
  return (await res.json()).map((p) => ({ ...p, category: p.category?.toLowerCase() ?? "misc", image: p.imagePath }));
}

function load() {
  if (last && Date.now() - last.at < FRESH) return last.promise;
  const promise = fetchStock();
  promise.catch(() => { last = null; }); // ask again next time
  last = { at: Date.now(), promise };
  return promise;
}

/** The billing app's product list: { products, loading, error }. */
export function useProducts() {
  const [state, setState] = useState({ products: [], loading: true, error: null });

  useEffect(() => {
    let gone = false;
    load().then(
      (products) => gone || setState({ products, loading: false, error: null }),
      (e) => gone || setState({ products: [], loading: false, error: e.message })
    );
    return () => { gone = true; };
  }, []);

  return state;
}
