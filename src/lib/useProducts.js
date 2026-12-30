import { useEffect, useState } from "react";
import { supabase } from "./supabase.js";

const COLUMNS = "id, name, description, barcode, price, mrp, discountPercent, category, quantity, imagePath, tags";
const FRESH = 60_000;
let last = null; // { at, promise }: several parts of one page need the list, so it is fetched once

function load() {
  if (last && Date.now() - last.at < FRESH) return last.promise;
  const promise = supabase.from("Product").select(COLUMNS).order("name").then(({ data, error }) => {
    if (error) {
      last = null;
      throw new Error(error.message);
    }
    // The billing app stores PLANTS, POTS, MINIATURES and MISC
    return (data || []).map((p) => ({ ...p, category: p.category?.toLowerCase() ?? "misc", image: p.imagePath }));
  });
  last = { at: Date.now(), promise };
  return promise;
}

/** The billing app's product list: { products, loading, error }. */
export function useProducts() {
  const [state, setState] = useState({ products: [], loading: true, error: null });

  useEffect(() => {
    if (!supabase) return setState({ products: [], loading: false, error: "The stock database isn't connected" });
    let gone = false;
    load().then(
      (products) => gone || setState({ products, loading: false, error: null }),
      (e) => gone || setState({ products: [], loading: false, error: e.message })
    );
    return () => { gone = true; };
  }, []);

  return state;
}
