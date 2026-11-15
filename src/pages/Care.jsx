import { Link } from "react-router-dom";
import Footer from "../components/Footer.jsx";

const steps = [
  {
    number: "01",
    title: "Unpack with care",
    body: "Open your kit or parcel gently. Remove packing around the pot and plant. Keep soil, mesh, and crystals nearby — you’ll need them in order.",
    tip: "Tip: Work on a tray or newspaper. Soil always finds a way.",
    img: "/images/DSC08049.jpg",
  },
  {
    number: "02",
    title: "Prep the pot",
    body: "Place a mesh layer at the base for drainage, then add a base of well-draining soil. Leave room at the top so the plant sits snug without overflowing.",
    tip: "Tip: No drainage hole? Mesh + gritty soil still helps a lot.",
    img: "/images/DSC08056.jpg",
  },
  {
    number: "03",
    title: "Settle the plant",
    body: "Loosen the roots gently, centre the plant, and fill around it with soil. Press lightly — firm enough to hold, soft enough for roots to breathe.",
    tip: "Tip: Don’t bury the crown. Leaves should sit just above the soil.",
    img: "/images/DSC08062.jpg",
  },
  {
    number: "04",
    title: "Finish & place",
    body: "Add top dressing or crystals if you like, wipe the pot clean, and place it somewhere bright with indirect light. Give it a day before the first light water.",
    tip: "Tip: East or north-facing windowsills are usually perfect in Bengaluru.",
    img: "/images/DSC08065.jpg",
  },
];

const careRhythm = [
  {
    title: "Light",
    body: "Bright, indirect light most of the day. A little morning sun is fine. Harsh afternoon sun can scorch leaves.",
    img: "/images/DSC07966.jpg",
  },
  {
    title: "Water",
    body: "Water only when soil is fully dry. Summer: about once a week. Winter: every 3–4 weeks. Soak, then drain — never leave it sitting wet.",
    img: "/images/DSC07973.jpg",
  },
  {
    title: "Soil & pot",
    body: "Gritty, well-draining mix. Prefer pots with a drainage hole. Something & Co kits include mesh so water doesn’t pool at the base.",
    img: "/images/DSC08020.jpg",
  },
  {
    title: "Watch the leaves",
    body: "Mushy = too much water. Wrinkled = thirsty. Stretching tall = needs more light. Brown tips = too much direct sun.",
    img: "/images/DSC08026.jpg",
  },
];

const checklist = [
  "Soil dry before you water",
  "Bright spot, not blazing heat",
  "Wipe dust off leaves monthly",
  "Rotate the pot every few weeks",
  "Less water in cooler months",
  "Ask us on WhatsApp if unsure",
];

