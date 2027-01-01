import { useCallback, useRef, useState } from "react";
import { useDismiss } from "../../lib/useDismiss.js";
import { Check, Down } from "../Icons.jsx";

/** One button that says what is on the shelves, and opens the ways to narrow it. `up` when it stands on the floor. */
export default function FilterMenu({ options, value, onChange, up = false }) {
  const [open, setOpen] = useState(false);
  const box = useRef(null);
  const close = useCallback(() => setOpen(false), []);
  useDismiss(open, box, close);
  const now = options.find((o) => o.id === value) || options[0];

  return (
    <div ref={box} className="relative">
      <button type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open} className="floor-button gap-2.5 pl-5 pr-4" data-narrowed={value ? "" : undefined}>
        {now.label} <span className="tnum opacity-60">{now.count}</span>
        <span className={`transition-transform duration-200 ease-out ${open !== up ? "rotate-180" : ""}`}><Down /></span>
      </button>
      {open && (
        <ul className={`nav-drop absolute left-0 w-[260px] p-1.5 ${up ? "bottom-[calc(100%+8px)] !origin-bottom-left" : "top-[calc(100%+8px)] z-10 !origin-top-left"}`} aria-label="Show">
          {options.map((o) => (
            <li key={o.label}>
              <button type="button" aria-pressed={o === now} disabled={!o.count} onClick={() => { onChange(o.id); close(); box.current.querySelector("[aria-expanded]").focus({ preventScroll: true }); }}
                className="nav-row !flex min-h-[46px] items-center gap-3 disabled:opacity-40">
                <span className="flex-1">{o.label}</span>
                {o === now ? <Check /> : <span className="tnum text-[15px] font-normal text-mute">{o.count}</span>}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
