import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCatalogue } from "../lib/useCatalogue.js";
import { priceLabel } from "../context/CartContext.jsx";
import { factsFor } from "../data/plantFacts.js";
import { closeUp, pathFor } from "../data/products.js";
import { slugOf, smallCut } from "../lib/size.js";
import { Close, Right, Search } from "./Icons.jsx";

const IDEAS = [
  ["/shop?for=soft", "Plants for softer light"],
  ["/shop?for=pets", "Plants listed as non-toxic to pets"],
  ["/shop?for=cactus", "Cacti"],
  ["/shop?for=low", "Plants under ₹200"],
];
const PAGES = [
  ["/make", "Make your own", "arrange combine design preview pot"],
  ["/pots", "Custom pots", "3d print printed made to order"],
  ["/care", "Care guide", "water light soil how to look after"],
  ["/about", "About us", "story who bengaluru"],
];
const plain = (s) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[’']/g, "");

/** One box for the whole shop. Choosing a plant walks you straight to it on its shelf. */
export default function SearchPanel({ onClose }) {
  const catalogue = useCatalogue();
  const go = useNavigate();
  const [query, setQuery] = useState("");
  const [at, setAt] = useState(0);
  const box = useRef(null);

  const everything = useMemo(() => {
    const { plants, extraPlants, extraOther, sets, extraSets } = catalogue;
    const item = (p, room, where) => {
      const facts = factsFor(p);
      return {
        key: p.id, name: p.name, note: `${where}, ${priceLabel(p)}`, img: slugOf(p) && room ? smallCut(p) : p.image,
        to: room && p.cut ? closeUp(p) : p.fromStock ? `${room || "/shop"}?q=${encodeURIComponent(p.name)}` : pathFor(p),
        words: plain(`${p.name} ${where} ${facts?.botanical || ""} ${facts?.kind || ""} ${facts?.known || ""}`), first: plain(p.name),
      };
    };
    return [
      ...[...plants, ...extraPlants].map((p) => item(p, "/shop", "Succulent")),
      ...extraOther.map((p) => (p.category === "pots" ? item(p, "/shop/pots", "Pot") : item(p, "/shop/miniatures", "Miniature"))),
      ...[...sets, ...extraSets].filter((p) => !p.fromStock).map((p) => item(p, null, "Set")),
      ...PAGES.map(([to, name, words]) => ({ key: to, name, note: "Page", to, words: plain(`${name} ${words}`), first: plain(name) })),
    ];
  }, [catalogue]);

  const words = plain(query).split(/\s+/).filter(Boolean);
  const found = words.length
    ? everything.filter((e) => words.every((w) => e.words.includes(w)))
        .sort((a, b) => b.first.startsWith(words[0]) - a.first.startsWith(words[0]) || b.first.includes(words[0]) - a.first.includes(words[0]))
        .slice(0, 8)
    : IDEAS.map(([to, name]) => ({ key: to, name, to }));

  useEffect(() => {
    const before = document.activeElement;
    document.documentElement.style.overflow = "hidden";
    return () => { document.documentElement.style.overflow = ""; before?.focus?.({ preventScroll: true }); };
  }, []);
  useEffect(() => { box.current?.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: "nearest" }); }, [at]);

  const choose = (entry) => { if (entry) { onClose(); go(entry.to); } };
  const key = (e) => {
    if (e.key === "Escape") { e.stopPropagation(); onClose(); }
    else if (e.key === "ArrowDown") { e.preventDefault(); setAt((n) => Math.min(found.length - 1, n + 1)); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setAt((n) => Math.max(0, n - 1)); }
    else if (e.key === "Enter") { e.preventDefault(); choose(found[at]); }
    else if (e.key === "Tab") {
      const stops = [...box.current.querySelectorAll("input, button:not([tabindex='-1'])")];
      const next = stops[(stops.indexOf(document.activeElement) + (e.shiftKey ? -1 : 1) + stops.length) % stops.length];
      e.preventDefault();
      next.focus();
    }
  };

  return (
    <div className="fixed inset-0 z-[95] flex justify-center px-3 pt-3 lg:pt-[12vh]" role="dialog" aria-modal="true" aria-label="Search the shop" onKeyDown={key}>
      <button type="button" tabIndex={-1} aria-label="Close search" className="absolute inset-0 animate-fade-in bg-ink/35" onClick={onClose} />
      <div ref={box} className="search-box relative flex h-fit max-h-[min(620px,calc(100svh-24px))] w-full max-w-[620px] flex-col overflow-hidden rounded-media bg-white shadow-drawer">
        <div className="flex items-center gap-3 border-b border-line py-2 pl-5 pr-2">
          <span className="text-mute"><Search /></span>
          <input autoFocus type="text" enterKeyHint="search" autoComplete="off" value={query} placeholder="Find a plant, pot or miniature"
            role="combobox" aria-expanded="true" aria-controls="search-results" aria-label="Search the shop" aria-activedescendant={found[at] ? `found-${at}` : undefined}
            onChange={(e) => { setQuery(e.target.value); setAt(0); }}
            className="h-12 min-w-0 flex-1 bg-transparent text-[17px] outline-none placeholder:text-mute" />
          <button type="button" onClick={onClose} aria-label="Close search" className="grid h-11 w-11 place-items-center rounded-lg text-mute transition-colors hover:bg-stage hover:text-ink"><Close /></button>
        </div>
        <ul id="search-results" role="listbox" aria-label={words.length ? "Results" : "Ideas"} className="min-h-0 overflow-y-auto overscroll-contain p-2">
          {found.map((e, i) => (
            <li key={e.key} id={`found-${i}`} role="option" aria-selected={i === at} onPointerMove={() => setAt(i)} onClick={() => choose(e)}
              className={`flex min-h-[56px] cursor-pointer items-center gap-4 rounded-panel px-3 py-1.5 ${i === at ? "bg-stage" : ""}`}>
              {e.img && <img src={e.img} alt="" className="h-11 w-12 shrink-0 object-contain object-bottom" />}
              <span className="min-w-0 flex-1"><span className="block truncate">{e.name}</span>{e.note && <span className="block text-sm text-mute">{e.note}</span>}</span>
              <span className={`text-mute transition-opacity ${i === at ? "" : "opacity-0"}`}><Right /></span>
            </li>
          ))}
          {!found.length && <li className="px-3 py-8 text-center text-mute">{catalogue.loading ? "Fetching what's in stock" : `Nothing called "${query.trim()}". Try a shorter word.`}</li>}
        </ul>
      </div>
    </div>
  );
}
