const tips = [
  {
    number: "01",
    title: "Light is everything.",
    body: "Succulents love bright, indirect light. A sunny windowsill is ideal. If the leaves start stretching toward the light, it's asking for more.",
    img: "/images/DSC07966.jpg",
  },
  {
    number: "02",
    title: "Water less than you think.",
    body: "The most common mistake. Let the soil dry out completely between waterings. In summer, once a week is usually right. In winter, once a month is enough.",
    img: "/images/DSC07973.jpg",
  },
  {
    number: "03",
    title: "Drainage matters.",
    body: "Succulents hate sitting in water. Always use well-draining soil and a pot with a drainage hole — or a layer of mesh at the bottom, like in our DIY kits.",
    img: "/images/DSC08020.jpg",
  },
  {
    number: "04",
    title: "Don't stress the roots.",
    body: "When repotting, loosen the roots gently before placing the plant. Settled roots = a happy plant. Rushing it = set it back weeks.",
    img: "/images/DSC08026.jpg",
  },
  {
    number: "05",
    title: "They go dormant. That's fine.",
    body: "In cooler months, growth slows. That doesn't mean something's wrong. Water less, give it light, and let it rest. It'll come back in spring.",
    img: "/images/DSC08056.jpg",
  },
  {
    number: "06",
    title: "Watch the leaves.",
    body: "Soft, mushy leaves = overwatering. Wrinkled, shrivelled leaves = underwatering. Brown tips = too much direct sun. Your plant tells you everything.",
    img: "/images/DSC08065.jpg",
  },
];

export default function Care() {
  return (
    <div className="min-h-screen bg-[#F7F5F0]">

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 pt-20 pb-16 border-b border-black/8">
        <p className="text-xs uppercase tracking-[0.25em] text-black/40 mb-6">Plant care</p>
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <h1 className="text-5xl md:text-6xl font-semibold tracking-tight text-[#111] leading-tight max-w-xl">
            Grow something<br />that lasts.
          </h1>
          <p className="text-base text-black/50 max-w-xs leading-relaxed">
            Succulents are forgiving. Just a few things to keep in mind and yours will thrive.
          </p>
        </div>
      </section>

      {/* Hero images — simple row */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 py-12">
        <div className="grid grid-cols-3 gap-3 h-72 md:h-[480px]">
          <div className="col-span-2 overflow-hidden rounded-2xl h-full">
            <img src="/images/DSC07957.jpg" alt="Succulents" className="w-full h-full object-cover" />
          </div>
          <div className="flex flex-col gap-3 h-full">
            <div className="overflow-hidden rounded-2xl flex-1 min-h-0">
              <img src="/images/DSC08043.jpg" alt="Plant detail" className="w-full h-full object-cover" />
            </div>
            <div className="overflow-hidden rounded-2xl flex-1 min-h-0">
              <img src="/images/DSC08072.jpg" alt="Plant detail" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Care tips */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 py-8">
        <p className="text-xs uppercase tracking-[0.25em] text-black/40 mb-12">Six things to know</p>

        <div className="flex flex-col gap-16">
          {tips.map((tip, i) => (
            <div key={tip.number} className="grid md:grid-cols-2 gap-8 md:gap-16 items-center border-t border-black/8 pt-12">
              {/* Image — swap order on even rows */}
              <div className={`overflow-hidden rounded-2xl ${i % 2 === 1 ? "md:order-2" : ""}`}>
                <img
                  src={tip.img}
                  alt={tip.title}
                  className="w-full aspect-[4/3] object-cover"
                />
              </div>
              {/* Text */}
              <div className={i % 2 === 1 ? "md:order-1" : ""}>
                <p className="text-xs text-[#002A25] font-semibold tracking-widest mb-4">{tip.number}</p>
                <h3 className="text-2xl md:text-3xl font-semibold text-[#111] mb-4 leading-snug">{tip.title}</h3>
                <p className="text-base text-black/50 leading-relaxed">{tip.body}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* DIY kit callout */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 py-20">
        <div className="bg-[#002A25] rounded-2xl p-10 md:p-16 flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <p className="text-xs uppercase tracking-widest text-white/40 mb-3">Build something</p>
            <h2 className="text-2xl md:text-3xl font-semibold text-white leading-snug max-w-md">
              Our DIY kits come with everything you need. Including the care instructions.
            </h2>
          </div>
          <div className="shrink-0 text-left md:text-right">
            <p className="text-sm text-white/50 mb-1">Pot · Mesh · Soil · Plant · Crystals</p>
            <p className="text-sm text-white/50">Just add your hands.</p>
          </div>
        </div>
      </section>

    </div>
  );
}
