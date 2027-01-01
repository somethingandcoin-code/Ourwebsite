import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { useCart, priceLabel, priceText } from "../../context/CartContext.jsx";
import { useTray } from "../../context/TrayContext.jsx";
import { airLine, factsFor, petsLine, SOURCES } from "../../data/plantFacts.js";
import { canMake, linkFor } from "../../lib/make.js";
import { whatsapp } from "../../lib/links.js";
import { smallCut } from "../../lib/size.js";
import { Left, Right } from "../Icons.jsx";
import { fly } from "./Room.jsx";

/** What stands beside a plant while the camera is on it. On a phone it comes up from below. */
export default function CloseUp({ product, place, one, button, onStep, onClose }) {
  const { addToCart } = useCart();
  const { put, take, has, full } = useTray();
  const back = useRef(null);
  const scroll = useRef(null);
  const facts = factsFor(product);
  const on = has(product.id);
  const asking = product.soldOut || product.price == null;

  useEffect(() => { back.current?.focus({ preventScroll: true }); }, []);
  useEffect(() => { scroll.current?.scrollTo(0, 0); }, [product.id]);
  useEffect(() => {
    const root = document.documentElement;
    root.dataset.near = "";
    return () => { delete root.dataset.near; };
  }, []);
  useEffect(() => {
    const key = (e) => {
      if (document.querySelector('[aria-modal="true"]')) return;
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight" && !one) onStep(1);
      else if (e.key === "ArrowLeft" && !one) onStep(-1);
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [onClose, onStep, one]);

  const pick = () => {
    if (on) return take(product.id);
    const from = button(product.id).getBoundingClientRect();
    put(product);
    if (matchMedia("(max-width: 899px)").matches) onClose(); // the tray is behind the sheet on a phone
    requestAnimationFrame(() => fly(from, smallCut(product)));
  };

  const rows = facts
    ? [["Known for", facts.known], ["Light", facts.light], ["Water", facts.water], ["Pets", petsLine(facts)], ["Air", airLine(facts)], facts.from && ["From", facts.from]].filter(Boolean)
    : [];

  return (
    <aside role="dialog" aria-label={product.name} className="near-card" data-short={facts ? undefined : ""}>
      <div className="flex items-center justify-between p-2 pb-0">
        <button ref={back} type="button" onClick={onClose} className="near-tool gap-2 pl-3 pr-4"><Left /> Back to the shelf</button>
        {!one && (
          <div className="flex items-center">
            <button type="button" onClick={() => onStep(-1)} aria-label="The one before" className="near-tool w-11"><Left /></button>
            <span className="tnum text-sm text-mute max-sm:hidden">{place[0]} of {place[1]}</span>
            <button type="button" onClick={() => onStep(1)} aria-label="The next one" className="near-tool w-11"><Right /></button>
          </div>
        )}
      </div>

      <div ref={scroll} tabIndex={-1} className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 pb-5 pt-3 outline-none">
        <div key={product.id} className="near-text">
          <h2 className="title-lg !text-[clamp(1.5rem,2.3vw,2rem)]">{product.name}</h2>
          {facts?.botanical && <p className="mt-1.5 text-[15px] text-mute">{facts.botanical}</p>}
          <p className="mt-3 text-lg font-medium">
            {priceLabel(product)}
            {!asking && product.mrp > product.price && <s className="ml-2 font-normal text-mute">{priceText(product.mrp)}</s>}
          </p>
          {(facts?.what || product.tagline) && <p className="mt-4">{facts?.what || product.tagline}</p>}
          {rows.length > 0 && (
            <dl className="mt-5">
              {rows.map(([k, v]) => (
                <div key={k} className="grid grid-cols-[84px_1fr] gap-3 border-t border-line py-3 text-[15px]">
                  <dt className="text-mute">{k}</dt><dd>{v}</dd>
                </div>
              ))}
            </dl>
          )}
          {canMake(product) && (
            <Link to={linkFor([product])} className={`group flex min-h-[52px] items-center justify-between gap-3 rounded-panel bg-stage px-4 font-medium transition-colors hover:bg-line ${facts ? "mt-3" : "mt-6"}`}>
              {product.category === "pots" ? "See it planted" : "Try it in a pot"}
              <span className="transition-transform duration-200 ease-out group-hover:translate-x-0.5"><Right /></span>
            </Link>
          )}
          {facts && (
            <p className="mt-3 flex flex-wrap gap-x-4 text-sm text-mute">
              {SOURCES.map(([label, href]) => <a key={href} href={href} target="_blank" rel="noopener noreferrer" className="link py-1.5">{label}</a>)}
            </p>
          )}
          {/* Led to the single-plant page, which is switched off (see App.jsx)
          {!product.fromStock && <Link to={pathFor(product)} className="link mt-3 inline-block py-1.5 text-[15px]">More photos</Link>} */}
        </div>
      </div>

      <div className="flex gap-2 border-t border-line p-3">
        <button type="button" disabled={!on && full} onClick={pick} className={`btn flex-1 px-4 ${on ? "bg-stage" : "btn-primary"} disabled:opacity-50`}>
          {on ? "Take off the tray" : full ? "Your tray is full" : "Put on tray"}
        </button>
        {asking ? (
          <a className="btn flex-1 bg-stage px-4" target="_blank" rel="noopener noreferrer"
            href={whatsapp(product.soldOut ? `Hi Something & Co! When will the ${product.name} be back?` : `Hi Something & Co! Is the ${product.name} available, and what does it cost?`)}>
            Ask us
          </a>
        ) : (
          <button type="button" className="btn flex-1 bg-stage px-4" onClick={() => addToCart(product)}>Add to bag</button>
        )}
      </div>
    </aside>
  );
}
