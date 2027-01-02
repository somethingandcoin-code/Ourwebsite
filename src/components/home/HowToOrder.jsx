import { useMemo } from "react";
import { Link } from "react-router-dom";
import { formatINR } from "../../context/CartContext.jsx";
import { whatsapp } from "../../lib/links.js";
import { parts } from "../../lib/make.js";
import { slugOf } from "../../lib/size.js";
import Reveal from "../Reveal.jsx";

// One order, followed through all three pictures. Each piece has a stand-in for when it sells out.
const ORDER = [
  ["plants", "zebra", "Zebra Haworthia"],
  ["pots", "caramel-glaze-basin-medium", "Caramel Glaze Basin (Medium)"],
  ["minis", "bridge-white", "Bridge (White)"],
];

/** The three pieces at today's prices. Without billing they keep their names and go without a price. */
function fill(catalogue) {
  const stock = parts(catalogue);
  return ORDER.map(([kind, slug, name]) => {
    const sold = stock[kind].filter((p) => p.price != null);
    const p = sold.find((one) => slugOf(one) === slug) || sold[0];
    return p ? { slug: slugOf(p), name: p.name, price: p.price } : { slug, name, price: null };
  });
}

const late = (i) => ({ transitionDelay: `${350 + i * 220}ms` });

function Bag({ pieces, total }) {
  return (
    <div className="w-full">
      <ul>
        {pieces.map(({ slug, name, price }, i) => (
          <li key={slug} className="step-piece flex items-center gap-3.5 border-b border-line py-2.5 first:pt-0" style={late(i)}>
            <span className="grid h-14 w-14 shrink-0 place-items-center rounded-panel bg-stage p-1.5">
              <img src={`/images/shelf/${slug}.webp`} alt="" loading="lazy" className="max-h-full max-w-full object-contain" />
            </span>
            <span className="min-w-0 flex-1 text-balance">{name}</span>
            {price != null && <span className="shrink-0 tnum">{formatINR(price)}</span>}
          </li>
        ))}
      </ul>
      {total != null && (
        <p className="step-piece title-md flex justify-between pt-4" style={late(3)}><span>Subtotal</span><span className="tnum">{formatINR(total)}</span></p>
      )}
    </div>
  );
}

function Address() {
  return (
    <div className="grid w-full gap-4">
      {[["Full name", "Ananya Rao"], ["Address", "Indiranagar, Bengaluru"], ["Gift message", "Happy birthday, Amma"]].map(([label, value], i) => (
        <div key={label}>
          <p className="text-sm text-mute">{label}</p>
          <p className="mt-1.5 flex h-12 items-center rounded-panel bg-stage px-3.5"><span className="step-piece truncate" style={late(i)}>{value}</span></p>
        </div>
      ))}
    </div>
  );
}

function Chat({ pieces, total }) {
  return (
    <div className="flex w-full flex-col gap-3">
      <div className="step-piece ml-auto max-w-[88%] rounded-[18px] rounded-br-md bg-forest px-4 py-3 text-white" style={late(0)}>
        <p>Hi Something &amp; Co! I'd like to order:</p>
        <ul className="mt-2 text-white/80">
          {pieces.map(({ slug, name }) => <li key={slug} className="pl-3 -indent-3">• {name}{"\u00a0×\u00a01"}</li>)}
        </ul>
        {total != null && <p className="mt-2 tnum">Subtotal: {formatINR(total)}</p>}
      </div>
      <div className="step-piece mr-auto max-w-[82%] rounded-[18px] rounded-bl-md bg-stage px-4 py-3" style={late(3)}>
        All three are in stock. When would you like them?
      </div>
    </div>
  );
}

/** How an order goes, shown with the bag, the form and the message people will meet. */
export default function HowToOrder({ catalogue }) {
  const pieces = useMemo(() => fill(catalogue), [catalogue]);
  const total = pieces.every((p) => p.price != null) ? pieces.reduce((sum, p) => sum + p.price, 0) : null;
  const steps = [
    ["Fill your bag", "Take plants, pots and miniatures off the shelves, or plant a pot of your own.", <Bag pieces={pieces} total={total} />],
    ["Tell us where it goes", "Add the address, and a gift message if it's for someone else.", <Address />],
    ["Confirm on WhatsApp", "Your order is written for you, so just press send. We reply to confirm stock and delivery.", <Chat pieces={pieces} total={total} />],
  ];
  return (
    <section className="section">
      <div className="wrap">
        <Reveal className="grid gap-7 lg:grid-cols-2 lg:items-end">
          <h2 className="title-xl">How to order.</h2>
          <div className="flex flex-wrap items-center gap-x-7 gap-y-4 lg:justify-self-end">
            <Link to="/shop" className="btn btn-primary">Start shopping</Link>
            <a href={whatsapp("Hi Something & Co! I have a question.")} target="_blank" rel="noopener noreferrer" className="link py-2">Ask us something first</a>
          </div>
        </Reveal>
        <ol className="mt-12 grid grid-cols-1 gap-x-5 gap-y-10 lg:mt-16 lg:grid-cols-3 lg:gap-y-6">
          {steps.map(([title, text, picture], i) => (
            <Reveal as="li" key={title} className="lg:row-span-2 lg:grid lg:grid-rows-subgrid sm:max-lg:grid sm:max-lg:grid-cols-2 sm:max-lg:items-center sm:max-lg:gap-8">
              <div aria-hidden className="flex min-w-0 items-center rounded-media bg-white p-5 text-[15px] leading-snug sm:min-h-[316px] sm:p-7">{picture}</div>
              <div className="max-sm:mt-5">
                <h3 className="title-md flex gap-3"><span className="text-mute tnum">{i + 1}</span>{title}</h3>
                <p className="mt-2 max-w-[38ch] text-pretty text-mute">{text}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
