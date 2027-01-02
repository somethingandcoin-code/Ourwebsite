import { Link } from "react-router-dom";
import Reveal from "./Reveal.jsx";

export const GIFT_PARTS = [
  ["Charms", "Small 3D printed pieces to match the day, like a name or a tiny scooter.", "charm"],
  ["Stickers", "Your own design, on the pot or the set.", "sticker"],
  ["Your message", "In your own words, with every pot or set.", "message"],
];

/** What we can add to a gift, side by side. How long it takes comes straight after the heading, since it decides whether we can help. */
export default function ReturnGifts() {
  return (
    <section data-nav="dark" className="section bg-forest text-white">
      <div className="wrap">
        <Reveal className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 className="title-xl max-w-[14ch]">Return gifts for your guests.</h2>
            <p className="lede mt-6 !text-white/75">We need 2 weeks' notice.</p>
          </div>
          <Link to="/return-gifts" className="btn btn-light self-start lg:self-auto">Plan return gifts</Link>
        </Reveal>
        <ul className="mt-12 grid gap-x-5 gap-y-5 md:grid-cols-3 lg:mt-16">
          {GIFT_PARTS.map(([title, text, file]) => (
            <li key={title} className="grid grid-cols-[2fr_3fr] items-center gap-x-5 md:block">
              <img src={`/images/gifts/${file}.webp`} alt="" loading="lazy" className="aspect-square w-full rounded-media object-cover md:aspect-[4/3]" />
              <div className="md:mt-5">
                <h3 className="title-md">{title}</h3>
                <p className="mt-2 max-w-[38ch] text-pretty text-white/70">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
