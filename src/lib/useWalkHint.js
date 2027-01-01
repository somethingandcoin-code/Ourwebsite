import { useEffect, useState } from "react";

const SEEN = "sco_walk_hint";
const FIRST = 6000; // how long the hint stays the first time
const STUCK = [14, 25]; // seconds without walking before each peek; two at most per visit
const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const seen = () => { try { return !!localStorage.getItem(SEEN); } catch { return false; } };
const remember = () => { try { localStorage.setItem(SEEN, "1"); } catch { /* private window */ } };

// For the whole visit, so a visitor who knows how to walk is left alone in every room
let walked = false;
let peeks = 0;
export const knowsHow = () => { walked = true; remember(); };

const smooth = (t) => t * t * (3 - 2 * t);
/** Out, a short rest, and back: from 0 to 1 to 0. */
const sway = (t) => (t < 0.42 ? smooth(t / 0.42) : t < 0.56 ? 1 : 1 - smooth((t - 0.56) / 0.44));

/**
 * Says how to walk along the shelves on someone's first visit, then goes away.
 * If they stay without walking, it comes back for a moment and the shelf slides a little to show there is more.
 * Returns whether the hint shows. `ready` is false when everything is in view already.
 */
export function useWalkHint(scroller, ready) {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = scroller.current;
    if (!ready || !el || walked) return;
    let frame = 0, hide = 0, quiet = 0, moved = 0, touched = 0;

    const show = (ms) => {
      clearTimeout(hide);
      setShown(true);
      hide = setTimeout(() => { setShown(false); remember(); }, ms);
    };
    const away = () => { clearTimeout(hide); setShown(false); };
    const stop = () => {
      if (!frame) return;
      cancelAnimationFrame(frame);
      frame = 0;
      delete el.dataset.peek;
      el.dispatchEvent(new Event("scroll")); // so the buttons catch up with where it stopped
    };

    const peek = () => {
      peeks += 1;
      quiet = 0;
      show(4800);
      if (calm()) return;
      const from = el.scrollLeft;
      const room = el.scrollWidth - el.clientWidth - from;
      const far = Math.min(190, el.clientWidth * 0.26) * (room > 60 ? 1 : -1);
      let start = 0;
      const move = (now) => {
        start ||= now + 500; // the words come first
        const t = Math.min(1, Math.max(0, (now - start) / 2400));
        el.scrollLeft = from + far * sway(t);
        if (t < 1) frame = requestAnimationFrame(move);
        else stop();
      };
      el.dataset.peek = "";
      frame = requestAnimationFrame(move);
    };

    const timer = setInterval(() => {
      if (walked) return;
      if ("near" in el.dataset) { stop(); away(); remember(); quiet = 0; return; } // looking at something closely
      if (document.hidden) return;
      const busy = document.querySelector('[aria-expanded="true"], [role="dialog"]');
      const inView = el.getBoundingClientRect().bottom > innerHeight * 0.6;
      if (busy || !inView) { quiet = 0; return; }
      quiet += 0.5;
      if (!seen() && quiet === 1) show(FIRST);
      const tabbing = el.querySelector(".room-item:focus-visible");
      if (peeks < STUCK.length && quiet >= STUCK[peeks] && !tabbing && performance.now() - moved > 700) peek();
    }, 500);

    // Any touch, scroll or key hands the shelf straight back, from wherever it is
    const grab = () => stop();
    const point = () => { moved = performance.now(); };
    const push = (e) => { if (e.type === "touchmove" || Math.abs(e.deltaX) > Math.abs(e.deltaY) || e.shiftKey) touched = performance.now(); };
    const scroll = () => {
      if (frame || walked || !("dragging" in el.dataset || performance.now() - touched < 400)) return;
      knowsHow();
      away();
    };
    const grabs = ["pointerdown", "touchstart", "wheel", "keydown"];
    grabs.forEach((n) => window.addEventListener(n, grab, { capture: true, passive: true }));
    window.addEventListener("pointermove", point, { passive: true });
    el.addEventListener("wheel", push, { passive: true });
    el.addEventListener("touchmove", push, { passive: true });
    el.addEventListener("scroll", scroll, { passive: true });
    return () => {
      stop();
      away();
      clearInterval(timer);
      grabs.forEach((n) => window.removeEventListener(n, grab, { capture: true }));
      window.removeEventListener("pointermove", point);
      el.removeEventListener("wheel", push);
      el.removeEventListener("touchmove", push);
      el.removeEventListener("scroll", scroll);
    };
  }, [scroller, ready]);

  return shown;
}
