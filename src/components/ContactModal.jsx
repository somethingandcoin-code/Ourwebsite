import { useEffect } from "react";
import QRCode from "react-qr-code";
import { whatsapp } from "../lib/links.js";
import { Close, WhatsApp } from "./Icons.jsx";

const URL = whatsapp("Hi Something & Co! I'd love to know more about your plants.");

export default function ContactModal({ open, onClose }) {
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100] grid place-items-center p-5" role="dialog" aria-modal="true" aria-label="Contact">
      <button type="button" aria-label="Close" className="absolute inset-0 animate-fade-in bg-ink/40" onClick={onClose} />
      <div className="relative w-full max-w-sm animate-rise rounded-media bg-white p-7">
        <button type="button" onClick={onClose} autoFocus className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-lg hover:bg-stage" aria-label="Close"><Close /></button>
        <h2 className="title-lg">Say hello</h2>
        <p className="mt-3 text-mute">We're on WhatsApp and usually reply within a few hours.</p>
        <div className="my-7 grid place-items-center rounded-panel bg-stage p-8 max-sm:hidden">
          <QRCode value={URL} size={168} fgColor="#002A25" bgColor="#F4F5F3" />
        </div>
        <a href={URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary w-full max-sm:mt-7"><WhatsApp /> Message us</a>
      </div>
    </div>
  );
}