export default function Care() {
  return (
    <div className="min-h-screen bg-cream">
      {/* Hero */}
      <section className="mesh-cream border-b border-black/8">
       <div className="max-w-7xl mx-auto px-6 md:px-10 pt-20 pb-12">
        <p className="text-xs uppercase tracking-[0.25em] text-black/40 mb-6 animate-fade-in">Plant care</p>
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
          <h1 className="text-5xl md:text-6xl font-semibold tracking-tight text-ink leading-[1.05] max-w-2xl animate-fade-up">
            How to take care<br />of your{" "}
            <span className="font-display italic font-normal text-forest">succulents.</span>
          </h1>
          <div className="max-w-sm">
            <p className="text-base text-black/50 leading-relaxed mb-5">
              A simple, visual guide — from unpacking to everyday care. Follow the steps and your plant will do the rest.
            </p>
            <Link
              to="/benefits"
              className="inline-flex text-sm font-medium text-[#002A25] hover:underline"
            >
              Why keep succulents at home →
            </Link>
          </div>
        </div>
       </div>
      </section>

      {/* Visual banner */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 pb-16 relative z-0">
        <div className="grid grid-cols-12 gap-3 h-[280px] md:h-[420px] overflow-hidden rounded-2xl">
          <div className="col-span-7 md:col-span-8 overflow-hidden rounded-2xl h-full">
            <img
              src="/images/DSC07957.jpg"
              alt="Succulents on a windowsill"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="col-span-5 md:col-span-4 flex flex-col gap-3 h-full overflow-hidden">
            <div className="overflow-hidden rounded-2xl flex-1 min-h-0">
              <img src="/images/DSC08043.jpg" alt="Close-up of a succulent" className="w-full h-full object-cover" />
            </div>
            <div className="overflow-hidden rounded-2xl flex-1 min-h-0">
              <img src="/images/DSC08072.jpg" alt="Potted plant detail" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Step by step */}
      <section className="relative z-10 bg-[#ECEAE4] border-y border-black/5">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-16 md:py-20">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12">
            <div>
              <p className="text-xs uppercase tracking-[0.25em] text-black/40 mb-3">Step by step</p>
              <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-[#111]">
                From box to windowsill.
              </h2>
            </div>
            <p className="text-sm text-black/45 max-w-xs leading-relaxed">
              Four steps. About fifteen minutes. No green thumb required.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {steps.map((step) => (
              <article
                key={step.number}
                className="group flex flex-col bg-[#F7F5F0] rounded-2xl overflow-hidden border border-black/5"
              >
                <div className="relative overflow-hidden aspect-[4/3] bg-[#E5E2DA]">
                  <img
                    src={step.img}
                    alt={step.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <span className="absolute top-3 left-3 w-9 h-9 rounded-full bg-[#002A25] text-white text-xs font-semibold flex items-center justify-center shadow-sm">
                    {step.number}
                  </span>
                </div>
                <div className="p-5 flex flex-col flex-1">
                  <h3 className="text-lg font-semibold text-[#111] mb-2">{step.title}</h3>
                  <p className="text-sm text-black/50 leading-relaxed mb-4 flex-1">{step.body}</p>
                  <p className="text-xs text-[#002A25] leading-relaxed border-t border-black/8 pt-3">
                    {step.tip}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Everyday rhythm */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 py-16 md:py-20">
        <p className="text-xs uppercase tracking-[0.25em] text-black/40 mb-3">Everyday care</p>
        <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-[#111] mb-12 max-w-xl">
          The rhythm that keeps them thriving.
        </h2>

        <div className="flex flex-col gap-14 md:gap-20">
          {careRhythm.map((item, i) => (
            <div
              key={item.title}
              className="grid md:grid-cols-2 gap-8 md:gap-14 items-center"
            >
              <div className={`overflow-hidden rounded-2xl ${i % 2 === 1 ? "md:order-2" : ""}`}>
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full aspect-[5/4] object-cover"
                />
              </div>
              <div className={i % 2 === 1 ? "md:order-1" : ""}>
                <p className="text-xs font-semibold tracking-widest text-[#002A25] mb-3">
                  {String(i + 1).padStart(2, "0")} · {item.title.toUpperCase()}
                </p>
                <h3 className="text-2xl md:text-3xl font-semibold text-[#111] mb-4 leading-snug">
                  {item.title}
                </h3>
                <p className="text-base text-black/50 leading-relaxed max-w-md">{item.body}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Quick checklist */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 pb-16">
        <div className="rounded-3xl bg-[#002A25] text-white overflow-hidden grid md:grid-cols-2">
          <div className="p-10 md:p-14 flex flex-col justify-center">
            <p className="text-xs uppercase tracking-[0.25em] text-white/40 mb-4">Quick checklist</p>
            <h2 className="text-3xl font-semibold tracking-tight mb-8 leading-snug">
              Keep this nearby until it feels automatic.
            </h2>
            <ul className="space-y-3">
              {checklist.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-white/80">
                  <span className="mt-1 w-4 h-4 rounded-full border border-white/30 flex items-center justify-center shrink-0">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#A8D5C0]" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="min-h-[280px] md:min-h-full">
            <img
              src="/images/DSC07996.jpg"
              alt="Healthy succulents"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Cross links */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 pb-20">
        <div className="grid md:grid-cols-2 gap-4">
          <Link
            to="/benefits"
            className="group rounded-2xl border border-black/8 bg-white p-8 hover:border-[#002A25]/30 transition-colors"
          >
            <p className="text-xs uppercase tracking-widest text-black/35 mb-3">Next</p>
            <h3 className="text-xl font-semibold text-[#111] mb-2 group-hover:text-[#002A25] transition-colors">
              Benefits of succulents →
            </h3>
            <p className="text-sm text-black/45 leading-relaxed">
              Why a small plant on your desk or sill changes how a room feels.
            </p>
          </Link>
          <Link
            to="/shop"
            className="group rounded-2xl border border-black/8 bg-white p-8 hover:border-[#002A25]/30 transition-colors"
          >
            <p className="text-xs uppercase tracking-widest text-black/35 mb-3">Shop</p>
            <h3 className="text-xl font-semibold text-[#111] mb-2 group-hover:text-[#002A25] transition-colors">
              Start with a plant or kit →
            </h3>
            <p className="text-sm text-black/45 leading-relaxed">
              DIY kits include pot, soil, plant, and care notes — ready for day one.
            </p>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
