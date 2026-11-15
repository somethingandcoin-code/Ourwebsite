import { Link } from "react-router-dom";
import Footer from "../components/Footer.jsx";

const benefits = [
  {
    title: "Calmer air, quieter mind",
    body: "A living plant softens a room. Succulents ask little and give a steady sense of care — a small ritual that pulls you out of the scroll.",
    img: "/images/DSC07934.jpg",
    place: "Home · Desk · Shelf",
  },
  {
    title: "Made for small spaces",
    body: "Apartments, studios, shared offices — succulents thrive in pots that fit a windowsill or monitor ledge. Big presence, tiny footprint.",
    img: "/images/DSC07941.jpg",
    place: "Windowsill · Ledge",
  },
  {
    title: "Low effort, high reward",
    body: "Busy weeks? They wait. Water when dry, give them light, and they keep looking sculptural. Ideal if you want green without a second job.",
    img: "/images/DSC07982.jpg",
    place: "Office · Home",
  },
  {
    title: "A gentler workday",
    body: "On a desk, a plant is a pause button. Something to look at between meetings — a reminder that growth can be slow and still count.",
    img: "/images/DSC08013.jpg",
    place: "Workstation · Studio",
  },
  {
    title: "Natural focus cue",
    body: "Soft texture and colour break up screens and white walls. Many people find a plant nearby makes deep work feel a little more human.",
    img: "/images/DSC08028.jpg",
    place: "Study · Creative space",
  },
  {
    title: "Gifts that keep growing",
    body: "Unlike flowers that fade in days, a succulent becomes part of someone’s routine. It lasts — and that makes the gesture feel lasting too.",
    img: "/images/DSC08077.jpg",
    place: "Gifting · Hosting",
  },
];

const places = [
  {
    title: "At home",
    points: [
      "Brightens entryways and kitchen corners",
      "Teaches kids a simple care habit",
      "Pairs beautifully with books and ceramics",
      "Looks intentional without clutter",
    ],
    img: "/images/DSC07948.jpg",
  },
  {
    title: "At the office",
    points: [
      "Personalises a shared desk or cabin",
      "Survives weekends without drama",
      "Starts conversations that aren’t about work",
      "Fits corporate gifting and team welcome kits",
    ],
    img: "/images/DSC08033.jpg",
  },
];

const stats = [
  { value: "Low", label: "Maintenance" },
  { value: "Small", label: "Space needed" },
  { value: "Years", label: "Of growth" },
  { value: "Any", label: "Room with light" },
];

export default function Benefits() {
  return (
    <div className="min-h-screen bg-cream">
      {/* Hero */}
      <section className="mesh-cream border-b border-black/8">
       <div className="max-w-7xl mx-auto px-6 md:px-10 pt-20 pb-12">
        <p className="text-xs uppercase tracking-[0.25em] text-black/40 mb-6 animate-fade-in">Benefits</p>
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
          <h1 className="text-5xl md:text-6xl font-semibold tracking-tight text-ink leading-[1.05] max-w-2xl animate-fade-up">
            Why keep succulents at{" "}
            <span className="font-display italic font-normal text-forest">home or office.</span>
          </h1>
          <div className="max-w-sm">
            <p className="text-base text-black/50 leading-relaxed mb-5">
              Not just decoration — a small living presence that makes everyday spaces feel more yours.
            </p>
            <Link
              to="/care"
              className="inline-flex text-sm font-medium text-[#002A25] hover:underline"
            >
              How to care for them →
            </Link>
          </div>
        </div>
       </div>
      </section>

      {/* Full-bleed atmosphere image */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 pb-16">
        <div className="relative overflow-hidden rounded-3xl h-[320px] md:h-[480px]">
          <img
            src="/images/DSC07952.jpg"
            alt="Succulents in a lived-in space"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent" />
          <p className="absolute bottom-8 left-8 md:bottom-10 md:left-10 text-white text-xl md:text-2xl font-semibold max-w-md leading-snug">
            A little green goes further than you’d think.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 pb-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 border-y border-black/8 py-10">
          {stats.map((s) => (
            <div key={s.label} className="text-center md:text-left">
              <p className="text-3xl md:text-4xl font-semibold text-[#002A25] mb-1">{s.value}</p>
              <p className="text-xs uppercase tracking-widest text-black/40">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Benefit stories */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 pb-8">
        <p className="text-xs uppercase tracking-[0.25em] text-black/40 mb-3">What they bring</p>
        <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-[#111] mb-12 max-w-xl">
          Six quiet reasons people keep coming back to them.
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((b) => (
            <article
              key={b.title}
              className="bg-white rounded-2xl overflow-hidden border border-black/5 flex flex-col"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img src={b.img} alt={b.title} className="w-full h-full object-cover" />
              </div>
              <div className="p-6 flex flex-col flex-1">
                <p className="text-[11px] uppercase tracking-wider text-[#002A25]/70 mb-2">{b.place}</p>
                <h3 className="text-lg font-semibold text-[#111] mb-2">{b.title}</h3>
                <p className="text-sm text-black/50 leading-relaxed flex-1">{b.body}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Home vs office */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 py-16 md:py-20">
        <p className="text-xs uppercase tracking-[0.25em] text-black/40 mb-3">Where they shine</p>
        <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-[#111] mb-12">
          Home and office, same plant — different joy.
        </h2>

        <div className="grid md:grid-cols-2 gap-6">
          {places.map((place) => (
            <div key={place.title} className="rounded-3xl overflow-hidden bg-white border border-black/5">
              <div className="aspect-[16/10] overflow-hidden">
                <img src={place.img} alt={place.title} className="w-full h-full object-cover" />
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-semibold text-[#111] mb-5">{place.title}</h3>
                <ul className="space-y-3">
                  {place.points.map((point) => (
                    <li key={point} className="flex gap-3 text-sm text-black/55 leading-relaxed">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#002A25] shrink-0" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Quote / closing */}
      <section className="bg-[#002A25] text-white">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-16 md:py-20 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-white/40 mb-5">Our take</p>
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight leading-snug mb-6">
              You don’t need a garden to feel a little more alive at home.
            </h2>
            <p className="text-white/60 leading-relaxed max-w-md">
              One well-chosen succulent on a sill or desk is enough to start. Grow from there — or stay with one. Both count.
            </p>
          </div>
          <div className="overflow-hidden rounded-2xl aspect-[4/3]">
            <img
              src="/images/DSC08010.jpg"
              alt="Something & Co plants"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* CTAs */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 py-16">
        <div className="grid md:grid-cols-2 gap-4">
          <Link
            to="/shop"
            className="group rounded-2xl bg-white border border-black/8 p-8 hover:border-[#002A25]/30 transition-colors"
          >
            <p className="text-xs uppercase tracking-widest text-black/35 mb-3">Shop</p>
            <h3 className="text-xl font-semibold text-[#111] mb-2 group-hover:text-[#002A25] transition-colors">
              Find your plant →
            </h3>
            <p className="text-sm text-black/45 leading-relaxed">
              Plants, DIY kits, and gift sets — ready for home or office.
            </p>
          </Link>
          <Link
            to="/care"
            className="group rounded-2xl bg-white border border-black/8 p-8 hover:border-[#002A25]/30 transition-colors"
          >
            <p className="text-xs uppercase tracking-widest text-black/35 mb-3">Care</p>
            <h3 className="text-xl font-semibold text-[#111] mb-2 group-hover:text-[#002A25] transition-colors">
              Step-by-step care guide →
            </h3>
            <p className="text-sm text-black/45 leading-relaxed">
              Unpack, pot, place, and keep them thriving with simple visuals.
            </p>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
