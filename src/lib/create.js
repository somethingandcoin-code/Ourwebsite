import { slugOf } from "./size.js";

/** Whether the shop has switched finished pictures on. */
export const creating = () =>
  fetch("/api/create").then((r) => (r.ok ? r.json() : null)).then((d) => !!d?.ready).catch(() => false);

const pause = (ms) => new Promise((r) => setTimeout(r, ms));
async function ask(url, options) {
  const res = await fetch(url, options);
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || "We couldn't make the picture. Please try again.");
  return data;
}

/** Sends the free preview as the guide for one finished picture, and waits for it. */
export async function create(canvas, { pot, plants, mini, sand }) {
  const small = Object.assign(document.createElement("canvas"), { width: 1200, height: 800 });
  small.getContext("2d").drawImage(canvas, 0, 0, 1200, 800);
  const { id } = await ask("/api/create", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ image: small.toDataURL("image/jpeg", 0.88).split(",")[1], plants: plants.length, mini: !!mini, sand: sand ? slugOf(sand) : "", pot: slugOf(pot) }),
  });
  for (let i = 0; i < 40; i++) {
    await pause(i ? 3000 : 6000);
    const { status, url } = await ask(`/api/create?id=${id}`);
    if (status === "done") return url;
    if (status === "failed") break;
  }
  throw new Error("The picture didn't come out. Your layout is safe, so please try again.");
}
