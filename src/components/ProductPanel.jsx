import { Fragment, useState } from "react";
import { Link } from "react-router-dom";
import { setCategories } from "../data/products.js";
import { whatsapp } from "../lib/links.js";
import { useCart, priceLabel } from "../context/CartContext.jsx";
import Quantity from "./Quantity.jsx";
import { Left, WhatsApp } from "./Icons.jsx";

export default function ProductPanel({ product, pager, back }) {
  const { addToCart } = useCart();
  const [color, setColor] = useState(product.colors[0].name);
  const [qty, setQty] = useState(1);
  const type = setCategories.find((c) => c.id === product.category)?.label;
  const facts = product.category === "plants" ? [["Light", product.light], ["Water", product.water]] : [["Type", type]];

  return (
    <div className="lg:pointer-events-none lg:absolute lg:inset-0 lg:z-20">
      <div className="wrap flex h-full flex-col max-lg:pt-4 lg:justify-center lg:pt-16">
        <div className="animate-rise lg:pointer-events-auto lg:w-[min(27vw,400px)]">
          <div className="flex items-center justify-between">
            <Link to={back.to} className="inline-flex min-h-11 items-center gap-1.5 text-sm text-mute transition-colors hover:text-ink">
              <Left /> {back.label}
            </Link>
            {pager}
          </div>
          <h1 className="title-lg mt-2">{product.name}</h1>
          <p className="mt-3 text-mute">{product.tagline}</p>

          <dl className="mt-8 grid grid-cols-[88px_1fr] items-center gap-y-3 text-[15px]">
            <dt className="text-mute">Price</dt>
            <dd className="font-medium tnum">{priceLabel(product)}</dd>
            {facts.map(([k, v]) => (
              <Fragment key={k}><dt className="text-mute">{k}</dt><dd>{v}</dd></Fragment>
            ))}
            <dt className="text-mute">{product.colors.length > 1 ? "Finish" : "Pot"}</dt>
            <dd className="flex items-center gap-1">
              {product.colors.length > 1 && <span className="-ml-2 flex">
                {product.colors.map((c) => (
                  <button
                    key={c.name}
                    type="button"
                    onClick={() => setColor(c.name)}
                    aria-label={c.name}
                    aria-pressed={color === c.name}
                    className="grid h-10 w-9 place-items-center"
                  >
                    <span
                      className={`h-[22px] w-[22px] rounded-full ring-1 ring-offset-[3px] ring-offset-stage transition-shadow ${
                        color === c.name ? "ring-ink" : "ring-transparent"
                      }`}
                      style={{ backgroundColor: c.hex, boxShadow: color === c.name ? undefined : "inset 0 0 0 1px rgba(12,23,20,.12)" }}
                    />
                  </button>
                ))}
              </span>}
              <span>{color}</span>
            </dd>
          </dl>

          {product.soldOut || product.price == null ? (
            <a
              href={whatsapp(product.soldOut
                ? `Hi Something & Co! When will the ${product.name} be back?`
                : `Hi Something & Co! Is the ${product.name} available, and what does it cost?`)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary mt-8 w-full"
            >
              <WhatsApp /> {product.soldOut ? "Ask when it's back" : "Ask about this plant"}
            </a>
          ) : (
            <div className="mt-8 flex gap-2">
              <Quantity value={qty} onChange={setQty} />
              <button
                type="button"
                onClick={() => addToCart(product, { color, quantity: qty, openDrawer: true })}
                className="btn btn-primary flex-1"
              >
                Add to bag
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
