import {
  createContext,
  useContext,
  useMemo,
  useState,
  useCallback,
  useEffect,
  useRef,
} from "react";

const CartContext = createContext(null);

const STORAGE_KEY = "sco_cart_v1";

/** Spend this much to unlock complimentary gift wrap + care card. */
export const FREE_GIFT_THRESHOLD = 1500;

function loadInitial() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(loadInitial);
  const [isOpen, setIsOpen] = useState(false);
  const [justAdded, setJustAdded] = useState(null);
  const [removed, setRemoved] = useState(null); // { item, at }: the last thing taken out, so it can go back
  const toastTimer = useRef(null);

  // Persist cart across reloads.
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      /* storage unavailable — ignore */
    }
  }, [items]);

  const openCart = useCallback(() => setIsOpen(true), []);
  const closeCart = useCallback(() => { setIsOpen(false); setRemoved(null); }, []);

  const pingToast = useCallback((payload) => {
    setJustAdded(payload);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setJustAdded(null), 5000);
  }, []);

  const addToCart = useCallback(
    (product, options = {}) => {
      const color = options.color || product.colors?.[0]?.name || "Default";
      const qty = Math.max(1, options.quantity || 1);
      const openDrawer = options.openDrawer ?? false;
      const key = `${product.id}__${color}`;

      setItems((prev) => {
        const existing = prev.find((i) => i.key === key);
        if (existing) {
          return prev.map((i) =>
            i.key === key ? { ...i, quantity: i.quantity + qty } : i
          );
        }
        return [
          ...prev,
          {
            key,
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            color,
            quantity: qty,
          },
        ];
      });

      if (openDrawer) setIsOpen(true);
      pingToast({ name: product.name, image: product.image, color });
    },
    [pingToast]
  );

  const removeFromCart = useCallback((key) => {
    const at = items.findIndex((i) => i.key === key);
    if (at < 0) return;
    setRemoved({ item: items[at], at });
    setItems(items.filter((i) => i.key !== key));
  }, [items]);

  const undoRemove = useCallback(() => {
    if (!removed) return;
    setItems((prev) => prev.some((i) => i.key === removed.item.key) ? prev : [...prev.slice(0, removed.at), removed.item, ...prev.slice(removed.at)]);
    setRemoved(null);
  }, [removed]);

  const updateQuantity = useCallback((key, quantity) => {
    if (quantity <= 0) return removeFromCart(key);
    setItems((prev) => prev.map((i) => (i.key === key ? { ...i, quantity } : i)));
  }, [removeFromCart]);

  /** Brings saved prices up to date: [{ id, price }]. */
  const setPrices = useCallback((prices) => {
    const now = new Map(prices.map((p) => [p.id, p.price]));
    setItems((prev) => prev.map((i) => (now.has(i.id) ? { ...i, price: now.get(i.id) } : i)));
  }, []);

  const clearCart = useCallback(() => setItems([]), []);

  const count = useMemo(
    () => items.reduce((sum, i) => sum + i.quantity, 0),
    [items]
  );

  const subtotal = useMemo(
    () => items.reduce((sum, i) => sum + i.price * i.quantity, 0),
    [items]
  );

  const value = useMemo(
    () => ({
      items,
      count,
      subtotal,
      isOpen,
      justAdded,
      openCart,
      closeCart,
      addToCart,
      removed,
      removeFromCart,
      undoRemove,
      updateQuantity,
      setPrices,
      clearCart,
    }),
    [
      items,
      count,
      subtotal,
      isOpen,
      justAdded,
      openCart,
      closeCart,
      addToCart,
      removed,
      removeFromCart,
      undoRemove,
      updateQuantity,
      setPrices,
      clearCart,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}

export function formatINR(amount) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

/** Pieces without a price yet are sold by asking. */
export const priceText = (amount) => (amount == null ? "Ask for price" : formatINR(amount));
export const priceLabel = (product) => (product.soldOut ? "Sold out" : priceText(product.price));
