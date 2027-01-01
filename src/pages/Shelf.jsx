import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { Link, useLocation, useNavigate, useNavigationType, useSearchParams } from "react-router-dom";
import { useCatalogue } from "../lib/useCatalogue.js";
import { useTray } from "../context/TrayContext.jsx";
import { factsFor } from "../data/plantFacts.js";
import { whatsapp } from "../lib/links.js";
import Room from "../components/room/Room.jsx";
import FilterMenu from "../components/room/FilterMenu.jsx";
import StockRow from "../components/StockRow.jsx";
import ProductCard from "../components/ProductCard.jsx";
import Footer from "../components/Footer.jsx";
import { Down, Search, Shelves, Tiles } from "../components/Icons.jsx";

// Things without a price always sort last.
const byPrice = (dir) => (a, b) => (a.price == null) - (b.price == null) || dir * ((a.price ?? 0) - (b.price ?? 0));
const SORTS = {
  featured: ["Featured", () => 0],
  "price-asc": ["Price, low to high", byPrice(1)],
  "price-desc": ["Price, high to low", byPrice(-1)],
  name: ["Name", (a, b) => a.name.localeCompare(b.name)],
};

const costs = (from, to) => (p) => p.price != null && p.price >= from && p.price < to;

/** Ways to narrow a room down. `for` in the address picks one, so search and links can point at it. */
const ROOMS = {
  plants: {
    path: "/shop", title: "Succulents", wall: "glass", one: "plant", many: "plants", walk: "More plants",
    filters: [
      ["rosette", "Rosettes", (p) => factsFor(p).kind === "rosette"],
      ["cactus", "Cacti", (p) => factsFor(p).kind === "cactus"],
      ["soft", "Softer light", (p) => factsFor(p).kind === "soft"],
      ["pets", "Non-toxic to pets", (p) => factsFor(p).pets === "ok"],
      ["low", "Under ₹200", costs(0, 200)],
    ],
    list: (c) => [...c.plants, ...c.extraPlants],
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
    path: "/shop/pots", title: "Pots", wall: "clay", one: "pot", many: "pots", square: true, walk: "More pots",
    filters: [["low", "Under ₹200", costs(0, 200)], ["mid", "₹200 to ₹299", costs(200, 300)], ["high", "₹300 and up", costs(300, Infinity)]],
    list: (c) => c.extraOther.filter((p) => p.category === "pots"),
    more: ["More pots", "In stock now."],
    intro: <>Can't find your shape? <Link to="/pots" className="link text-ink">We can 3D print one</Link>.</>,
  },
  miniatures: {
    path: "/shop/miniatures", title: "Miniatures", wall: "sage", one: "piece", many: "pieces", square: true, walk: "More miniatures",
    filters: [["low", "Under ₹100", costs(0, 100)], ["high", "₹100 and up", costs(100, Infinity)]],
    list: (c) => c.extraOther.filter((p) => p.category !== "pots").sort((a, b) => (b.category === "miniatures") - (a.category === "miniatures")),
    more: ["More miniatures", "In stock now."],
    intro: <>Small pieces, sand and extras to finish a pot. <Link to="/make" className="link text-ink">Try them together</Link>.</>,
  },
};

const ORDER = ["plants", "pots", "miniatures"];
const AFTER = { to: "/make", label: "Make your own", note: "Put them together" };

const VIEW = "sco_view_pick"; // kept only once someone has chosen
/** The grid on a phone, where little of a room fits. The room everywhere else. */
const firstView = () => {
  let pick = null;
  try { pick = localStorage.getItem(VIEW); } catch { /* fine without */ }
  return pick || (matchMedia("(max-width: 767px)").matches ? "grid" : "room");
};

