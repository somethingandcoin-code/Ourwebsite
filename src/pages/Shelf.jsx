import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useCatalogue } from "../lib/useCatalogue.js";
import { useTray } from "../context/TrayContext.jsx";
import { whatsapp } from "../lib/links.js";
import Room from "../components/room/Room.jsx";
import StockRow from "../components/StockRow.jsx";
import ProductCard from "../components/ProductCard.jsx";
import Footer from "../components/Footer.jsx";
import { Down, Search } from "../components/Icons.jsx";

// Things without a price always sort last.
const byPrice = (dir) => (a, b) => (a.price == null) - (b.price == null) || dir * ((a.price ?? 0) - (b.price ?? 0));
const SORTS = {
  featured: ["Featured", () => 0],
  "price-asc": ["Price, low to high", byPrice(1)],
  "price-desc": ["Price, high to low", byPrice(-1)],
  name: ["Name", (a, b) => a.name.localeCompare(b.name)],
};

const ROOMS = {
  plants: {
    title: "Succulents", wall: "glass", one: "plant", many: "plants",
    list: (c) => [...c.plants, ...c.extraPlants],
    next: { to: "/shop/pots", label: "Pots" },
    more: ["More from the nursery", "In stock now, straight from the potting table."],
    intro: (
      <>
        Not sure which one?{" "}
        <a href={whatsapp("Hi Something & Co! Could you help me choose a succulent?")} target="_blank" rel="noopener noreferrer" className="link text-ink">Ask us on WhatsApp</a>{" "}
        and we'll help you choose.
      </>
    ),
  },
  pots: {
    title: "Pots", wall: "clay", one: "pot", many: "pots", square: true,
    list: (c) => c.extraOther.filter((p) => p.category === "pots"),
    next: { to: "/shop/miniatures", label: "Miniatures" },
    more: ["More pots", "In stock now."],
    intro: <>Can't find your shape? <Link to="/pots" className="link text-ink">We can 3D print one</Link>.</>,
  },
  miniatures: {
    title: "Miniatures", wall: "sage", one: "piece", many: "pieces", square: true,
    list: (c) => c.extraOther.filter((p) => p.category !== "pots").sort((a, b) => (b.category === "miniatures") - (a.category === "miniatures")),
    next: { to: "/make", label: "Make your own" },
    more: ["More miniatures", "In stock now."],
    intro: <>Small pieces, sand and extras to finish a pot. <Link to="/make" className="link text-ink">Try them together</Link>.</>,
  },
};

const VIEW = "sco_view";

export default function Shelf({ kind }) {
  const room = ROOMS[kind];
  const catalogue = useCatalogue();
  const { loading, error } = catalogue;
  const { items: onTray } = useTray();
  const [view, setView] = useState(() => { try { return localStorage.getItem(VIEW) || "room"; } catch { return "room"; } });
  useEffect(() => { try { localStorage.setItem(VIEW, view); } catch { /* fine without */ } }, [view]);

  const list = useMemo(() => room.list(catalogue), [room, catalogue]);
  const standing = useMemo(() => list.filter((p) => p.cut), [list]);
  const rest = list.length - standing.length;
  const waiting = !list.length && (loading || error);

  const controls = (
    <div className="panel flex p-1" role="group" aria-label="View">
      {[["room", "Room"], ["grid", "Grid"]].map(([id, label]) => (
        <button key={id} type="button" aria-pressed={view === id} onClick={() => { setView(id); window.scrollTo({ top: 0, behavior: "instant" }); }}
          className={`h-11 rounded-lg px-4 text-[15px] transition-colors ${view === id ? "bg-stage text-ink" : "text-mute hover:text-ink"}`}>
          {label}
        </button>
      ))}
    </div>
  );

  return (
    <main>
      {view === "room" && !(error && waiting) ? (
        <>
          <Room key={kind} title={room.title} wall={room.wall} items={standing} next={standing.length ? room.next : null} controls={controls}
            note={standing.length ? "Your tray is empty. Pick something up." : "Fetching what's in stock"} />
          {rest > 0 && (
            <div className="wrap section">
              <p className="lede max-w-[44ch]">
                {rest} more {rest === 1 ? room.one : room.many} in stock without a studio photo yet.{" "}
                <button type="button" onClick={() => { setView("grid"); window.scrollTo({ top: 0, behavior: "instant" }); }} className="link text-ink">See them all in the grid</button>
              </p>
            </div>
          )}
        </>
      ) : (
        <Grid key={kind} room={room} list={list} controls={controls} loading={loading} error={error} />
      )}
      <Footer />
      {onTray.length > 0 && <div className="h-[132px] bg-forest md:h-24" />}
    </main>
  );
}

