import { useSyncExternalStore } from "react";

/**
 * The lofi track that plays while someone walks the shelves. Browsers only allow sound after a
 * click, tap or key press, so it starts with the first one. Turning it off is remembered.
 */
const KEY = "sco_music";
const LEVEL = 0.7; // the file itself is already quiet, because iPhones ignore this
let audio = null;
let browsing = false; // on a page where music belongs
let fade = 0;
const state = { playing: false };
let view = { ...state };
const listeners = new Set();
const set = (playing) => {
  if (view.playing === playing) return;
  view = { playing };
  listeners.forEach((l) => l());
};

const wanted = () => { try { return localStorage.getItem(KEY) !== "off"; } catch { return true; } };
const remember = (on) => { try { localStorage.setItem(KEY, on ? "on" : "off"); } catch { /* fine without */ } };

function glide(to, done) {
  cancelAnimationFrame(fade);
  const from = audio.volume, start = performance.now(), length = to > from ? 1800 : 450;
  const step = (now) => {
    const t = Math.min(1, Math.max(0, (now - start) / length));
    audio.volume = from + (to - from) * t;
    if (t < 1) fade = requestAnimationFrame(step);
    else done?.();
  };
  fade = requestAnimationFrame(step);
}

async function play() {
  if (!audio) {
    audio = new Audio("/audio/greenhouse.m4a");
    audio.loop = true;
    audio.volume = 0;
  }
  try {
    await audio.play();
  } catch {
    return; // not allowed yet, the next tap tries again
  }
  if (!browsing) return audio.pause(); // left the shelves while it was loading
  set(true);
  glide(LEVEL);
}
function stop() {
  set(false);
  if (!audio) return;
  if (document.hidden) { cancelAnimationFrame(fade); audio.volume = 0; return audio.pause(); }
  glide(0, () => audio.pause());
}

const firstTouch = (e) => {
  if (e.target.closest?.("[data-music]")) return; // the button decides for itself
  if (browsing && wanted() && !view.playing && !document.hidden) play();
};
if (typeof window !== "undefined") {
  for (const type of ["click", "keydown", "touchend"]) window.addEventListener(type, firstTouch, { capture: true, passive: true });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) { if (view.playing) stop(); }
    else if (browsing && audio && wanted()) play();
  });
}

/** Call with true on the shelves, false elsewhere. */
export function setBrowsing(on) {
  if (browsing === on) return;
  browsing = on;
  if (!on && view.playing) stop();
  else if (on && audio && wanted()) play(); // already allowed earlier in this visit
}
export function toggleMusic() {
  const on = !view.playing;
  remember(on);
  if (on) play();
  else stop();
}
export const useMusic = () => useSyncExternalStore((l) => { listeners.add(l); return () => listeners.delete(l); }, () => view).playing;
