import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import Footer from "../components/Footer.jsx";
import Reveal from "../components/Reveal.jsx";
import TintPot from "../components/TintPot.jsx";
import { WhatsApp } from "../components/Icons.jsx";
import { formatINR } from "../context/CartContext.jsx";
import { whatsapp } from "../lib/links.js";

const SHAPES = [
  { id: "ribbed", name: "Ribbed", ratio: 0.977 },
  { id: "faceted", name: "Faceted", ratio: 1.199 },
  { id: "wavy", name: "Wavy", ratio: 0.98 },
  { id: "sculpted", name: "Sculpted", ratio: 1.027 },
];
const COLORS = [
  { name: "Terracotta", hex: "#C47A4A" },
  { name: "Forest", hex: "#0E3B32" },
  { name: "Sand", hex: "#D8C9B0" },
  { name: "Sage", hex: "#8FA68A" },
  { name: "Charcoal", hex: "#3A3A3A" },
  { name: "Cream", hex: "#FBF6EA" },
];
const SIZES = [
  { id: "s", name: "Small", cm: 8, note: "Succulents", price: 699, scale: 0.6 },
  { id: "m", name: "Medium", cm: 12, note: "Herbs and leafy plants", price: 999, scale: 0.8 },
  { id: "l", name: "Large", cm: 18, note: "Statement plants", price: 1399, scale: 1 },
];
const STEPS = [
  ["Design it", "Set the shape, colour and size here, or send us a sketch, a photo or the measurements of an exact spot."],
  ["Approve it", "We turn it into a 3D model and share a render with you. Nothing prints until you say yes."],
  ["We print it", "Your pot is printed once, to order, and packed ready to give."],
];

export default function CustomPots() {
  const [params, setParams] = useSearchParams();
  const shape = SHAPES.find((s) => s.id === params.get("shape")) || SHAPES[0];
  const [color, setColor] = useState(COLORS[0]);
  const [size, setSize] = useState(SIZES[1]);

  const order = whatsapp(
    `Hi Something & Co! I'd like a custom 3D-printed pot:\n• Shape: ${shape.name}\n• Colour: ${color.name}\n• Size: ${size.name}, ${size.cm} cm\n\nEstimated from ${formatINR(size.price)}. Can we start the design?`
  );

  return (
    <main>
      <section className="relative lg:h-[100svh] lg:min-h-[760px]">
        {/* Preview: shape, colour and size all change here */}
        <div className="relative h-[52svh] min-h-[380px] lg:absolute lg:inset-0 lg:h-full">
          {SHAPES.map((s) => (
            <div
              key={s.id}
              aria-hidden={s.id !== shape.id}
              className="absolute bottom-[8%] left-1/2 h-[62%] transition-opacity duration-500 lg:bottom-[19%] lg:left-[52%] lg:h-[min(50%,31vw)]"
              style={{ aspectRatio: s.ratio, transform: "translateX(-50%)", opacity: s.id === shape.id ? 1 : 0 }}
            >
              <div className="relative h-full w-full origin-bottom transition-transform duration-700 ease-move" style={{ transform: `scale(${size.scale})` }}>
                <span className="absolute -bottom-[2.5%] left-[6%] right-[2%] h-[7%]" style={{ background: "radial-gradient(50% 50% at 50% 50%, rgba(12,23,20,.32), transparent)" }} />
                <TintPot shape={s.id} color={color.hex} className="h-full w-full" />
              </div>
            </div>
          ))}
        </div>

        <div className="wrap relative flex h-full flex-col lg:pointer-events-none lg:justify-center lg:pt-16">
          <div className="max-lg:pt-4 lg:flex lg:items-center lg:justify-between">
            <div className="lg:pointer-events-auto lg:w-[min(27vw,380px)]">
              <h1 className="title-lg">Design a pot</h1>
              <p className="mt-3 text-mute">3D-printed once, to order, for the plant you have in mind.</p>
              <fieldset className="mt-9">
                <legend className="text-sm text-mute">Shape</legend>
                <div className="mt-3 grid grid-cols-4 gap-1.5">
                  {SHAPES.map((s) => (
                    <button key={s.id} type="button" aria-pressed={s.id === shape.id} onClick={() => setParams({ shape: s.id }, { replace: true })}
                      className={`flex flex-col items-center gap-2 rounded-panel px-1 pb-2.5 pt-3 text-[13px] transition-colors ${s.id === shape.id ? "bg-white text-ink" : "text-mute hover:text-ink"}`}>
                      <span className="flex h-12 items-end"><img src={`/images/collection/pot-${s.id}-sm.webp`} alt="" className="max-h-full" style={{ height: 44 }} /></span>
                      {s.name}
                    </button>
                  ))}
                </div>
              </fieldset>
            </div>

            <div className="max-lg:mt-8 lg:pointer-events-auto lg:w-[min(24vw,330px)]">
              <fieldset className="min-w-0">
                <legend className="flex w-full justify-between text-sm"><span className="text-mute">Colour</span><span>{color.name}</span></legend>
                <div className="-mx-2 mt-2 flex max-w-[330px] justify-between">
                  {COLORS.map((c) => (
                    <button key={c.name} type="button" onClick={() => setColor(c)} aria-label={c.name} aria-pressed={c === color} className="grid h-12 w-full max-w-12 place-items-center">
                      <span className={`h-7 w-7 rounded-full ring-ink xl:h-8 xl:w-8 ring-offset-[3px] ring-offset-stage transition-shadow ${c === color ? "ring-1" : ""}`}
                        style={{ backgroundColor: c.hex, boxShadow: c === color ? undefined : "inset 0 0 0 1px rgba(12,23,20,.1)" }} />
                    </button>
                  ))}
                </div>
              </fieldset>
              <fieldset className="mt-7">
                <legend className="text-sm text-mute">Size</legend>
                <div className="mt-3 flex flex-col gap-1">
                  {SIZES.map((s) => (
                    <button key={s.id} type="button" aria-pressed={s === size} onClick={() => setSize(s)}
                      className={`-mx-3 flex min-h-[60px] items-center justify-between rounded-panel px-3 text-left text-[15px] transition-colors ${s === size ? "bg-white" : "text-mute hover:text-ink"}`}>
                      <span><span className={s === size ? "font-medium" : ""}>{s.name}, {s.cm} cm</span><span className="block text-sm text-mute">{s.note}</span></span>
                      <span className="tnum">{formatINR(s.price)}</span>
                    </button>
                  ))}
                </div>
              </fieldset>
              <a href={order} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-6 w-full"><WhatsApp /> Start this pot</a>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap grid gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal><h2 className="title-xl max-w-[9ch] lg:sticky lg:top-32">From your idea to your shelf.</h2></Reveal>
          <ol>
            {STEPS.map(([t, d], i) => (
              <li key={t} className="grid grid-cols-[48px_1fr] border-t border-line py-8 lg:py-10">
                <span className="text-mute tnum">{i + 1}</span>
                <div><h3 className="title-md">{t}</h3><p className="mt-2 max-w-[46ch] text-mute">{d}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="pb-[clamp(72px,9vw,144px)]">
        <div className="wrap">
          <img src="/images/pots/pot-texture.jpg" alt="Close-up of fine printed ridges on a green pot" loading="lazy" className="h-[70svh] w-full rounded-media object-cover" />
          <p className="mt-4 text-mute">The surface up close. Fine printed lines you can see and feel.</p>
        </div>
      </section>
      <Footer />
    </main>
  );
}
