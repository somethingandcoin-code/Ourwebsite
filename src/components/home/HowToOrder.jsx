import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { formatINR } from "../../context/CartContext.jsx";
import { deliveryFee, FREE_DELIVERY_FROM } from "../../lib/delivery.js";
import { whatsapp } from "../../lib/links.js";
import { parts } from "../../lib/make.js";
import { paymentReady } from "../../lib/pay.js";
import { slugOf } from "../../lib/size.js";
import { WhatsApp } from "../Icons.jsx";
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

const PIN = "560038"; // the made-up order goes to Indiranagar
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
      {[["Full name", "Ananya Rao"], ["Address", `Indiranagar, Bengaluru ${PIN}`], ["Gift message", "Happy birthday, Amma"]].map(([label, value], i) => (
        <div key={label}>
          <p className="text-sm text-mute">{label}</p>
          <p className="mt-1.5 flex h-12 items-center rounded-panel bg-stage px-3.5"><span className="step-piece truncate" style={late(i)}>{value}</span></p>
        </div>
      ))}
    </div>
  );
}

function Pay({ total }) {
  const fee = total == null ? null : deliveryFee(PIN, total);
  const rows = total == null ? [] : [["Subtotal", formatINR(total)], ["Delivery", fee ? formatINR(fee) : "Free"]];
  return (
    <div className="w-full">
      <ul className="grid gap-2">
        {["UPI", "Card", "Net banking"].map((way, i) => (
          <li key={way} className={`step-piece flex h-11 items-center gap-3 rounded-panel px-3.5 ${i ? "bg-stage" : "bg-white ring-[1.5px] ring-inset ring-forest"}`} style={late(i)}>
            <span className={`h-4 w-4 rounded-full ${i ? "ring-[1.5px] ring-inset ring-mute/40" : "border-[5px] border-forest"}`} />{way}
          </li>
        ))}
      </ul>
      {rows.length > 0 && (
        <div className="step-piece mt-4" style={late(3)}>
          {rows.map(([what, much]) => <p key={what} className="flex justify-between py-0.5 text-mute"><span>{what}</span><span className="tnum">{much}</span></p>)}
        </div>
      )}
      <p className="step-piece mt-3 grid h-12 place-items-center rounded-[14px] bg-forest font-medium text-white tnum" style={late(4)}>Pay{total != null && ` ${formatINR(total + fee)}`}</p>
    </div>
  );
}

/** What happens instead while online payment is off. */
function Send({ pieces }) {
  return (
    <div className="w-full">
      <div className="step-piece rounded-panel bg-stage p-4" style={late(0)}>
        <p>Hi Something &amp; Co! I'd like to order:</p>
        <ul className="mt-3 grid gap-1.5">{pieces.map(({ slug, name }) => <li key={slug}>1 × {name}</li>)}</ul>
        <p className="mt-3 text-mute">Indiranagar, Bengaluru {PIN}</p>
      </div>
      <p className="step-piece mt-3 flex h-12 items-center justify-center gap-2.5 rounded-[14px] bg-forest font-medium text-white" style={late(2)}><WhatsApp /> Order on WhatsApp</p>
    </div>
  );
}

/** How an order goes, shown with the bag, the form and the payment people will meet. */
export default function HowToOrder({ catalogue }) {
  const pieces = useMemo(() => fill(catalogue), [catalogue]);
  const [online, setOnline] = useState(true);
  useEffect(() => { paymentReady().then(setOnline); }, []);
  const total = pieces.every((p) => p.price != null) ? pieces.reduce((sum, p) => sum + p.price, 0) : null;
  const steps = [
    ["Fill your bag", "Take plants, pots and miniatures off the shelves, or plant a pot of your own.", <Bag pieces={pieces} total={total} />],
    ["Tell us where it goes", `Add the address, and a gift message if it's for someone else. Delivery is free from ${formatINR(FREE_DELIVERY_FROM)}.`, <Address />],
    online ? ["Pay online", "By UPI, card or net banking. Your order reaches us straight away, and we message you to arrange delivery.", <Pay total={total} />]
      : ["Send it to us", "Your order opens in WhatsApp, ready to send. We reply there to arrange payment and delivery.", <Send pieces={pieces} />],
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
