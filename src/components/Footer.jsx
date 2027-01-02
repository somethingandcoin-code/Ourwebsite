import { Link } from "react-router-dom";
import { whatsapp, EMAIL } from "../lib/links.js";

// The shelves are always in the top bar, so only the quieter pages are repeated here.
const LINKS = [["/return-gifts", "Return gifts"], ["/pots", "Custom pots"], ["/care", "Care"], ["/about", "About"]];

export default function Footer() {
  const a = "inline-flex min-h-11 items-center text-white/70 transition-colors hover:text-white";
  return (
    <footer data-nav="dark" className="bg-forest text-white">
      <div className="wrap flex flex-col gap-6 py-8 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center gap-4">
          <img src="/logo.svg" alt="" className="h-11 w-11" style={{ filter: "brightness(1.6)" }} />
          <p className="text-sm text-white/60">© {new Date().getFullYear()} Something &amp; Co, Bengaluru</p>
        </div>
        <nav aria-label="Footer" className="grid grid-cols-2 gap-x-7 text-[15px] sm:flex sm:flex-wrap">
          {LINKS.map(([to, label]) => <Link key={to} to={to} className={a}>{label}</Link>)}
          <a href={whatsapp("Hi Something & Co!")} target="_blank" rel="noopener noreferrer" className={a}>WhatsApp</a>
          <a href={`mailto:${EMAIL}`} className={a}>Email</a>
        </nav>
      </div>
    </footer>
  );
}
