import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="relative mt-16 overflow-hidden bg-forest text-white">
      {/* soft mesh glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-70"
        style={{
          background:
            "radial-gradient(50% 60% at 12% 0%, rgba(168,213,192,0.18) 0%, transparent 60%), radial-gradient(45% 55% at 95% 10%, rgba(196,122,74,0.16) 0%, transparent 55%)",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6 md:px-10 pt-16 pb-10">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div className="max-w-sm">
            <div className="flex items-center gap-3">
              <img
                src="/logo.svg"
                alt="Something & Co"
                className="h-11 w-11 rounded-xl bg-white/5 p-1.5"
              />
              <span className="font-display text-2xl italic">Something &amp; Co</span>
            </div>
            <p className="mt-5 text-sm leading-relaxed text-white/60">
              Plants, DIY kits, and handmade miniatures — created for people who
              care. Every gift should become something memorable.
            </p>
            <p className="mt-5 text-sm text-white/50">Bengaluru, India</p>
            <a
              href="mailto:somethingandco.in@gmail.com"
              className="text-sm text-forest-300 hover:text-white transition-colors"
            >
              somethingandco.in@gmail.com
            </a>
          </div>

          <div className="flex flex-col gap-3 text-sm">
            <p className="text-xs uppercase tracking-[0.2em] text-white/35 mb-2">
              Navigate
            </p>
            <Link to="/shop" className="text-white/70 hover:text-white transition-colors w-fit">Shop</Link>
            <Link to="/pots" className="text-white/70 hover:text-white transition-colors w-fit">Custom Pots</Link>
            <Link to="/about" className="text-white/70 hover:text-white transition-colors w-fit">About</Link>
            <Link to="/care" className="text-white/70 hover:text-white transition-colors w-fit">Care Guide</Link>
            <Link to="/benefits" className="text-white/70 hover:text-white transition-colors w-fit">Benefits</Link>
          </div>

          <div className="flex flex-col gap-3 text-sm">
            <p className="text-xs uppercase tracking-[0.2em] text-white/35 mb-2">
              Follow
            </p>
            <a href="#" className="text-white/70 hover:text-white transition-colors w-fit">Instagram</a>
            <a
              href="https://wa.me/916360212713"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/70 hover:text-white transition-colors w-fit"
            >
              WhatsApp
            </a>
          </div>
        </div>

        <div className="mt-14 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/40">
          <p>© {new Date().getFullYear()} Something &amp; Co. All rights reserved.</p>
          <p>somethingandco.in</p>
        </div>
      </div>
    </footer>
  );
}
