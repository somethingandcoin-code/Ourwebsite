// import InfiniteGallery from "./components/InfiniteGallery.jsx";
import SocialCards from "./components/ui/card-fan-carousel.jsx";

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
  { value: "200+", label: "Plants homed" },
  { value: "12+", label: "Varieties grown" },
  { value: "4+", label: "Years growing" },
  { value: "100%", label: "Grown with love" },
];

const categories = [
  { name: "Succulents", desc: "Hardy, sculptural, and endlessly varied — perfect for any desk or shelf." },
  { name: "Terrariums", desc: "Self-contained living landscapes hand-crafted in glass." },
  { name: "Rare Finds", desc: "Unusual cultivars sourced from speciality growers across India." },
  { name: "Gift Sets", desc: "Thoughtfully curated plant bundles for every occasion." },
];

export default function App() {
  return (
    <div className="min-h-screen w-full bg-[#F7F5F0] font-sans text-[#111]">

      {/* ── Navbar ── */}
      <header className="w-full border-b border-black/8 sticky top-0 z-50 bg-[#F7F5F0]/90 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6 md:px-10 h-16 flex items-center justify-between">
          <nav className="hidden md:flex items-center gap-8 text-sm tracking-wide text-black/50">
            <a href="#" className="hover:text-black transition-colors">Shop</a>
            <a href="#" className="hover:text-black transition-colors">About</a>
            <a href="#" className="hover:text-black transition-colors">Care</a>
          </nav>

          <a href="#" className="absolute left-1/2 -translate-x-1/2">
            <img src="/logo.svg" alt="Something & Co" className="h-10 w-10" />
          </a>

          <a
            href="#"
            className="ml-auto text-sm px-4 py-2 rounded-full bg-[#002A25] text-white hover:bg-[#003d35] transition-colors tracking-wide"
          >
            Visit Nursery
          </a>
        </div>
      </header>

      {/* ── Hero ── */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 pt-20 pb-10 text-center">
        <p className="text-xs uppercase tracking-[0.25em] text-black/40 mb-6">Bengaluru · Est. 2020</p>
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif italic font-light leading-[1.05] text-[#111] mb-6">
          For a Greener<br />Tomorrow
        </h1>
        <p className="text-base md:text-lg text-black/50 max-w-xl mx-auto leading-relaxed">
          Succulents, terrariums, and rare plants — grown with care in the heart of Bengaluru.
        </p>
      </section>

      {/* ── Card Fan Gallery ── */}
      <section className="py-8">
        <SocialCards cards={plantCards} />
      </section>

      {/* ── Stats ── */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 py-20 border-t border-black/8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
          {stats.map((s) => (
            <div key={s.value} className="text-center">
              <p className="text-4xl md:text-5xl font-serif italic text-[#002A25] mb-2">{s.value}</p>
              <p className="text-sm text-black/40 tracking-wide uppercase">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Categories ── */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 py-20 border-t border-black/8">
        <p className="text-xs uppercase tracking-[0.25em] text-black/40 mb-12">What we grow</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {categories.map((c) => (
            <div key={c.name} className="group">
              <div className="h-px bg-black/10 mb-6 group-hover:bg-[#002A25] transition-colors duration-300" />
              <h3 className="text-lg font-serif italic mb-3 text-[#111]">{c.name}</h3>
              <p className="text-sm text-black/45 leading-relaxed mb-4">{c.desc}</p>
              <a href="#" className="text-xs uppercase tracking-widest text-[#002A25] hover:underline">
                Explore →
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
              <p className="font-serif italic text-lg text-[#111]">Something & Co</p>
              <p className="text-sm text-black/40 mt-1">Bengaluru, India</p>
              <p className="text-sm text-black/40">somethingandco.in@gmail.com</p>
            </div>
          </div>

          <div className="flex gap-16 text-sm text-black/45">
            <div className="flex flex-col gap-3">
              <p className="text-xs uppercase tracking-widest text-black/30 mb-1">Navigate</p>
              <a href="#" className="hover:text-black transition-colors">Shop</a>
              <a href="#" className="hover:text-black transition-colors">About</a>
              <a href="#" className="hover:text-black transition-colors">Care Guide</a>
              <a href="#" className="hover:text-black transition-colors">Contact</a>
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

    </div>
  );
}
