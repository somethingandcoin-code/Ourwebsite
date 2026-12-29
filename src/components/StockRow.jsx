import { useState } from "react";
import { useCart, priceText } from "../context/CartContext.jsx";
import { Check, Plus } from "./Icons.jsx";

/** A listing with no photo yet reads better as a line of text than an empty tile. */
export default function StockRow({ product }) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);
  return (
    <li className="flex items-center gap-4 border-t border-line py-3">
      <div className="min-w-0 flex-1">
        <h3 className="font-medium">{product.name}</h3>
        {product.tagline && <p className="text-[15px] text-mute max-sm:hidden">{product.tagline}</p>}
      </div>
      <p className={product.price == null ? "text-mute" : ""}>{priceText(product.price)}</p>
      {product.price != null && (
        <button
          type="button"
          aria-label={`Add ${product.name} to bag`}
          onClick={() => { addToCart(product); setAdded(true); setTimeout(() => setAdded(false), 1600); }}
          className={`grid h-11 w-11 shrink-0 place-items-center rounded-panel transition-colors ${added ? "bg-forest text-white" : "bg-white hover:bg-forest hover:text-white"}`}
        >
          {added ? <Check /> : <Plus />}
        </button>
      )}
    </li>
  );
}
