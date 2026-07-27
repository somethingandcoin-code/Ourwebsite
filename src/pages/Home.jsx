import SocialCards from "../components/ui/card-fan-carousel.jsx";

const plantCards = [
  { imgUrl: "/images/DSC07932.jpg" },
  { imgUrl: "/images/DSC07934.jpg" },
  { imgUrl: "/images/DSC07941.jpg" },
  { imgUrl: "/images/DSC07942.jpg" },
  { imgUrl: "/images/DSC07948.jpg" },
  { imgUrl: "/images/DSC07952.jpg" },
  { imgUrl: "/images/DSC07957.jpg" },
  { imgUrl: "/images/DSC07961.jpg" },
  { imgUrl: "/images/DSC07966.jpg" },
  { imgUrl: "/images/DSC07973.jpg" },
  { imgUrl: "/images/DSC07982.jpg" },
  { imgUrl: "/images/DSC07987.jpg" },
  { imgUrl: "/images/DSC07995.jpg" },
  { imgUrl: "/images/DSC07996.jpg" },
  { imgUrl: "/images/DSC08010.jpg" },
  { imgUrl: "/images/DSC08013.jpg" },
  { imgUrl: "/images/DSC08020.jpg" },
  { imgUrl: "/images/DSC08026.jpg" },
  { imgUrl: "/images/DSC08028.jpg" },
  { imgUrl: "/images/DSC08033.jpg" },
  { imgUrl: "/images/DSC08043.jpg" },
  { imgUrl: "/images/DSC08049.jpg" },
  { imgUrl: "/images/DSC08056.jpg" },
  { imgUrl: "/images/DSC08062.jpg" },
  { imgUrl: "/images/DSC08065.jpg" },
  { imgUrl: "/images/DSC08070.jpg" },
  { imgUrl: "/images/DSC08072.jpg" },
  { imgUrl: "/images/DSC08077.jpg" },
  { imgUrl: "/images/IMG_0814.PNG" },
  { imgUrl: "/images/IMG_1092.PNG" },
  { imgUrl: "/images/IMG_6456.jpg" },
  { imgUrl: "/images/IMG_6461.JPG" },
  { imgUrl: "/images/IMG_6546.jpg" },
  { imgUrl: "/images/IMG_6550.jpg" },
  { imgUrl: "/images/IMG_6567.jpg" },
  { imgUrl: "/images/IMG_7932.PNG" },
];

const stats = [
  { value: "100%", label: "Gift-ready" },
  { value: "3", label: "Product worlds" },
  { value: "∞", label: "Ways to grow" },
  { value: "1", label: "Philosophy" },
];

const categories = [
  { name: "Plants", desc: "Succulents, cactus, and indoor plants — each one chosen because it's genuinely beautiful." },
  { name: "DIY Kits", desc: "Everything you need to build something alive. Pot, soil, plant, crystals. Just add you." },
  { name: "Miniatures", desc: "Handcrafted clay pieces made for gifting, displaying, and making a shelf feel like yours." },
  { name: "Gift Sets", desc: "Curated bundles that arrive feeling thoughtful. Because they are." },
];

export default function Home() {
  return (
    <>
      {/* ── Hero ── */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 pt-16 pb-4 text-center">
        <p className="text-xs uppercase tracking-[0.25em] text-black/40 mb-5">Bengaluru · Lifestyle Gifting</p>
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-semibold tracking-tight leading-[1.05] text-[#111] mb-5">
          Make Something<br />Beautiful.
        </h1>
        <p className="text-base md:text-lg text-black/50 max-w-xl mx-auto leading-relaxed">
          We believe every gift should become something memorable. Plants, DIY kits, and handmade miniatures — created for people who care.
        </p>
      </section>

      {/* ── Card Fan Gallery ── */}
      <section className="pt-4 pb-8">
        <SocialCards cards={plantCards} />
      </section>

      {/* ── Stats ── */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 py-20 border-t border-black/8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
          {stats.map((s) => (
            <div key={s.value} className="text-center">
              <p className="text-4xl md:text-5xl font-bold text-[#002A25] mb-2">{s.value}</p>
              <p className="text-sm text-black/40 tracking-wide uppercase">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Categories ── */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 py-20 border-t border-black/8">
        <p className="text-xs uppercase tracking-[0.25em] text-black/40 mb-12">What we make</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {categories.map((c) => (
            <div key={c.name} className="group">
              <div className="h-px bg-black/10 mb-6 group-hover:bg-[#002A25] transition-colors duration-300" />
              <h3 className="text-lg font-semibold mb-3 text-[#111]">{c.name}</h3>
              <p className="text-sm text-black/45 leading-relaxed mb-4">{c.desc}</p>
              <a href="#" className="text-xs uppercase tracking-widest text-[#002A25] hover:underline">
                Discover →
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="border-t border-black/8 mt-10">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-14 flex flex-col md:flex-row justify-between gap-10">
          <div className="flex items-start gap-4">
            <img src="/logo.svg" alt="Something & Co" className="h-10 w-10 mt-1" />
            <div>
              <p className="font-semibold text-lg text-[#111]">Something & Co</p>
              <p className="text-sm text-black/40 mt-1">Bengaluru, India</p>
              <p className="text-sm text-black/40">somethingandco.in@gmail.com</p>
              <p className="text-xs text-black/30 mt-3 max-w-[200px] leading-relaxed">Every gift should become something memorable.</p>
            </div>
          </div>

          <div className="flex gap-16 text-sm text-black/45">
            <div className="flex flex-col gap-3">
              <p className="text-xs uppercase tracking-widest text-black/30 mb-1">Navigate</p>
              <a href="/shop" className="hover:text-black transition-colors">Shop</a>
              <a href="/about" className="hover:text-black transition-colors">About</a>
              <a href="/care" className="hover:text-black transition-colors">Care Guide</a>
              <a href="/benefits" className="hover:text-black transition-colors">Benefits</a>
            </div>
            <div className="flex flex-col gap-3">
              <p className="text-xs uppercase tracking-widest text-black/30 mb-1">Follow</p>
              <a href="#" className="hover:text-black transition-colors">Instagram</a>
              <a href="#" className="hover:text-black transition-colors">WhatsApp</a>
            </div>
          </div>
        </div>
        <div className="border-t border-black/8 px-6 md:px-10 py-5 max-w-7xl mx-auto flex justify-between text-xs text-black/30">
          <p>© 2026 Something & Co. All rights reserved.</p>
          <p>somethingandco.in</p>
        </div>
      </footer>
    </>
  );
}
