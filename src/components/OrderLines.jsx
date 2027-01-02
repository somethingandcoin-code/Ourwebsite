import { products } from "../data/products.js";
import { formatINR } from "../context/CartContext.jsx";

/** Billing-app listings have no finish to choose. */
export const finish = (i) => (i.color && i.color !== "Default" ? i.color : "");
/** Older saved bags hold outdated photos, so read the picture from the catalogue. */
export const pictureOf = (item) => products.find((p) => p.id === item.id)?.image || item.image;

/** One thing in an order, for reading only. */
export function BagLine({ item }) {
  const image = pictureOf(item);
  return (
    <li className="flex items-center gap-3.5 border-t border-line py-3">
      <span className="grid h-16 w-16 shrink-0 place-items-center rounded-panel bg-stage p-1.5">
        {image && <img src={image} alt="" className="max-h-full max-w-full rounded-lg object-contain" />}
      </span>
      <span className="min-w-0 flex-1 text-[15px]">
        <span className="block font-medium">{item.name}</span>
        <span className="text-mute">{[finish(item), `Quantity ${item.quantity}`].filter(Boolean).join(", ")}</span>
      </span>
      <span className="shrink-0 text-[15px] tnum">{formatINR(item.price * item.quantity)}</span>
    </li>
  );
}

export const Row = ({ label, children }) => (
  <div className="flex justify-between gap-4 py-1.5 text-[15px]"><dt className="text-mute">{label}</dt><dd className="text-right tnum">{children}</dd></div>
);
