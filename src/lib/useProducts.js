import { useEffect, useState } from "react";
import { supabase } from "./supabase.js";

/**
 * Fetch products from the billing app's Supabase database.
 * Returns { products, loading, error }.
 *
 * Each product has: id, name, price, category, quantity, imagePath,
 * description, mrp, discountPercent, barcode.
 */
export function useProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      if (!supabase) {
        setError("The stock database isn't connected");
        setLoading(false);
        return;
      }
      const { data, error: err } = await supabase
        .from("Product")
        .select("id, name, description, barcode, price, mrp, discountPercent, category, quantity, imagePath, tags")
        .gt("quantity", 0) // only in-stock products
        .order("name");

      if (cancelled) return;

      if (err) {
        setError(err.message);
        setLoading(false);
        return;
      }

      // Normalise category to lowercase to match the website's convention
      // DB uses PLANTS/POTS/MINIATURES/MISC → plants/pots/miniatures/misc
      const normalised = (data || []).map((p) => ({
        ...p,
        category: p.category?.toLowerCase() ?? "misc",
        image: p.imagePath,
      }));

      setProducts(normalised);
      setLoading(false);
    }

    load();
    return () => { cancelled = true; };
  }, []);

  return { products, loading, error };
}
