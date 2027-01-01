import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart, priceLabel, priceText } from "../context/CartContext.jsx";
import { closeUp, pathFor } from "../data/products.js";
import { standing } from "../lib/size.js";
import { Check, Plus } from "./Icons.jsx";

const cutHeight = (product, square) => `${standing(product) * (square ? 1.25 : 1)}%`;

/** `near` opens the item on its shelf instead of its own page. `square` suits low, wide pieces such as pots. The cut-out stays the same size on the page. */
export default function ProductCard({ product, square = false, near = false }) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);
  const asking = product.soldOut || product.price == null; // nothing to add to the bag

  const to = near && product.cut ? closeUp(product) : product.fromStock ? null : pathFor(product);

  const add = () => {
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1600);
  };

  return (
    <article className="group relative">
      <div className={`relative overflow-hidden rounded-media bg-white ${square ? "aspect-square" : "aspect-[4/5]"}`}>
        {product.cut ? (
          <div className={`absolute inset-x-[9%] bottom-[14%] top-[10%] flex items-end justify-center max-sm:bottom-[8%] ${square ? "max-sm:top-[32%]" : "max-sm:top-[22%]"}`}>
            <img
              src={product.cut}
              alt=""
              loading="lazy"
              className="max-w-full object-contain object-bottom transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              style={{ height: cutHeight(product, square), transformOrigin: "50% 100%" }}
            />
          </div>
        ) : product.image ? (
          <img src={product.image} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
        ) : (
          <p className="title-md absolute inset-x-5 bottom-5 text-mute">{product.name}</p>
        )}
      </div>

      <div className="mt-4 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="font-medium">
            {to ? (
              <Link to={to} state={near ? { near: true } : undefined} className="after:absolute after:inset-0 after:rounded-media">{product.name}</Link>
            ) : (
              product.name
            )}
          </h3>
          {product.tagline && <p className="mt-0.5 line-clamp-2 text-[15px] text-mute max-sm:hidden">{product.tagline}</p>}
          {asking && <p className="mt-0.5 text-sm text-mute sm:hidden">{priceLabel(product)}</p>}
        </div>
        <p className={`shrink-0 text-right max-sm:text-[15px] ${asking ? "text-mute max-sm:hidden" : ""}`}>
          {!asking && product.mrp > product.price && <s className="mr-2 text-mute max-sm:block max-sm:mr-0">{priceText(product.mrp)}</s>}
          {priceLabel(product)}
        </p>
      </div>

      {!asking && (
        <button
          type="button"
          onClick={add}
          aria-label={`Add ${product.name} to bag`}
          className={`absolute right-2.5 top-2.5 z-10 grid h-11 w-11 place-items-center rounded-panel transition-colors ${
            added ? "bg-forest text-white" : "bg-stage text-ink hover:bg-forest hover:text-white"
          }`}
        >
          {added ? <Check /> : <Plus />}
        </button>
      )}
    </article>
  );
}
