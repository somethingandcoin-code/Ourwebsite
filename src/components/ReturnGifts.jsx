import { Link } from "react-router-dom";
import Reveal from "./Reveal.jsx";

export const GIFT_PARTS = [
  ["Charms", "Small 3D printed pieces to match the day: a name, a hobby, a theme.", "charm"],
  ["Stickers", "Your own design, on the pot or the set.", "sticker"],
  ["Your message", "In your own words, with every pot or set.", "message"],
];

/** One offering with three things we can add to it, so it gets one large photo and a list. */
export default function ReturnGifts() {
  return (
    <section data-nav="dark" className="section bg-forest text-white">
      <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center lg:gap-20">
        <img src="/images/gifts/pot.webp" alt="A succulent in a white pot with a sticker on the front" loading="lazy" className="aspect-[4/3] w-full rounded-media object-cover object-[50%_60%] lg:aspect-[5/6]" />
        <Reveal>
          <h2 className="title-xl">Return gifts for your guests.</h2>
          <p className="lede mt-6 max-w-[44ch] !text-white/75">Tell us about the day and how many people are coming. We put together a pot or a set for each of them, and make it yours.</p>
          <ul className="mt-8">
            {GIFT_PARTS.map(([title, text, file]) => (
              <li key={title} className="flex items-center gap-4 border-t border-white/15 py-3.5">
                <img src={`/images/gifts/${file}.webp`} alt="" loading="lazy" className="h-16 w-16 shrink-0 rounded-panel object-cover" />
                <div><h3 className="font-medium">{title}</h3><p className="text-white/70">{text}</p></div>
              </li>
            ))}
          </ul>
          <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-4">
            <Link to="/return-gifts" className="btn btn-light">Plan return gifts</Link>
            <p className="text-white/75">We need 2 weeks' notice.</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
