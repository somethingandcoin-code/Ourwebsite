import { whatsapp } from "../../lib/links.js";
import { WhatsApp } from "../Icons.jsx";
import Reveal from "../Reveal.jsx";

const WAYS = [
  {
    title: "Pop-up stalls",
    text: "Plants, pots and miniatures on a table, and us behind it. Pick one up, ask us anything, and take it home.",
    ask: "Invite our stall", message: "Hi Something & Co! I'd like to invite your pop-up stall to an event.",
    photo: "stall-card", at: "50% 52%", alt: "A visitor choosing plants at our stall table",
  },
  {
    title: "Workshops for kids",
    text: "Children choose the pieces, get their hands in the soil and plant a little garden of their own.",
    ask: "Plan a workshop", message: "Hi Something & Co! I'd like to plan a planting workshop for kids.",
    photo: "workshop-card", at: "50% 54%", alt: "Someone making a miniature garden at our workshop table",
  },
];

/** What we do away from the website. */
export default function InPerson() {
  return (
    <section className="section bg-white">
      <div className="wrap">
        <Reveal className="grid gap-5 lg:grid-cols-2 lg:items-end">
          <h2 className="title-xl max-w-[12ch]">Meet us in person.</h2>
          <p className="lede max-w-[42ch] lg:justify-self-end">Invite our stall to your event, or plan a planting workshop for children. Send us the place and the date to start.</p>
        </Reveal>
        <div className="mt-12 grid gap-3 lg:mt-16 lg:grid-cols-2 lg:gap-5">
          {WAYS.map(({ title, text, ask, message, photo, at, alt }) => (
            <article key={title} className="grid rounded-media bg-stage p-2.5 sm:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
              {/* one photo each: two side by side read as two more things on offer */}
              <img src={`/images/gallery/${photo}.webp`} alt={alt} loading="lazy" style={{ objectPosition: at }} className="aspect-[3/2] w-full rounded-xl object-cover sm:aspect-square sm:h-full lg:aspect-[3/4]" />
              <div className="flex flex-col items-start px-2.5 pb-3 pt-5 sm:p-6 lg:p-7">
                <h3 className="title-lg" style={{ fontSize: "clamp(1.5rem, 2.1vw, 2rem)" }}>{title}</h3>
                <p className="mb-6 mt-3 max-w-[34ch] text-pretty text-mute">{text}</p>
                <a href={whatsapp(message)} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-auto"><WhatsApp /> {ask}</a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
