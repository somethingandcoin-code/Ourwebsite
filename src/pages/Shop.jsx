const preview = [
  { img: "/images/DSC07948.jpg", label: "Succulents & Cactus" },
  { img: "/images/DSC08049.jpg", label: "DIY Kits" },
  { img: "/images/IMG_0814.PNG", label: "Miniatures" },
];

export default function Shop() {
  return (
    <div className="min-h-screen bg-[#F7F5F0]">

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 pt-20 pb-16 border-b border-black/8">
        <p className="text-xs uppercase tracking-[0.25em] text-black/40 mb-6">Shop</p>
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <h1 className="text-5xl md:text-6xl font-semibold tracking-tight text-[#111] leading-tight">
            Something<br />worth giving.
          </h1>
          <p className="text-base text-black/50 max-w-xs leading-relaxed">
            We're putting the finishing touches on our full collection. Come back soon — or just message us directly.
          </p>
        </div>
      </section>

      {/* Category previews */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {preview.map((cat) => (
            <div key={cat.label} className="group relative overflow-hidden rounded-2xl">
              <img
                src={cat.img}
                alt={cat.label}
                className="w-full aspect-[3/4] object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              <div className="absolute bottom-0 left-0 p-6">
                <p className="text-white font-semibold text-lg">{cat.label}</p>
                <p className="text-white/60 text-xs uppercase tracking-widest mt-1">Coming soon</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Image grid */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 pb-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            "/images/DSC07952.jpg",
            "/images/DSC07961.jpg",
            "/images/DSC07982.jpg",
            "/images/DSC07987.jpg",
            "/images/DSC07995.jpg",
            "/images/DSC07996.jpg",
            "/images/DSC08013.jpg",
            "/images/DSC08028.jpg",
          ].map((src, i) => (
            <div key={i} className="overflow-hidden rounded-xl">
              <img src={src} alt="" className="w-full aspect-square object-cover hover:scale-105 transition-transform duration-700" />
            </div>
          ))}
        </div>
      </section>

      {/* Notify CTA */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 py-20">
        <div className="border border-black/10 rounded-2xl p-10 md:p-16 text-center">
          <p className="text-xs uppercase tracking-widest text-black/40 mb-4">Be the first to know</p>
          <h2 className="text-2xl md:text-3xl font-semibold text-[#111] mb-3">
            Shop opens soon.
          </h2>
          <p className="text-base text-black/45 mb-8 max-w-md mx-auto leading-relaxed">
            Until then, you can reach us directly on WhatsApp and we'll help you find the perfect plant or kit.
          </p>
          <a
            href="https://wa.me/916360212713"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#002A25] text-white text-sm font-medium hover:bg-[#003d35] transition-colors"
          >
            <svg viewBox="0 0 24 24" className="w-4 h-4 fill-white">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            Message us on WhatsApp
          </a>
        </div>
      </section>

    </div>
  );
}
