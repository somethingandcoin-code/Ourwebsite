import { Link } from "react-router-dom";
import LightHero from "../components/ui/LightHero.jsx";
import Shelves from "../components/home/Shelves.jsx";
import PlantOne from "../components/home/PlantOne.jsx";
import Stage from "../components/Stage.jsx";
import Reveal from "../components/Reveal.jsx";
import Footer from "../components/Footer.jsx";
import TintPot from "../components/TintPot.jsx";
import { useCatalogue } from "../lib/useCatalogue.js";
import { whatsapp } from "../lib/links.js";

const POTS = [
  ["ribbed", "#0E3B32", 0.977, 100],
  ["faceted", "#D8C9B0", 1.199, 84],
  ["wavy", "#C47A4A", 0.98, 104],
  ["sculpted", "#EFE9DC", 1.027, 92],
];

const ORDERING = [
  ["Fill your bag", "Take plants, pots and miniatures off the shelves, or plant a pot of your own."],
  ["Tell us where it goes", "Add the address, and a gift message if it's for someone else."],
  ["Confirm on WhatsApp", "Send us the order there. A person in Bengaluru replies to confirm stock and delivery."],
];

/** What we are, what we sell, what we do with it, who it's for, and how to get one. In that order. */
export default function Home() {
  const catalogue = useCatalogue();
  return (
    <main>
      <LightHero />
      <Shelves catalogue={catalogue} />
      <PlantOne catalogue={catalogue} />
      <Stage
        items={catalogue.plants}
        titleAs="h2"
        drift
        title="Meet the succulents."
        intro="Potted by hand in Bengaluru. Pick one up for its price and how to look after it."
        more={{ to: "/shop", label: "See all succulents" }}
      />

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
              <h2 className="title-xl">Packed to be given.</h2>
              <p className="lede mt-6 max-w-[38ch] !text-white/75">
                Every order leaves us gift-ready, with a care guide inside. Flowers fade in days. This one keeps growing.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
                <Link to="/shop" className="btn btn-light">Choose a gift</Link>
                <Link to="/about" className="link py-2">Read our story</Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <Reveal className="grid gap-6 lg:grid-cols-2 lg:items-end">
            <h2 className="title-xl max-w-[12ch]">We 3D print pots to order.</h2>
            <div className="lg:justify-self-end">
              <p className="lede max-w-[42ch]">Can't find the right one? Choose a shape, a colour and a size. We show you how it will look, and print it once you say yes.</p>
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

      <section className="section bg-white">
        <div className="wrap">
          <Reveal><h2 className="title-xl">How to order.</h2></Reveal>
          <ol className="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-3 lg:gap-12">
            {ORDERING.map(([t, d], i) => (
              <li key={t} className="border-t border-line pt-6">
                <span className="text-mute tnum">{i + 1}</span>
                <h3 className="title-md mt-5">{t}</h3>
                <p className="mt-2 max-w-[36ch] text-mute">{d}</p>
              </li>
            ))}
          </ol>
          <div className="mt-12 flex flex-wrap items-center gap-x-7 gap-y-4">
            <Link to="/shop" className="btn btn-primary">Start shopping</Link>
            <a href={whatsapp("Hi Something & Co! I have a question.")} target="_blank" rel="noopener noreferrer" className="link py-2">Ask us something first</a>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
