import { useEffect, useRef, useState } from "react";
import Footer from "../components/Footer.jsx";
import { Check, WhatsApp } from "../components/Icons.jsx";
import { GIFT_PARTS } from "../components/ReturnGifts.jsx";
import { checkGifts, earliest, giftMessage, sayDate } from "../lib/gifts.js";
import { whatsapp } from "../lib/links.js";

const KINDS = [["Pots", "A planted pot each"], ["Sets", "A small garden or kit each"]];
const EXTRAS = ["Charms", "Stickers", "A message"];
const ALT = { charm: "A tiny pink scooter", sticker: "A sticker on the front of a white pot", message: "A printed birthday card in a gift box" };

/** Made to order, so this asks for a price instead of adding to the bag. */
export default function ReturnGiftsPage() {
  const [kind, setKind] = useState(KINDS[0][0]);
  const [extras, setExtras] = useState(EXTRAS);
  const [form, setForm] = useState({ count: "", date: "", words: "" });
  const [fields, setFields] = useState(null);
  const box = useRef(null);
  const first = earliest();

  useEffect(() => {
    if (fields) box.current.querySelector('[aria-invalid="true"]')?.focus();
  }, [fields]);

  const field = (id, label, input) => (
    <div>
      <label htmlFor={`gift-${id}`} className="text-sm text-mute">{label}</label>
      <input id={`gift-${id}`} className="field mt-1.5" value={form[id]} onChange={(e) => setForm({ ...form, [id]: e.target.value })}
        aria-invalid={!!fields?.[id]} aria-describedby={fields?.[id] ? `gift-${id}-error` : undefined} {...input} />
      {fields?.[id] && <p id={`gift-${id}-error`} className="mt-1.5 text-sm text-[#A3341F]">{fields[id]}</p>}
    </div>
  );
  const send = (e) => {
    e.preventDefault();
    const wrong = checkGifts(form);
    setFields(wrong);
    if (wrong) return;
    const words = extras.includes("A message") ? form.words : "";
    window.open(whatsapp(giftMessage({ ...form, words, kind, extras })), "_blank", "noopener");
  };

  return (
    <main>
      <section className="pb-[clamp(72px,9vw,144px)] pt-[112px] lg:pt-[136px]">
        <div className="wrap grid grid-cols-1 items-stretch gap-10 lg:grid-cols-2 lg:gap-20">
          <div className="lg:flex lg:flex-col">
            <h1 className="title-xl">Return gifts for your guests.</h1>
            <p className="lede mt-6 max-w-[42ch]">A pot or a set for each of them, with 3D printed charms, stickers and your own message. Made to order, with 2 weeks' notice.</p>
            <img src="/images/gifts/pot.webp" alt="A succulent in a white pot with a sticker on the front" className="mt-10 aspect-[4/3] w-full rounded-media object-cover object-[50%_38%] lg:aspect-auto lg:min-h-0 lg:flex-1 lg:basis-0" />
          </div>
          <form ref={box} onSubmit={send} noValidate className="rounded-media bg-white p-5 sm:p-8">
            <h2 className="title-md">Plan yours</h2>
            <fieldset className="mt-6">
              <legend className="text-sm text-mute">What should we make?</legend>
              <div className="mt-2 grid grid-cols-2 gap-2">
                {KINDS.map(([name, note]) => (
                  <button key={name} type="button" aria-pressed={kind === name} onClick={() => setKind(name)}
                    className={`rounded-panel bg-stage px-4 py-3.5 text-left transition-shadow ${kind === name ? "ring-[1.5px] ring-inset ring-forest" : ""}`}>
                    <span className="block font-medium">{name}</span><span className="text-sm text-mute">{note}</span>
                  </button>
                ))}
              </div>
            </fieldset>
            <fieldset className="mt-6">
              <legend className="text-sm text-mute">What goes on them?</legend>
              <div className="mt-2 flex flex-wrap gap-2">
                {EXTRAS.map((name) => {
                  const on = extras.includes(name);
                  return (
                    <button key={name} type="button" aria-pressed={on} onClick={() => setExtras(EXTRAS.filter((x) => (x === name ? !on : extras.includes(x))))}
                      className={`flex h-12 items-center gap-2 rounded-panel bg-stage px-4 transition-shadow ${on ? "ring-[1.5px] ring-inset ring-forest" : "text-mute"}`}>
                      {on && <Check />}{name}
                    </button>
                  );
                })}
              </div>
            </fieldset>
            <div className="mt-6 grid gap-x-3 gap-y-4 sm:grid-cols-2">
              {field("count", "How many", { inputMode: "numeric", autoComplete: "off", maxLength: 4, placeholder: "25" })}
              {field("date", "Needed by", { type: "date", min: first })}
            </div>
            <p className="mt-2 text-sm text-mute">The earliest we can have them ready is {sayDate(first)}.</p>
            {extras.includes("A message") && <div className="mt-4">{field("words", "Your message, if you know it already", { autoComplete: "off", maxLength: 200 })}</div>}
            <button type="submit" className="btn btn-primary mt-7 w-full"><WhatsApp /> Ask for a price</button>
            <p className="mt-3 text-center text-sm text-mute">Opens WhatsApp with your plan filled in. You pay only after you've approved it.</p>
          </form>
        </div>
      </section>

      <section className="section bg-white">
        <div className="wrap">
          <h2 className="title-xl">What goes on them.</h2>
          <ul className="mt-12 grid gap-x-5 gap-y-10 md:grid-cols-3 lg:mt-16">
            {GIFT_PARTS.map(([title, text, file]) => (
              <li key={title}>
                <img src={`/images/gifts/${file}.webp`} alt={ALT[file]} loading="lazy" className="aspect-[4/3] w-full rounded-media object-cover" />
                <h3 className="title-md mt-5">{title}</h3>
                <p className="mt-2 max-w-[38ch] text-pretty text-mute">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <Footer />
    </main>
  );
}
