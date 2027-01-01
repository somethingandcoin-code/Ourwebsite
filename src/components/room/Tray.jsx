import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { useTray } from "../../context/TrayContext.jsx";
import { formatINR } from "../../context/CartContext.jsx";
import { linkFor } from "../../lib/make.js";
import { smallCut, standing } from "../../lib/size.js";
import { Close } from "../Icons.jsx";

/** The tray you carry from room to room. Shown while browsing the shelves. */
export default function Tray() {
  const { items, take, bagAll } = useTray();
  const { pathname } = useLocation();
  const shown = items.length > 0 && pathname.startsWith("/shop");

  // Lets the "added" message sit above the tray
  useEffect(() => {
    document.documentElement.style.setProperty("--dock", shown ? "104px" : "0px");
  }, [shown]);

  const browsing = pathname.startsWith("/shop");
  if (!browsing) return null;
  const priced = items.filter((p) => p.price != null && !p.soldOut);
  const asks = items.length - priced.length;
  const total = priced.reduce((sum, p) => sum + p.price, 0);

  return (
    <div className="tray-place pointer-events-none fixed inset-x-0 bottom-0 z-40 flex justify-center px-3 pb-3 lg:pb-5">
      <div data-tray className={`tray ${shown ? "pointer-events-auto" : "opacity-0"}`} aria-hidden={!shown} inert={!shown}>
        <ul className="tray-things scrollbar-hide" aria-label="On your tray">
          {items.map((p) => (
            <li key={p.id} className="tray-thing">
              <button type="button" onClick={() => take(p.id)} aria-label={`Take ${p.name} off the tray`} title={p.name}>
                <img src={smallCut(p)} alt="" style={{ height: `${22 + standing(p) * 0.34}px` }} />
                <span className="tray-off"><Close /></span>
              </button>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2 max-md:w-full">
          <p className="flex-1 whitespace-nowrap px-2 text-[15px] max-md:px-1">
            <span className="font-medium">{priced.length ? formatINR(total) : "No price yet"}</span>
            {asks > 0 && priced.length > 0 && <span className="text-mute"> and {asks} to ask about</span>}
          </p>
          <Link to={linkFor(items)} className="btn bg-stage max-md:px-3 max-md:text-base">Try in a pot</Link>
          <button type="button" onClick={bagAll} disabled={!priced.length} className="btn btn-primary max-md:px-3 max-md:text-base disabled:opacity-40">Add to bag</button>
        </div>
      </div>
    </div>
  );
}
