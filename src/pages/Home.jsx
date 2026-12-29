import { Link, Navigate, useParams } from "react-router-dom";
import LightHero from "../components/ui/LightHero.jsx";
import Stage from "../components/Stage.jsx";
import Reveal from "../components/Reveal.jsx";
import Footer from "../components/Footer.jsx";
import TintPot from "../components/TintPot.jsx";
import { sets } from "../data/products.js";
import { useCatalogue } from "../lib/useCatalogue.js";
import Details from "../components/Details.jsx";

const POTS = [
  ["ribbed", "#0E3B32", 0.977, 100],
  ["faceted", "#D8C9B0", 1.199, 84],
  ["wavy", "#C47A4A", 0.98, 104],
  ["sculpted", "#EFE9DC", 1.027, 92],
];

const PROMISES = [
  ["Gift-ready packing", "Everything leaves us wrapped to be given, not just delivered."],
  ["A care guide in every order", "Simple tips so the plant thrives long after the day itself."],
  ["Order on WhatsApp", "Fill your bag, then confirm with a person in Bengaluru."],
];

function Below() {
  return (
    <>
      <section data-nav="dark" className="relative overflow-hidden bg-forest text-white">
        <img
          src="/images/scenes/hero.webp"
          alt="Three succulents in terracotta pots on a stone ledge against a deep green wall"
          loading="lazy"
          className="h-[100svh] min-h-[600px] w-full object-cover object-[82%_50%] lg:object-right"
        />
        <div className="absolute inset-0">
          <div className="wrap flex h-full flex-col justify-start pt-28 lg:justify-center lg:pt-0">
            <Reveal className="lg:max-w-[42vw]">
              <h2 className="title-xl">A gift that keeps growing.</h2>
              <p className="lede mt-6 max-w-[36ch] !text-white/75">
                Flowers fade in days. A plant asks something of you, and stays.
              </p>
              <Link to="/about" className="btn btn-light mt-8">Read our story</Link>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <Reveal className="grid gap-6 lg:grid-cols-2 lg:items-end">
            <h2 className="title-xl max-w-[11ch]">Pots printed to order.</h2>
            <div>
              <p className="lede max-w-[42ch]">Choose a shape, a colour and a size, and see it change as you go. We print it once, for your plant.</p>
              <Link to="/pots" className="btn btn-primary mt-7">Design a pot</Link>
            </div>
          </Reveal>
          <Reveal className="mt-14 grid grid-cols-2 items-end gap-x-6 gap-y-12 lg:mt-24 lg:grid-cols-4 lg:gap-x-12">
            {POTS.map(([shape, color, ratio, h]) => (
              <Link key={shape} to={`/pots?shape=${shape}`} className="group flex justify-center" aria-label={`Design a ${shape} pot`}>
                <span className="block w-full transition-transform duration-500 ease-out group-hover:-translate-y-2" style={{ maxWidth: `${h * 2.7 * ratio}px` }}>
                  <TintPot shape={shape} color={color} style={{ aspectRatio: ratio }} />
                </span>
              </Link>
            ))}
          </Reveal>
        </div>
      </section>

      <section data-nav="dark" className="relative overflow-hidden bg-forest text-white">
        <img
          src="/images/scenes/macro.webp"
          alt="Close-up of a blue-green echeveria with fine red leaf edges"
          loading="lazy"
          className="h-[100svh] min-h-[600px] w-full object-cover object-[62%_50%]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent lg:bg-gradient-to-r lg:from-ink/75 lg:via-ink/20" />
        <div className="absolute inset-0">
          <div className="wrap flex h-full flex-col justify-end pb-14 lg:pb-20">
            <Reveal>
              <h2 className="title-xl">Look closer.</h2>
              <p className="lede mt-5 max-w-[34ch] !text-white/80">Powdery leaves, a fine red edge, a perfect spiral. No two grow the same.</p>
              <Link to="/shop" className="btn btn-light mt-8">See every succulent</Link>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <dl className="grid gap-10 lg:grid-cols-3 lg:gap-12">
            {PROMISES.map(([t, d]) => (
              <div key={t}>
                <dt className="title-md">{t}</dt>
                <dd className="mt-2 max-w-[36ch] text-mute">{d}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
}

/** Home and plant pages share one stage, so a plant can step forward out of the line-up. */
export default function Home() {
  const { id } = useParams();
  const { plants, extraPlants } = useCatalogue();
  const plant = plants.find((p) => p.id === id);
  if (id && !plant) return <Navigate to={sets.some((p) => p.id === id) ? `/sets/${id}` : "/shop"} replace />;
  return (
    <main>
      {!plant && <LightHero />}
      <Stage
        activeId={id}
        items={plants}
        home="/#collection"
        titleAs="h2"
        drift
        back="All succulents"
        title="Make something beautiful."
        intro="Pick one up for a closer look."
        more={{ to: "/shop", label: `Shop all ${plants.length + extraPlants.length}` }}
      />
      {plant ? <Details product={plant} /> : <Below />}
      <Footer />
    </main>
  );
}
