import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useCatalogue } from "../lib/useCatalogue.js";
import { whatsapp } from "../lib/links.js";
import StockRow from "../components/StockRow.jsx";
import ProductCard from "../components/ProductCard.jsx";
import Footer from "../components/Footer.jsx";
import { Down, Search } from "../components/Icons.jsx";

// Plants without a price always sort last.
const byPrice = (dir) => (a, b) => (a.price == null) - (b.price == null) || dir * ((a.price ?? 0) - (b.price ?? 0));
const SORTS = {
  featured: ["Featured", () => 0],
  "price-asc": ["Price, low to high", byPrice(1)],
  "price-desc": ["Price, high to low", byPrice(-1)],
  name: ["Name", (a, b) => a.name.localeCompare(b.name)],
};

export default function Shop() {
  const { plants, extraPlants } = useCatalogue();
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("featured");

  const [studio, photos, rows] = useMemo(() => {
    const q = query.trim().toLowerCase();
    const show = (list) => list.filter((p) => !q || `${p.name} ${p.tagline}`.toLowerCase().includes(q)).sort(SORTS[sort][1]);
    return [
      show([...plants, ...extraPlants.filter((p) => p.cut)]),
      show(extraPlants.filter((p) => p.image && !p.cut)),
      show(extraPlants.filter((p) => !p.image)),
    ];
  }, [plants, extraPlants, query, sort]);
  const count = studio.length + photos.length + rows.length;

  return (
    <main>
      <section className="page-top pb-[clamp(72px,9vw,144px)]">
        <div className="wrap">
          <div className="grid gap-5 lg:grid-cols-2 lg:items-end">
            <h1 className="title-xl">Succulents</h1>
            <p className="lede max-w-[40ch] lg:justify-self-end">
              Not sure which one?{" "}
              <a href={whatsapp("Hi Something & Co! Could you help me choose a succulent?")} target="_blank" rel="noopener noreferrer" className="link text-ink">
                Ask us on WhatsApp
              </a>{" "}
              and we'll help you choose.
            </p>
          </div>

          <div className="mt-12 flex flex-col gap-2 lg:mt-20 lg:flex-row lg:items-center lg:justify-between">
            <p className="text-mute max-lg:pb-3">
              {count} {count === 1 ? "plant" : "plants"}. Looking for a gift? <Link to="/sets" className="link text-ink">See the sets</Link>
            </p>
            <div className="-mx-3 flex gap-2 lg:mr-0">
              <label className="panel flex h-[52px] flex-1 items-center gap-2.5 px-3 text-mute lg:w-56 lg:flex-none">
                <Search />
                <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search" aria-label="Search succulents"
                  className="w-full min-w-0 bg-transparent text-base text-ink outline-none placeholder:text-mute" />
              </label>
              <div className="panel relative">
                <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort succulents"
                  className="h-[52px] w-full cursor-pointer appearance-none rounded-panel bg-transparent pl-4 pr-10 text-base text-ink lg:text-[15px]">
                  {Object.entries(SORTS).map(([id, [label]]) => <option key={id} value={id}>{label}</option>)}
                </select>
                <span className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-mute"><Down /></span>
              </div>
            </div>
          </div>

          {studio.length > 0 && (
            <div className="mt-8 grid grid-cols-2 gap-x-3 gap-y-9 lg:grid-cols-3 lg:gap-x-5 lg:gap-y-14 xl:grid-cols-4">
              {studio.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          )}
          {photos.length > 0 && (
            <section className="mt-24 lg:mt-36">
              <h2 className="title-lg">More from the nursery</h2>
              <p className="mt-3 max-w-[44ch] text-mute">In stock now, straight from the potting table.</p>
              <div className="mt-10 grid grid-cols-2 gap-x-3 gap-y-9 lg:grid-cols-4 lg:gap-x-5 lg:gap-y-12">
                {photos.map((p) => <ProductCard key={p.id} product={p} />)}
              </div>
            </section>
          )}
          {rows.length > 0 && (
            <section className="mt-24 lg:mt-36">
              <h2 className="title-lg">Also in stock</h2>
              <p className="mt-3 max-w-[44ch] text-mute">Photos to come. Message us and we'll send you one.</p>
              <ul className="mt-10 grid gap-x-12 lg:grid-cols-2">
                {rows.map((p) => <StockRow key={p.id} product={p} />)}
              </ul>
            </section>
          )}
          {count === 0 && (
            <div className="py-28" role="status">
              <p className="title-lg">Nothing matches that.</p>
              <p className="mt-3 text-mute">Try another word, or look through everything.</p>
              <button type="button" className="btn btn-primary mt-7" onClick={() => setQuery("")}>Show everything</button>
            </div>
          )}
        </div>
      </section>
      <Footer />
    </main>
  );
}
