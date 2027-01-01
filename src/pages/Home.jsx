import { Link } from "react-router-dom";
import LightHero from "../components/ui/LightHero.jsx";
import Gallery from "../components/home/Gallery.jsx";
import InPerson from "../components/home/InPerson.jsx";
import Shelves from "../components/home/Shelves.jsx";
import PlantOne from "../components/home/PlantOne.jsx";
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

/** Where it goes, what arrives there, and a picture of it. */
const DELIVERY = [
  ["In Bengaluru", "Sets arrive planted and ready to give. DIY kits too, if they'd enjoy making it.", "care4", "A succulent planted in a terracotta pot on a sunny sill"],
  ["Anywhere else", "Everything is sent as a DIY kit: pot, soil, plants and pieces, with a guide.", "care1", "The same pot, soil, succulent and crystals laid out, ready to plant"],
];

const ORDERING = [
  ["Fill your bag", "Take plants, pots and miniatures off the shelves, or plant a pot of your own."],
  ["Tell us where it goes", "Add the address, and a gift message if it's for someone else."],
  ["Confirm on WhatsApp", "Send us the order there. A person in Bengaluru replies to confirm stock and delivery."],
];

/** What we are, what it looks like, what we sell, what we do with it, how it arrives, where to meet us, and how to order. In that order. */
export default function Home() {
  const catalogue = useCatalogue();
  return (
    <main>
      <LightHero />
      <Gallery />
      <Shelves catalogue={catalogue} />
      <PlantOne catalogue={catalogue} />

      <section data-nav="dark" className="section bg-forest text-white">
        <div className="wrap grid gap-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-center lg:gap-20">
          <Reveal className="lg:order-last">
            <h2 className="title-xl">Delivered planted, or as a kit.</h2>
            <p className="lede mt-6 max-w-[38ch] !text-white/75">It depends on where it's going. A finished pot travels well across Bengaluru. For longer trips, we pack the pieces and you do the planting.</p>
            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
              <Link to="/sets" className="btn btn-light">See kits and sets</Link>
              <Link to="/care" className="link py-2">How to plant a kit</Link>
            </div>
          </Reveal>
          <ul className="grid grid-cols-2 gap-x-3 lg:gap-x-5">
            {DELIVERY.map(([where, what, file, alt]) => (
              <li key={where}>
                <img src={`/images/scenes/${file}.webp`} alt={alt} loading="lazy" className="aspect-[4/5] w-full rounded-media object-cover" />
                <h3 className="title-md mt-5">{where}</h3>
                <p className="mt-2 max-w-[34ch] text-white/70">{what}</p>
              </li>
            ))}
          </ul>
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

      <InPerson />

      <section className="section">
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
