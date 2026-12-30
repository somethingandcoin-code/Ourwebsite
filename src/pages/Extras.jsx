import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useCatalogue } from "../lib/useCatalogue.js";
import StockRow from "../components/StockRow.jsx";
import ProductCard from "../components/ProductCard.jsx";
import Footer from "../components/Footer.jsx";
import { Search } from "../components/Icons.jsx";

const TABS = [["pots", "Pots"], ["miniatures", "Miniatures"], ["misc", "Other"]];

/** Everything else in stock, straight from the billing app. Kept off the plant and set shelves. */
export default function Extras() {
  const { extraOther, loading, error } = useCatalogue();
  const [tab, setTab] = useState("pots");
  const [query, setQuery] = useState("");

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    return extraOther
      .filter((p) => (q ? `${p.name} ${p.tagline}`.toLowerCase().includes(q) : (TABS.some(([id]) => id === p.category) ? p.category : "misc") === tab));
  }, [extraOther, tab, query]);

  return (
    <main>
      <section className="page-top pb-[clamp(72px,9vw,144px)]">
        <div className="wrap">
          <h1 className="title-xl max-w-[12ch]">Pots and miniatures</h1>
          <p className="lede mt-6 max-w-[40ch]">Small pieces to finish a shelf, or to build a little scene of your own.</p>
          <div className="mt-12 flex flex-col gap-2 lg:mt-20 lg:flex-row lg:justify-between">
            <div className="panel -mx-3 flex overflow-x-auto p-1 scrollbar-hide" role="group" aria-label="Type">
              {TABS.map(([id, label]) => (
                <button key={id} type="button" aria-pressed={!query && tab === id} onClick={() => { setQuery(""); setTab(id); }}
                  className={`h-11 shrink-0 rounded-lg px-4 text-[15px] transition-colors ${!query && tab === id ? "bg-stage text-ink" : "text-mute hover:text-ink"}`}>
                  {label}
                </button>
              ))}
            </div>
            <label className="panel -mx-3 flex h-[52px] items-center gap-2.5 px-3 text-mute lg:mr-0 lg:w-64">
              <Search />
              <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search" aria-label="Search pots and miniatures"
                className="w-full min-w-0 bg-transparent text-base text-ink outline-none placeholder:text-mute" />
            </label>
          </div>
          {list.length ? (
            <>
            <div className="mt-8 grid grid-cols-2 gap-x-3 gap-y-9 lg:grid-cols-4 lg:gap-x-5 lg:gap-y-14">
              {list.filter((p) => p.image).map((p) => <ProductCard key={p.id} product={p} square />)}
            </div>
            <ul className="mt-14 grid gap-x-12 lg:grid-cols-2">
              {list.filter((p) => !p.image).map((p) => <StockRow key={p.id} product={p} />)}
            </ul>
            </>
          ) : (
            <div className="py-28" role="status">
              <p className="title-lg">{loading ? "Fetching what's in stock" : error ? "We can't reach the stock list right now." : "Nothing matches that."}</p>
              {!loading && <p className="mt-3 text-mute">Try again in a moment, or see the <Link to="/sets" className="link text-ink">sets</Link>.</p>}
            </div>
          )}
        </div>
      </section>
      <Footer />
    </main>
  );
}
