import { whatsapp } from "../../lib/links.js";
import { WhatsApp } from "../Icons.jsx";
import Reveal from "../Reveal.jsx";

const WAYS = [
  {
    title: "Pop-up stalls",
    text: "Plants, pots and miniatures on a table, and us behind it. Pick one up, ask us anything, and take it home.",
    ask: "Invite our stall", message: "Hi Something & Co! I'd like to invite your pop-up stall to an event.",
    photo: "stall", alt: "A visitor choosing plants at our stall table",
  },
  {
    title: "Workshops for kids",
    text: "Children choose the pieces, get their hands in the soil and plant a little garden of their own.",
    ask: "Plan a workshop", message: "Hi Something & Co! I'd like to plan a planting workshop for kids.",
    photo: "workshop", alt: "Someone making a miniature garden at our workshop table",
  },
];

/** What we do away from the website. */
export default function InPerson() {
  return (
    <section className="section bg-white">
      <div className="wrap">
        <Reveal className="grid gap-5 lg:grid-cols-2 lg:items-end">
          <h2 className="title-xl max-w-[12ch]">Meet us in person.</h2>
          <p className="lede max-w-[42ch] lg:justify-self-end">We also set up stalls and run planting workshops. Tell us the place and the date, and we'll take it from there.</p>
        </Reveal>
        <div className="mt-12 grid gap-x-5 gap-y-16 lg:mt-16 lg:grid-cols-2">
          {WAYS.map(({ title, text, ask, message, photo, alt }) => (
            <article key={title}>
              {/* one photo each: two side by side read as two more things on offer */}
              <img src={`/images/gallery/${photo}.webp`} alt={alt} loading="lazy" className="aspect-[5/4] w-full rounded-media object-cover" />
              <h3 className="title-lg mt-6" style={{ fontSize: "clamp(1.5rem, 2.1vw, 2rem)" }}>{title}</h3>
              <p className="mt-2 max-w-[46ch] text-mute">{text}</p>
              <a href={whatsapp(message)} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-6"><WhatsApp /> {ask}</a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
