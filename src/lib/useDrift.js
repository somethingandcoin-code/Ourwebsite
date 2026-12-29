import { useCallback, useEffect, useRef } from "react";

const SPEED = 26; // px per second
const LEAD = 320; // how far past the left edge a piece goes before it returns on the right

/**
 * Slowly carries a row of pieces to the left and brings them back round on the right.
 * Offsets go straight to each node's `translate`, so nothing re-renders while it moves.
 *
 * belt: { pos, length } from conveyor(), or null when nothing should move.
 */
export function useDrift({ belt, paused, stage }) {
  const nodes = useRef(new Map());
  const label = useRef(null);
  const state = useRef({ offset: 0, speed: 0, dragging: false });
  const isPaused = useRef(paused);
  isPaused.current = paused;

  const shift = useCallback((id) => {
    const x = belt?.pos[id]?.x;
    if (x === undefined) return 0;
    const at = x + state.current.offset + LEAD;
    return ((at % belt.length) + belt.length) % belt.length - LEAD - x;
  }, [belt]);

  const paint = useCallback(() => {
    nodes.current.forEach((el, id) => { el.style.translate = `${shift(id).toFixed(2)}px 0`; });
    const l = label.current;
    if (l) l.style.translate = `calc(-50% + ${shift(l.dataset.id).toFixed(2)}px) 0`;
  }, [shift]);

  useEffect(() => {
    if (!belt) {
      // Close-up: the pieces glide from wherever they were to their place.
      state.current.offset = 0;
      state.current.speed = 0;
      nodes.current.forEach((el) => { el.style.translate = "0px 0"; });
      return;
    }
    let frame = 0;
    let last = 0;
    const tick = (t) => {
      frame = requestAnimationFrame(tick);
      const dt = Math.min(0.05, (t - (last || t)) / 1000);
      last = t;
      const s = state.current;
      // Ease in and out of a pause instead of stopping dead.
      s.speed += ((isPaused.current || s.dragging ? 0 : SPEED) - s.speed) * Math.min(1, dt * 5);
      if (!s.dragging) s.offset -= s.speed * dt;
      paint();
    };
    paint();
    // Wait until the pieces have settled into the row, and only run while it can be seen.
    let ready = false;
    let visible = false;
    const run = () => {
      cancelAnimationFrame(frame);
      last = 0;
      if (ready && visible) frame = requestAnimationFrame(tick);
    };
    const timer = setTimeout(() => { ready = true; run(); }, 1000);
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; run(); });
    io.observe(stage.current);
    return () => {
      clearTimeout(timer);
      io.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [belt, paint, stage]);

  return {
    label,
    node: (id) => (el) => { el ? nodes.current.set(id, el) : nodes.current.delete(id); },
    /** Dragging moves the row by hand. */
    drag(on) { state.current.dragging = on; },
    move(dx) { state.current.offset += dx; paint(); },
    /** Brings a piece reached with the keyboard into the middle. */
    reveal(id, center) { state.current.offset += center - (belt.pos[id].x + shift(id)); paint(); },
  };
}