/** The shop: one walk through the plants, the pots and the miniatures. The address follows along. */
export default function Shelf() {
  const catalogue = useCatalogue();
  const { loading, error } = catalogue;
  const { items: onTray } = useTray();
  const go = useNavigate();
  const how = useNavigationType();
  const { pathname, state, key } = useLocation();
  const kind = ORDER.find((k) => ROOMS[k].path === pathname.replace(/\/$/, "")) || "plants";
  const [params, setParams] = useSearchParams();
  const item = params.get("item"), q = params.get("q"), want = params.get("for");
  const [chosen, setChosen] = useState(() => (q != null ? "grid" : firstView()));
  const [arrived, setArrived] = useState({ kind }); // a new object each time a room is asked for by name
  const [kept, setKept] = useState({}); // how the rooms we are not in were narrowed down
  const at = useRef(kind); // the room in view
  const last = useRef(key);
  const gridAt = useRef(0);
  const view = item ? "room" : chosen;

  // Someone asked for a room, rather than walking into it
  useLayoutEffect(() => {
    const asked = kind !== at.current || (how === "PUSH" && last.current !== key);
    last.current = key;
    if (item) { at.current = kind; return; }
    if (!asked) return;
    at.current = kind;
    setArrived({ kind });
    setChosen(q != null ? "grid" : firstView());
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [kind, key, how, item, q]);
  useEffect(() => setKept((was) => (was[kind] === want ? was : { ...was, [kind]: want })), [kind, want]);

  const rooms = useMemo(() => ORDER.map((k) => {
    const room = ROOMS[k];
    const all = room.list(catalogue);
    const filter = room.filters.find(([id]) => id === (k === kind ? want : kept[k]));
    const some = filter ? all.filter(filter[2]) : all;
    const list = k === kind && item && !some.some((p) => p.id === item) ? all : some; // a link to one thing always finds it
    return { ...room, kind: k, all, filter: filter?.[0] ?? null, list, items: list.filter((p) => p.cut) };
  }), [catalogue, kind, want, kept, item]);
  const room = rooms.find((r) => r.kind === kind);
  const standing = room.items;
  const waiting = !room.all.length && (loading || error);

  const change = useCallback((next, options) => setParams((now) => {
    const then = new URLSearchParams(now);
    for (const [k, v] of Object.entries(next)) v == null ? then.delete(k) : then.set(k, v);
    return then;
  }, options), [setParams]);
  const address = useCallback((k, filter = kept[k]) => `${ROOMS[k].path}${filter ? `?for=${filter}` : ""}`, [kept]);
  const cross = useCallback((k) => {
    // A scroll still settling after something was opened must not take its address away
    if (k === at.current || new URLSearchParams(window.location.search).has("item")) return;
    at.current = k;
    go(address(k), { replace: true, state: { walked: true } });
  }, [go, address]);
  const open = useCallback((p, k) => {
    cross(k);
    const more = new URLSearchParams(address(k, k === kind ? want : kept[k]).split("?")[1]);
    more.set("item", p.id);
    go(`${ROOMS[k].path}?${more}`, { state: { near: true } });
  }, [cross, address, go, kind, want, kept]);
  const move = useCallback((p) => change({ item: p.id }, { replace: true, state }), [change, state]);
  // Stepping back is the browser's Back when we opened it from here
  const close = useCallback(() => (state?.near ? go(-1) : change({ item: null }, { replace: true })), [state, go, change]);

  // A link to something that has since sold out
  useEffect(() => {
    if (item && !loading && room.all.length && !standing.some((p) => p.id === item)) change({ item: null }, { replace: true });
  }, [item, loading, room, standing, change]);

  // The grid waits behind a close-up that was opened from it, and is where it was afterwards
  const behind = chosen === "grid" && !!item;
  useLayoutEffect(() => {
    if (!behind) return;
    const back = gridAt.current;
    window.scrollTo({ top: 0, behavior: "instant" });
    return () => window.scrollTo({ top: back, behavior: "instant" });
  }, [behind]);

  const grid = useRef(null);
  useEffect(() => {
    if (view !== "grid") return;
    const look = () => {
      gridAt.current = window.scrollY;
      const passed = [...(grid.current?.children || [])].filter((el) => el.getBoundingClientRect().top < innerHeight * 0.4);
      const k = passed.pop()?.dataset.kind;
      if (k) cross(k);
    };
    window.addEventListener("scroll", look, { passive: true });
    return () => window.removeEventListener("scroll", look);
  }, [view, cross]);

  const show = (id) => {
    setChosen(id);
    try { localStorage.setItem(VIEW, id); } catch { /* fine without */ }
    at.current = kind;
    setArrived({ kind });
    change({ q: null, item: null }, { replace: true });
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  const narrowing = (r, up) => {
    const counted = view === "room" ? r.all.filter((p) => p.cut) : r.all;
    const options = [
      { id: null, label: `All ${r.many}`, count: counted.length },
      ...r.filters.map(([id, label, test]) => ({ id, label, count: counted.filter(test).length })),
    ];
    const narrow = (id) => {
      at.current = r.kind;
      go(address(r.kind, id), { replace: true, state: { walked: true } });
    };
    return <FilterMenu up={up} options={options} value={r.filter} onChange={narrow} />;
  };
  const switchView = (
    <button type="button" onClick={() => show(view === "room" ? "grid" : "room")} className="floor-button gap-2.5 px-5 max-xl:w-14 max-xl:px-0" title={view === "room" ? "See everything in a grid" : "Walk along the shelves"}>
      {view === "room" ? <Tiles /> : <Shelves />} <span className="max-xl:sr-only">{view === "room" ? "Grid view" : "Room view"}</span>
    </button>
  );
  const inRoom = view === "room" && !(error && waiting);

  return (
    <main>
      {inRoom && (
        <>
          <Room rooms={rooms} kind={kind} arrived={arrived} next={AFTER} tools={<>{narrowing(room, false)}{switchView}</>} floor={<>{narrowing(room, true)}{switchView}</>}
            openId={item} onCross={cross} onOpen={open} onMove={move} onClose={close}
            hint={<>Scroll or drag to walk along.&nbsp;<span className="text-mute">Tap {room.one === "piece" ? "one" : `a ${room.one}`} to get closer.</span></>}
            note={standing.length ? null : loading ? "Fetching what's in stock" : "Nothing here fits that today"} />
        </>
      )}
      {(!inRoom || behind) && (
        <div ref={grid} hidden={inRoom}>
          {rooms.slice(ORDER.indexOf(arrived.kind)).map((r, i) => (
            <div key={r.kind} data-kind={r.kind} onClickCapture={() => cross(r.kind)}>
              <Grid room={r} first={!i} start={r.kind === kind ? q : null} tools={<>{narrowing(r, false)}{!i && switchView}</>} loading={loading} error={error} />
            </div>
          ))}
        </div>
      )}
      {!inRoom && <Footer />}
      {!inRoom && onTray.length > 0 && <div className="h-[132px] bg-forest md:h-24" />}
    </main>
  );
}

function Grid({ room, first, start, tools, loading, error }) {
  const { list } = room;
  const Title = first ? "h1" : "h2";
  const [query, setQuery] = useState(start || "");
  useEffect(() => { if (start != null) setQuery(start); }, [start]);
  const [sort, setSort] = useState("featured");

  const [studio, photos, rows] = useMemo(() => {
    const q = query.trim().toLowerCase();
    const found = list.filter((p) => !q || `${p.name} ${p.tagline}`.toLowerCase().includes(q)).sort(SORTS[sort][1]);
    return [found.filter((p) => p.cut), found.filter((p) => p.image && !p.cut), found.filter((p) => !p.image)];
  }, [list, query, sort]);
  const count = studio.length + photos.length + rows.length;
  const columns = room.square ? "lg:grid-cols-4" : "lg:grid-cols-3 xl:grid-cols-4";

  return (
    <section className={`${first ? "page-top" : "pt-6"} pb-[clamp(72px,9vw,144px)]`}>
      <div className="wrap">
        <div className="grid gap-5 lg:grid-cols-2 lg:items-end">
          <Title className="title-xl">{room.title}</Title>
          <p className="lede max-w-[40ch] lg:justify-self-end">{room.intro}</p>
        </div>

        <div className="-mx-3 mt-12 flex flex-wrap items-center gap-2 lg:mt-16">
          <div className="flex gap-2 max-lg:w-full max-lg:justify-between">{tools}</div>
          <label className="panel flex h-14 flex-1 items-center gap-2 px-3.5 text-mute lg:ml-auto lg:max-w-[260px]">
            <Search />
            <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={`Search ${room.many}`} aria-label={`Search ${room.many}`}
              className="w-full min-w-0 bg-transparent text-base text-ink outline-none placeholder:text-mute" />
          </label>
          <div className="panel relative">
            <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label={`Sort ${room.many}`}
              className="h-14 cursor-pointer appearance-none rounded-panel bg-transparent pl-4 pr-10 text-base text-ink lg:text-[15px]">
              {Object.entries(SORTS).map(([id, [label]]) => <option key={id} value={id}>{label}</option>)}
            </select>
            <span className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-mute"><Down /></span>
          </div>
        </div>
        <p className="sr-only" role="status">{count} {count === 1 ? room.one : room.many}</p>

        {studio.length > 0 && (
          <div className={`mt-8 grid grid-cols-2 gap-x-3 gap-y-9 lg:gap-x-5 lg:gap-y-14 ${columns}`}>
            {studio.map((p) => <ProductCard key={p.id} product={p} square={room.square} near />)}
          </div>
        )}
        {photos.length > 0 && (
          <section className="mt-24 lg:mt-36">
            <h2 className="title-lg">{room.more[0]}</h2>
            <p className="mt-3 max-w-[44ch] text-mute">{room.more[1]}</p>
            <div className="mt-10 grid grid-cols-2 gap-x-3 gap-y-9 lg:grid-cols-4 lg:gap-x-5 lg:gap-y-12">
              {photos.map((p) => <ProductCard key={p.id} product={p} square={room.square} near />)}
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
