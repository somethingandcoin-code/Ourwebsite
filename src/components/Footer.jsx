import { SETS_IN_MENU } from "../data/menu.js";
import { Link } from "react-router-dom";
import { whatsapp, EMAIL } from "../lib/links.js";

const LINKS = [
  ["/shop", "Succulents"], ["/shop/pots", "Pots"], ["/shop/miniatures", "Miniatures"], ...(SETS_IN_MENU ? [["/sets", "Sets"]] : []), ["/make", "Make your own"],
  ["/pots", "Custom pots"], ["/return-gifts", "Return gifts"], ["/about", "About"], ["/care", "Care"], ["/benefits", "Benefits"],
];

export default function Footer() {
  const a = "w-fit text-white/70 transition-colors hover:text-white";
  return (
    <footer data-nav="dark" className="bg-forest text-white">
      <div className="wrap pb-8 pt-20 lg:pt-28">
        <div className="grid gap-14 lg:grid-cols-[2fr_1fr_1fr]">
          <p className="title-lg max-w-[14ch]">Every gift should become something memorable.</p>
          <nav className="flex flex-col gap-2.5" aria-label="Footer">
            {LINKS.map(([to, label]) => <Link key={to} to={to} className={a}>{label}</Link>)}
          </nav>
          <div className="flex flex-col gap-2.5">
            <a href={whatsapp("Hi Something & Co!")} target="_blank" rel="noopener noreferrer" className={a}>WhatsApp</a>
            <a href={`mailto:${EMAIL}`} className={`${a} break-all`}>{EMAIL}</a>
            <p className="text-white/70">Bengaluru, India</p>
          </div>
        </div>
        <div className="mt-20 flex items-center justify-between text-sm text-white/60 lg:mt-28">
          <img src="/logo.svg" alt="Something & Co" className="h-11 w-11" style={{ filter: "brightness(1.6)" }} />
          <p>© {new Date().getFullYear()} Something &amp; Co</p>
        </div>
      </div>
    </footer>
  );
}
