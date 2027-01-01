import { useEffect } from "react";

/** Closes something open on Escape, or a press anywhere outside `ref`. */
export function useDismiss(open, ref, close) {
  useEffect(() => {
    if (!open) return;
    const key = (e) => {
      if (e.key !== "Escape") return;
      close();
      ref.current?.querySelector("[aria-expanded]")?.focus();
    };
    const away = (e) => !ref.current?.contains(e.target) && close();
    window.addEventListener("keydown", key);
    window.addEventListener("pointerdown", away);
    return () => { window.removeEventListener("keydown", key); window.removeEventListener("pointerdown", away); };
  }, [open, ref, close]);
}
