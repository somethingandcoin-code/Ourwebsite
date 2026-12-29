import { Minus, Plus } from "./Icons.jsx";

export default function Quantity({ value, onChange, min = 1, className = "" }) {
  const b = "grid h-12 w-11 place-items-center transition-opacity hover:opacity-50 disabled:opacity-25";
  return (
    <div className={`inline-flex items-center rounded-panel bg-white ${className}`}>
      <button type="button" className={b} disabled={value <= min} onClick={() => onChange(value - 1)} aria-label="Decrease quantity"><Minus /></button>
      <span className="w-6 text-center text-[15px] tnum" aria-live="polite">{value}</span>
      <button type="button" className={b} disabled={value >= 99} onClick={() => onChange(value + 1)} aria-label="Increase quantity"><Plus /></button>
    </div>
  );
}
