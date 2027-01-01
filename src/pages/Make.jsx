import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useCatalogue } from "../lib/useCatalogue.js";
import { useCart, formatINR, priceText } from "../context/CartContext.jsx";
import { MOST, chosen, idea, fromAbove, miniDepth, miniSize, miniSpot, opening, parts, plantSize, read, room, sandColour, freeSpot, tooBig, write } from "../lib/make.js";
import { slugOf, smallCut } from "../lib/size.js";
import { create, creating } from "../lib/create.js";
import { keepLayout } from "../lib/layouts.js";
import { H, W, draw } from "../components/make/draw.js";
import AsciiMap from "../components/make/AsciiMap.jsx";
import Footer from "../components/Footer.jsx";
import { Check, Close } from "../components/Icons.jsx";

const TABS = [["pots", "Pot"], ["plants", "Plants"], ["minis", "Miniature"], ["sands", "Sand"]];
const petals = (id) => 5 + ([...String(id)].reduce((n, c) => n + c.charCodeAt(0), 0) % 5);
const words = (n) => ["no plants", "one plant", "two plants", "three plants"][n];

export default function Make() {
  const catalogue = useCatalogue();
  const { loading, error } = catalogue;
  const stock = useMemo(() => parts(catalogue), [catalogue]);
  const ready = stock.pots.length > 0;
  const [query, setQuery] = useSearchParams();
  const [layout, setLayout] = useState(null);
  const [tab, setTab] = useState("plants");
  const [picture, setPicture] = useState(null); // { state: "making" | "done" | "failed", url, text }
  const [showing, setShowing] = useState("layout");
  const { addToCart, openCart } = useCart();
  const canvas = useRef(null);
  const turn = useRef(0);

  // Open with what the address says, or with an idea. Never an empty table.
  useEffect(() => {
    if (!ready || layout) return;
    const asked = read(query, stock);
    if (!chosen(asked).length) return setLayout(idea(stock));
    if (!asked.pot) asked.pot = stock.pots.find((p) => room(p) >= Math.max(1, asked.plants.length)) || stock.pots[0];
    setLayout(asked);
  }, [ready, layout, query, stock]);

  useEffect(() => {
    if (!layout) return;
    const mine = ++turn.current;
    draw(canvas.current, layout, () => mine === turn.current).catch(() => {});
    const save = setTimeout(() => setQuery(write(layout), { replace: true, preventScrollReset: true }), 300);
    return () => clearTimeout(save);
  }, [layout, setQuery]);

  /** Any change to the layout goes back to the free preview. A finished picture shows one layout only. */
  const change = useCallback((fn) => {
    setLayout((l) => ({ ...l, ...fn(l) }));
    setPicture((p) => (p?.state === "making" ? p : null));
    setShowing("layout");
  }, []);

  const pick = (kind, product) => change((l) => {
    if (kind === "pots") return { pot: product };
    if (kind === "sands") return { sand: l.sand?.id === product?.id ? null : product };
    if (kind === "minis") return { mini: l.mini?.product.id === product.id ? null : { product, x: l.mini?.x ?? miniSpot.x, y: l.mini?.y ?? miniSpot.y } };
    const now = l.plants.map((p) => p.product);
    if (now.some((p) => p.id === product.id)) return { plants: l.plants.filter((p) => p.product.id !== product.id) };
    if (now.length >= MOST) return { plants: l.plants.map((p, i) => (i === MOST - 1 ? { ...p, product } : p)) };
    return { plants: [...l.plants, { product, ...freeSpot(l.plants) }] };
  });

  const move = useCallback((key, x, y) => change((l) =>
    key === "mini" ? { mini: { ...l.mini, x, y } } : { plants: l.plants.map((p) => (p.product.id === key ? { ...p, x, y } : p)) }
  ), [change]);

  const shape = useMemo(() => fromAbove(layout?.pot), [layout?.pot]);
  const things = useMemo(() => {
    if (!layout?.pot) return [];
    const share = opening(layout.pot);
    const size = (w) => Math.max(0.16, Math.min(0.4, w / share));
    return [
      ...(layout.mini ? [{ key: "mini", label: "M", mini: true, name: layout.mini.product.name, x: layout.mini.x, y: layout.mini.y, r: Math.min(layout.mini.product.widthIn ? 0.4 : 0.24, size(miniSize(layout.pot, layout.mini.product).width)), long: miniDepth(layout.pot, layout.mini.product) / miniSize(layout.pot, layout.mini.product).width, colour: "#8a5a2b" }] : []),
      ...layout.plants.map(({ product, x, y }, i) => {
        const { width, colour } = plantSize(layout.pot, product);
        return { key: product.id, label: String(i + 1), name: product.name, x, y, r: size(width * 0.66), colour, petals: petals(product.id) };
      }),
    ];
  }, [layout]);

  const list = layout ? chosen(layout) : [];
  const priced = list.filter((p) => p.price != null);
  const total = priced.reduce((sum, p) => sum + p.price, 0);
  const crowded = layout?.pot && layout.plants.length > room(layout.pot);
  const isOn = (kind, p) => !!layout && (kind === "plants" ? layout.plants.some((x) => x.product.id === p.id) : { pots: layout.pot, minis: layout.mini?.product, sands: layout.sand }[kind]?.id === p.id);

  const make = async () => {
    setPicture({ state: "making" });
    try {
      const url = await create(canvas.current, layout);
      setPicture({ state: "done", url });
      setShowing("picture");
    } catch (e) {
      setPicture({ state: "failed", text: e.message });
    }
  };
  const save = () => canvas.current.toBlob((blob) => {
    const a = Object.assign(document.createElement("a"), { href: URL.createObjectURL(blob), download: "my-pot.jpg" });
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }, "image/jpeg", 0.92);

  const bagAll = () => {
    keepLayout(priced.map((p) => p.id), `${location.origin}/make?${write(layout)}`);
    priced.forEach((p) => addToCart(p));
    openCart();
  };

  const making = picture?.state === "making";
  const tag = (kind, i) => ({ pots: "Pot", minis: "M", sands: "Sand" }[kind] ?? i + 1);

  return (
    <main>
      <section className="pb-[clamp(72px,9vw,144px)] pt-[92px] lg:pt-[112px]">
        <div className="wrap">
          <div className="flex items-end justify-between gap-6">
            <div className="lg:flex lg:items-baseline lg:gap-5">
              <h1 className="title-lg">Make your own</h1>
              <p className="text-mute max-lg:hidden">Choose the pieces, then move them round the map.</p>
            </div>
            <button type="button" disabled={!ready || making} onClick={() => { setLayout(idea(stock)); setPicture(null); setShowing("layout"); }} className="btn btn-light shrink-0 disabled:opacity-50">Surprise me</button>
          </div>

          {!ready ? (
            <p className="title-md py-40 text-center text-mute" role="status">{loading ? "Fetching what's in stock" : error ? "We can't reach the stock list right now. Try again in a moment." : "Nothing to plant today."}</p>
          ) : (
            <div className="mt-6 grid gap-3 lg:grid-cols-[minmax(0,1.62fr)_minmax(0,1fr)] lg:grid-rows-[auto_1fr] lg:gap-5">
                <div className="relative min-w-0 overflow-hidden rounded-media bg-white max-lg:sticky max-lg:top-[68px] max-lg:z-10">
                  <canvas ref={canvas} width={W} height={H} className="block h-auto w-full" role="img"
                    aria-label={layout ? `Preview: ${list.map((p) => p.name).join(", ")}` : "Preview"} />
                  {picture?.url && (
                    <img src={picture.url} alt="Your pot, as a finished picture" className="absolute inset-0 h-full w-full object-cover transition-opacity duration-500" style={{ opacity: showing === "picture" ? 1 : 0 }} />
                  )}
                  {making && <div className="make-wait" role="status"><span>Making your picture. This takes about half a minute.</span></div>}
                  {picture?.url && (
                    <div className="panel absolute bottom-3 left-3 flex p-1" role="group" aria-label="Show">
                      {[["layout", "Layout"], ["picture", "Picture"]].map(([id, label]) => (
                        <button key={id} type="button" aria-pressed={showing === id} onClick={() => setShowing(id)} className={`h-11 rounded-lg px-4 text-[15px] ${showing === id ? "bg-forest text-white" : "hover:bg-stage"}`}>{label}</button>
                      ))}
                    </div>
                  )}
                </div>

                <div className="panel min-w-0 p-1.5 max-lg:order-3" style={{ borderRadius: 20 }}>
                  <div className="flex overflow-x-auto scrollbar-hide" role="tablist" aria-label="Pieces">
                    {TABS.map(([id, label]) => (
                      <button key={id} type="button" role="tab" aria-selected={tab === id} aria-controls="pieces" onClick={() => setTab(id)}
                        className={`h-11 shrink-0 rounded-[14px] px-4 text-[15px] transition-colors max-sm:flex-1 max-sm:px-2 ${tab === id ? "bg-forest text-white" : "hover:bg-stage"}`}>
                        {label}
                      </button>
                    ))}
                  </div>
                  <ul id="pieces" key={tab} role="tabpanel" className="pieces scrollbar-hide">
                    {tab === "sands" && (
                      <li><Piece name="Plain grit" on={!layout?.sand} onClick={() => pick("sands", null)}><span className="h-12 w-12 rounded-full" style={{ background: sandColour(null) }} /></Piece></li>
                    )}
                    {stock[tab].map((p) => (
                      <li key={p.id}>
                        <Piece name={p.name} price={p.price} on={isOn(tab, p)} onClick={() => pick(tab, p)}>
                          {tab === "sands"
                            ? <span className="h-12 w-12 rounded-full" style={{ background: sandColour(p) }} />
                            : <img src={tab === "plants" ? `/images/lift/${slugOf(p)}.webp` : smallCut(p)} alt="" loading="lazy" className="max-h-full max-w-full object-contain" />}
                        </Piece>
                      </li>
                    ))}
                  </ul>
                  <p className="px-3 pb-2 text-sm text-mute">
                    {tab === "plants"
                      ? layout?.plants.length >= MOST ? "Three is the most, so the next one replaces number 3." : "Choose up to three."
                      : tab === "minis" ? "Choose one, or none." : tab === "sands" ? "Colours the top layer." : "The map changes shape with the pot."}
                  </p>
                </div>

              <div className="panel min-w-0 self-start p-4 max-lg:order-2 sm:p-6 lg:col-start-2 lg:row-span-2 lg:row-start-1" style={{ borderRadius: 20 }}>
                <p className="flex justify-between text-sm text-mute"><span>From above</span><span>Drag to move</span></p>
                <AsciiMap things={things} shape={shape} sand={sandColour(layout?.sand)} onMove={move} />
                {layout?.pot && tooBig(layout.pot, layout.mini?.product) && <p className="mt-1 text-sm text-ink">{layout.mini.product.name} is too big for this pot. Try a smaller miniature or a bigger pot.</p>}
                {crowded && <p className="mt-1 text-sm text-ink">This pot is happiest with {words(room(layout.pot))}.</p>}

                <ul className="mt-4 border-t border-line">
                  {layout && [["pots", layout.pot], ...layout.plants.map((p) => ["plants", p.product]), ["minis", layout.mini?.product], ["sands", layout.sand]]
                    .filter(([, p]) => p)
                    .map(([kind, p], i) => (
                      <li key={kind + p.id} className="flex min-h-11 items-center gap-3 border-b border-line text-[15px]">
                        <span className="w-9 shrink-0 text-mute">{tag(kind, i - 1)}</span>
                        <span className="min-w-0 flex-1 truncate">{p.name}</span>
                        <span className="shrink-0">{priceText(p.price)}</span>
                        {kind === "pots" ? <span className="w-8 shrink-0" /> : (
                          <button type="button" onClick={() => pick(kind, p)} aria-label={`Take out ${p.name}`} className="-mr-3 grid h-11 w-11 shrink-0 place-items-center text-mute transition-colors hover:text-ink"><Close /></button>
                        )}
                      </li>
                    ))}
                </ul>
                <p className="title-md mt-4 flex justify-between">
                  <span>Total</span>
                  <span>{formatINR(total)}{priced.length < list.length && <span className="text-mute"> and {list.length - priced.length} to ask about</span>}</span>
                </p>

                <div className="mt-5 grid gap-2 sm:grid-cols-2">
                  <CreateButton onClick={make} busy={making} done={picture?.state === "done"} />
                  {showing === "picture" && picture?.url
                    ? <a className="btn bg-stage" href={picture.url} target="_blank" rel="noopener noreferrer">Open to save</a>
                    : <button type="button" className="btn bg-stage" onClick={save}>Save preview</button>}
                  <button type="button" disabled={!priced.length} className="btn btn-primary sm:col-span-2" onClick={bagAll}>Add all to bag</button>
                </div>
                {picture?.state === "failed" && <p className="mt-3 text-[15px]" role="alert">{picture.text}</p>}
                <p className="mt-4 text-sm text-mute">Sizes are a guide. We check the fit before planting.</p>
              </div>
            </div>
          )}
        </div>
      </section>
      <Footer />
    </main>
  );
}

function Piece({ name, price, on, onClick, children }) {
  return (
    <button type="button" aria-pressed={on} onClick={onClick} className="piece">
      <span className="piece-stage">{children}{on && <span className="piece-on"><Check /></span>}</span>
      <span className="block w-full truncate text-sm">{name}</span>
      {price !== undefined && <span className="text-sm text-mute">{priceText(price)}</span>}
    </button>
  );
}

/** Makes one finished picture of the layout. Shown to customers only when the shop has switched it on. */
function CreateButton({ onClick, busy, done }) {
  const [on, setOn] = useState(null);
  useEffect(() => { creating().then(setOn); }, []);
  if (on === null || (!on && !import.meta.env.DEV)) return null;
  return (
    <button type="button" className="btn bg-stage disabled:opacity-50" disabled={!on || busy || done} onClick={onClick}
      title={on ? undefined : "Needs MAGNIFIC_API_KEY. Customers don't see this button until it is set."}>
      {busy ? "Making it" : done ? "Picture ready" : on ? "Create picture" : "Create (needs key)"}
    </button>
  );
}
