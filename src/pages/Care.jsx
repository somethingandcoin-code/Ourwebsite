import { Link } from "react-router-dom";
import Footer from "../components/Footer.jsx";
import Reveal from "../components/Reveal.jsx";
import { whatsapp } from "../lib/links.js";

const STEPS = [
  ["Unpack", "Lay out the pot, mesh, soil, plant and crystals, and check that nothing is missing.", "care1", "A pot, mesh, soil, a succulent and crystals laid out on a table"],
  ["Prep the pot", "Mesh at the base for drainage, then a layer of soil. Leave room at the top.", "care2", "Soil being scooped into a terracotta pot over mesh"],
  ["Settle the plant", "Loosen the roots, centre the plant and fill around it. Keep the leaves above the soil.", "care3", "Hands lowering a succulent into a pot"],
  ["Finish and place", "Add the crystals and find a bright spot. Wait a day before the first light water.", "care4", "A planted succulent on a bright windowsill"],
];
const RHYTHM = [
  ["Light", "Bright and indirect for most of the day. A little morning sun is fine, but harsh afternoon sun can scorch."],
  ["Water", "Only when the soil is fully dry. About once a week in summer, every 3 to 4 weeks in winter. Soak, then drain."],
  ["Soil and pot", "A gritty mix that drains well, ideally in a pot with a hole. Our kits include mesh so water doesn't pool."],
  ["Every month", "Wipe dust off the leaves and turn the pot, so it grows evenly."],
];
const SIGNS = [
  ["Mushy leaves", "Too much water"],
  ["Wrinkled leaves", "Thirsty"],
  ["Stretching tall", "Needs more light"],
  ["Brown tips", "Too much direct sun"],
];

export default function Care() {
  return (
    <main>
      <section className="page-top pb-[clamp(72px,9vw,144px)]">
        <div className="wrap">
          <h1 className="title-xl max-w-[13ch]">From box to windowsill.</h1>
          <p className="lede mt-6 max-w-[40ch]">Planting a kit takes four steps and about fifteen minutes. Put some newspaper down first.</p>
          <ol className="mt-14 grid grid-cols-1 gap-x-5 gap-y-12 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
            {STEPS.map(([t, d, img, alt], i) => (
              <li key={t}>
                <img src={`/images/scenes/${img}.webp`} alt={alt} className="aspect-[4/5] w-full rounded-media object-cover" />
                <h2 className="title-md mt-5"><span className="mr-2.5 text-mute tnum">{i + 1}</span>{t}</h2>
                <p className="mt-2 max-w-[36ch] text-mute">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section data-nav="dark" className="bg-forest text-white">
        <div className="wrap section">
          <Reveal><h2 className="title-xl max-w-[12ch]">The leaves will tell you.</h2></Reveal>
          <dl className="mt-14 lg:mt-20">
            {SIGNS.map(([sign, means]) => (
              <div key={sign} className="grid grid-cols-2 gap-6 border-t border-white/20 py-5 lg:py-7">
                <dt className="title-md">{sign}</dt>
                <dd className="title-md text-white/70">{means}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
            <a href={whatsapp("Hi Something & Co! I have a question about my plant.")} target="_blank" rel="noopener noreferrer" className="btn btn-light">Send us a photo</a>
            <Link to="/benefits" className="link text-white/80">Why keep a plant at all?</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap grid gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal><h2 className="title-xl max-w-[9ch]">Then, mostly leave it alone.</h2></Reveal>
          <dl>
            {RHYTHM.map(([t, d]) => (
              <div key={t} className="grid gap-1.5 border-t border-line py-7 sm:grid-cols-[150px_1fr] sm:gap-6 lg:py-9">
                <dt className="title-md">{t}</dt>
                <dd className="max-w-[46ch] text-mute">{d}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <Footer />
    </main>
  );
}
