import Footer from "../components/Footer.jsx";

export default function About() {
  return (
    <div className="min-h-screen bg-cream">

      {/* Hero */}
      <section className="mesh-cream border-b border-black/8">
        <div className="max-w-7xl mx-auto px-6 md:px-10 pt-20 pb-16">
          <p className="text-xs uppercase tracking-[0.25em] text-black/40 mb-6 animate-fade-in">Our story</p>
          <h1 className="text-5xl md:text-6xl font-semibold tracking-tight text-ink leading-tight max-w-2xl animate-fade-up">
            Something started with a{" "}
            <span className="font-display italic font-normal text-forest">small plant.</span>
          </h1>
        </div>
      </section>

      {/* Story */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 py-20 grid md:grid-cols-2 gap-16 items-start">
        <div>
          <img
            src="/images/DSC08010.jpg"
            alt="Something & Co plants"
            className="w-full aspect-[4/5] object-cover rounded-2xl"
          />
        </div>
        <div className="flex flex-col justify-center gap-6 pt-4">
          <p className="text-black/40 text-xs uppercase tracking-widest">Bengaluru, India</p>
          <p className="text-lg text-[#111] leading-relaxed font-medium">
            Something & Co began the way most good things do — not with a business plan, but with a feeling.
          </p>
          <p className="text-base text-black/55 leading-relaxed">
            It started with a single succulent on a windowsill. Then a few more. Then an obsession with finding the most beautiful, unusual, and quietly joyful plants in Bengaluru.
          </p>
          <p className="text-base text-black/55 leading-relaxed">
            We noticed that plants make incredible gifts — they're alive, they grow, they ask something of you. That felt meaningful. So we started building kits that turned gifting into an experience: something you build yourself, nurture over time, and feel genuinely proud to display or give.
          </p>
          <p className="text-base text-black/55 leading-relaxed">
            That's still what we do. Succulents, cactus, indoor plants. DIY kits with everything you need. Handcrafted clay miniatures made for the joy of it. Every product designed to feel gift-ready, not just gift-wrapped.
          </p>
        </div>
      </section>

      {/* Philosophy */}
      <section className="bg-[#002A25] py-20 px-6 md:px-10">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-xs uppercase tracking-[0.25em] text-white/40 mb-6">What we believe</p>
          <h2 className="text-3xl md:text-5xl font-semibold text-white leading-tight max-w-2xl mx-auto">
            Every gift should become something memorable.
          </h2>
        </div>
      </section>

      {/* Values */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 py-20 border-b border-black/8">
        <p className="text-xs uppercase tracking-[0.25em] text-black/40 mb-12">How we work</p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-12">
          {[
            { title: "Thoughtful", body: "Every product is chosen, arranged, and packaged with intent. Nothing is here by accident." },
            { title: "Handmade", body: "Our DIY kits and miniatures are built by hand. That's the whole point — making something feels different from buying something." },
            { title: "Joyful", body: "We take plants seriously. Everything else, a little less so. Life's too short for dull gifting." },
          ].map(v => (
            <div key={v.title}>
              <div className="h-px bg-black/10 mb-6" />
              <h3 className="text-lg font-semibold text-[#111] mb-3">{v.title}</h3>
              <p className="text-sm text-black/45 leading-relaxed">{v.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Image grid */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 py-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            "/images/DSC07932.jpg",
            "/images/DSC07941.jpg",
            "/images/DSC08033.jpg",
            "/images/DSC08062.jpg",
          ].map((src, i) => (
            <div key={i} className={`overflow-hidden rounded-xl ${i === 1 ? "md:mt-8" : i === 3 ? "md:mt-[-2rem]" : ""}`}>
              <img src={src} alt="" className="w-full aspect-[3/4] object-cover hover:scale-105 transition-transform duration-700" />
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}
