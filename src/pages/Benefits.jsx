import { Link } from "react-router-dom";
import Footer from "../components/Footer.jsx";
import Reveal from "../components/Reveal.jsx";

const REASONS = [
  ["A quieter mind", "Succulents ask for little and give a steady sense of care. A small ritual that pulls you out of the scroll."],
  ["Room for one anywhere", "They thrive in pots that fit a windowsill or a monitor ledge. Big presence, tiny footprint."],
  ["Happy to wait", "Busy week? They'll hold on. Water when dry, give them light, and they keep their shape."],
  ["A gentler workday", "Something to look at between meetings, and a reminder that slow growth still counts."],
  ["Softer than a screen", "Real texture and colour break up white walls and make deep work feel more human."],
  ["A gift that lasts", "Flowers fade in days. A succulent becomes part of someone's routine."],
];
const PLACES = [
  ["At home", "Brightens an entryway or a kitchen corner, and teaches kids a simple care habit.", "sill", "A blue echeveria on a sunlit stone windowsill"],
  ["At work", "Makes a shared desk yours, survives the weekend, and suits a welcome kit.", "desk", "A gasteria in a terracotta pot on an oak desk"],
];

export default function Benefits() {
  return (
    <main>
      <section className="page-top">
        <div className="wrap">
          <h1 className="title-xl max-w-[15ch]">Small plant, different room.</h1>
          <p className="lede mt-6 max-w-[42ch]">You don't need a garden to feel a little more alive at home. One good succulent is enough to start.</p>
          <div className="mt-14 grid gap-x-5 gap-y-12 sm:grid-cols-2 lg:mt-20">
            {PLACES.map(([t, d, img, alt]) => (
              <figure key={t}>
                <img src={`/images/scenes/${img}.webp`} alt={alt} className="aspect-[4/5] w-full rounded-media object-cover lg:aspect-square" />
                <figcaption className="mt-5"><h2 className="title-md">{t}</h2><p className="mt-2 max-w-[44ch] text-mute">{d}</p></figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap grid gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal className="lg:sticky lg:top-32 lg:self-start">
            <h2 className="title-xl max-w-[10ch]">Why people keep them.</h2>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              <Link to="/shop" className="btn btn-primary">Find your plant</Link>
              <Link to="/care" className="link">How to look after it</Link>
            </div>
          </Reveal>
          <dl>
            {REASONS.map(([t, d]) => (
              <div key={t} className="border-t border-line py-7 lg:py-9">
                <dt className="title-md">{t}</dt>
                <dd className="mt-2 max-w-[48ch] text-mute">{d}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <Footer />
    </main>
  );
}
