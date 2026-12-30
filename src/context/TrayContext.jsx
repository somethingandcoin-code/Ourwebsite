import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { useCart } from "./CartContext.jsx";

const TrayContext = createContext(null);
const KEY = "sco_tray_v1";
const MOST = 12;

function saved() {
  try {
    const list = JSON.parse(localStorage.getItem(KEY));
    return Array.isArray(list) ? list.filter((p) => p?.id && p.cut) : [];
  } catch {
    return [];
  }
}

/** Things picked off the shelves while walking round, before they go in the bag. One of each. */
export function TrayProvider({ children }) {
  const { addToCart, openCart } = useCart();
  const [items, setItems] = useState(saved);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(items));
    } catch {
      /* private window: the tray lasts until the page closes */
    }
  }, [items]);

  const put = useCallback((product) => setItems((list) => (list.length >= MOST || list.some((p) => p.id === product.id) ? list : [...list, product])), []);
  const take = useCallback((id) => setItems((list) => list.filter((p) => p.id !== id)), []);

  const value = useMemo(() => ({
    items,
    put,
    take,
    full: items.length >= MOST,
    has: (id) => items.some((p) => p.id === id),
    /** Priced things go in the bag. Anything without a price stays on the tray. */
    bagAll() {
      const priced = items.filter((p) => p.price != null && !p.soldOut);
      priced.forEach((p) => addToCart(p));
      setItems((list) => list.filter((p) => !priced.includes(p)));
      if (priced.length) openCart();
    },
  }), [items, put, take, addToCart, openCart]);

  return <TrayContext.Provider value={value}>{children}</TrayContext.Provider>;
}

export const useTray = () => useContext(TrayContext);