function Grid({ room, list, controls, loading, error }) {
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("featured");

  const [studio, photos, rows] = useMemo(() => {
    const q = query.trim().toLowerCase();
    const found = list.filter((p) => !q || `${p.name} ${p.tagline}`.toLowerCase().includes(q)).sort(SORTS[sort][1]);
    return [found.filter((p) => p.cut), found.filter((p) => p.image && !p.cut), found.filter((p) => !p.image)];
  }, [list, query, sort]);
  const count = studio.length + photos.length + rows.length;
  const columns = room.square ? "lg:grid-cols-4" : "lg:grid-cols-3 xl:grid-cols-4";

  return (
    <section className="page-top pb-[clamp(72px,9vw,144px)]">
      <div className="wrap">
        <div className="grid gap-5 lg:grid-cols-2 lg:items-end">
          <h1 className="title-xl">{room.title}</h1>
          <p className="lede max-w-[40ch] lg:justify-self-end">{room.intro}</p>
        </div>

        <div className="mt-12 flex flex-col gap-2 lg:mt-20 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-4 max-lg:justify-between max-lg:pb-1">
            <div className="-ml-3 max-lg:order-2 max-lg:-mr-3 max-lg:ml-0">{controls}</div>
            <p className="text-mute">{count} {count === 1 ? room.one : room.many}</p>
          </div>
          <div className="-mx-3 flex gap-2 lg:mr-0">
            <label className="panel flex h-[52px] flex-1 items-center gap-2.5 px-3 text-mute lg:w-56 lg:flex-none">
              <Search />
              <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search" aria-label={`Search ${room.many}`}
                className="w-full min-w-0 bg-transparent text-base text-ink outline-none placeholder:text-mute" />
            </label>
            <div className="panel relative">
              <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label={`Sort ${room.many}`}
                className="h-[52px] w-full cursor-pointer appearance-none rounded-panel bg-transparent pl-4 pr-10 text-base text-ink lg:text-[15px]">
                {Object.entries(SORTS).map(([id, [label]]) => <option key={id} value={id}>{label}</option>)}
              </select>
              <span className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-mute"><Down /></span>
            </div>
          </div>
        </div>

        {studio.length > 0 && (
          <div className={`mt-8 grid grid-cols-2 gap-x-3 gap-y-9 lg:gap-x-5 lg:gap-y-14 ${columns}`}>
            {studio.map((p) => <ProductCard key={p.id} product={p} square={room.square} />)}
          </div>
        )}
        {photos.length > 0 && (
          <section className="mt-24 lg:mt-36">
            <h2 className="title-lg">{room.more[0]}</h2>
            <p className="mt-3 max-w-[44ch] text-mute">{room.more[1]}</p>
            <div className="mt-10 grid grid-cols-2 gap-x-3 gap-y-9 lg:grid-cols-4 lg:gap-x-5 lg:gap-y-12">
              {photos.map((p) => <ProductCard key={p.id} product={p} square={room.square} />)}
            </div>
          </section>
        )}
        {rows.length > 0 && (
          <section className="mt-24 lg:mt-36">
            <h2 className="title-lg">Also in stock</h2>
            <p className="mt-3 max-w-[44ch] text-mute">Photos to come. Message us and we'll send you one.</p>
            <ul className="mt-10 grid gap-x-12 lg:grid-cols-2">{rows.map((p) => <StockRow key={p.id} product={p} />)}</ul>
          </section>
        )}
        {count === 0 && (
          <div className="py-28" role="status">
            <p className="title-lg">{query ? "Nothing matches that." : loading ? "Fetching what's in stock" : error ? "We can't reach the stock list right now." : "Nothing here today."}</p>
            {query
              ? <button type="button" className="btn btn-primary mt-7" onClick={() => setQuery("")}>Show everything</button>
              : !loading && <p className="mt-3 text-mute">Try again in a moment, or see the <Link to="/sets" className="link text-ink">sets</Link>.</p>}
          </div>
        )}
      </div>
    </section>
  );
}
