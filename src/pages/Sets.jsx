import { Link, Navigate, useParams } from "react-router-dom";
import Stage from "../components/Stage.jsx";
import Details from "../components/Details.jsx";
import StockRow from "../components/StockRow.jsx";
import ProductCard from "../components/ProductCard.jsx";
import Footer from "../components/Footer.jsx";
import { setCategories } from "../data/products.js";
import { useCatalogue } from "../lib/useCatalogue.js";

const GROUPS = [
  ["kits", "DIY kits", "Pot, soil and plants to put together yourself."],
  ["gifts", "Gift sets", "Chosen to go together and wrapped to give."],
  ["miniatures", "Miniatures", "Small clay pieces to live beside a plant."],
];

/** Everything that isn't a single plant has its own shelf. */
export default function Sets() {
  const { id } = useParams();
  const { sets, extraSets, extraOther } = useCatalogue();
  const set = sets.find((p) => p.id === id);
  if (id && !set) return <Navigate to="/sets" replace />;
  return (
    <main>
      <Stage
        activeId={id}
        items={sets}
        home="/sets"
        back="All sets"
        title="Sets, ready to give."
        intro="DIY kits, gift sets and handmade miniatures."
        filters={setCategories}
      />
      {set ? (
        <Details product={set} />
      ) : (
        <div className="wrap section flex flex-col gap-20 lg:gap-28">
          {GROUPS.map(([cat, title, text]) => (
            <section key={cat} className="grid gap-8 lg:grid-cols-[1fr_2fr] lg:gap-5">
              <div>
                <h2 className="title-lg">{title}</h2>
                <p className="mt-3 max-w-[28ch] text-mute">{text}</p>
              </div>
              <div className="grid grid-cols-2 gap-x-3 gap-y-9 lg:gap-x-5">
                {sets.filter((p) => p.category === cat).map((p) => <ProductCard key={p.id} product={p} />)}
                {cat === "gifts" && extraSets.length > 0 && (
                  <ul className="col-span-2">{extraSets.map((p) => <StockRow key={p.id} product={p} />)}</ul>
                )}
              </div>
            </section>
          ))}
          {extraOther.length > 0 && (
            <p className="lede border-t border-line pt-10">
              Building your own? <Link to="/extras" className="link text-ink">See {extraOther.length} pots and miniatures</Link>
            </p>
          )}
        </div>
      )}
      <Footer />
    </main>
  );
}
