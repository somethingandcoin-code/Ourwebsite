import { Link } from "react-router-dom";
import Footer from "../components/Footer.jsx";
import Reveal from "../components/Reveal.jsx";

const REASONS = [
  ["It waits for you", "Water it only when the soil is fully dry. That's about once a week in summer, and every 3 to 4 weeks in winter."],
  ["It fits almost anywhere", "Our succulents grow in pots about 2 inches wide. All they need is a bright spot."],
  ["It tells you what's wrong", "Wrinkled leaves mean it's thirsty. Mushy leaves mean too much water. You can learn the signs in a minute."],
  ["It's nice to look at", "Between meetings, or while the kettle boils, there's something green on the sill and sometimes a new leaf."],
  ["Each one looks different", "Some are striped, some trail over the edge of the pot, and some turn pink at the tips."],
  ["It outlasts a bouquet", "Cut flowers fade in days. A succulent can sit on the same sill for years."],
];
const PLACES = [
  ["At home", "A kitchen sill or a bright spot by the door is enough. Watering it is a job a child can do.", "sill", "A blue echeveria on a sunlit stone windowsill"],
  ["At work", "It sits beside your monitor and copes with a weekend alone. It also makes a good welcome for someone new.", "desk", "A gasteria in a terracotta pot on an oak desk"],
];

export default function Benefits() {
  return (
    <main>
      <section className="page-top">
        <div className="wrap">
          <h1 className="title-xl max-w-[15ch]">Start with one small plant.</h1>
          <p className="lede mt-6 max-w-[42ch]">A succulent takes up less room than a coffee cup, and it won't mind if you have a busy week.</p>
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
