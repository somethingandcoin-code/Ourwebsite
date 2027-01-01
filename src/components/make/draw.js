import { LIFT, LIP, OPENING } from "../../data/arrange.js";
import { miniSize, plantSize, potHeight, potWidth, sandColour } from "../../lib/make.js";
import { slugOf } from "../../lib/size.js";

export const W = 1800;
export const H = 1200;
const TABLE = 0.808 * H;

const images = new Map();
function image(src) {
  if (!images.has(src)) {
    images.set(src, new Promise((done, fail) => {
      const im = new Image();
      im.onload = () => done(im);
      im.onerror = () => { images.delete(src); fail(new Error(`${src} did not load`)); };
      im.src = src;
    }));
  }
  return images.get(src);
}

const grains = new Map();
/** A tile of sand, or of coarser grit when no sand is picked. */
function sandTile(colour, coarse) {
  const key = colour + coarse;
  if (grains.has(key)) return grains.get(key);
  const c = Object.assign(document.createElement("canvas"), { width: 220, height: 220 });
  const g = c.getContext("2d");
  const [r, gr, b] = [1, 3, 5].map((i) => parseInt(colour.slice(i, i + 2), 16));
  const tone = (k) => `rgb(${[r, gr, b].map((v) => Math.min(255, v * k)).join(" ")})`;
  g.fillStyle = tone(0.72);
  g.fillRect(0, 0, 220, 220);
  let seed = 9;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < (coarse ? 1500 : 9000); i++) {
    g.fillStyle = tone(0.74 + rnd() * 0.6);
    const s = coarse ? 3 + rnd() * 4 : 1 + rnd() * 1.6;
    g.beginPath();
    g.ellipse(rnd() * 220, rnd() * 220, s, s * 0.8, 0, 0, 7);
    g.fill();
  }
  grains.set(key, c);
  return c;
}

/**
 * Draws the pot from the side, from real cut-outs. Resolves false if a newer layout took over while pictures loaded.
 * `shown` can keep things back without changing the scale, to show a pot being planted step by step.
 */
export async function draw(canvas, layout, current, shown = () => true) {
  const { pot, plants, mini, sand } = layout;
  const things = [
    ...plants.map((p) => ({ ...p, ...(pot ? plantSize(pot, p.product) : {}), src: `/images/lift/${slugOf(p.product)}.webp`, plant: true })),
    ...(mini ? [{ ...mini, ...(pot ? miniSize(pot, mini.product) : {}), base: 1, src: mini.product.cut }] : []),
  ].sort((a, b) => a.y - b.y);
  const [table, potImage, ...pics] = await Promise.all(["/images/room/table.webp", pot?.cut, ...things.map((t) => t.src)].map((s) => s && image(s)));
  if (!current()) return false;

  const g = canvas.getContext("2d");
  g.drawImage(table, 0, 0, W, H);
  if (!pot) return true;

  const slug = slugOf(pot);
  const tall = potHeight(pot);
  const wide = potWidth(pot);
  const top = Math.max(0, ...things.map((t) => t.height * t.base));
  const u = Math.min(W * 0.0064, (TABLE - H * 0.07) / (tall + top), (W * 0.6) / wide);
  const pw = wide * u, ph = tall * u;
  const px = W / 2 - pw / 2, py = TABLE - ph;
  const [a, b] = OPENING[slug];
  const x0 = px + a * pw, x1 = px + b * pw, cx = (x0 + x1) / 2, half = (x1 - x0) / 2;
  const lip = (LIP[slug] ?? 0.034) * pw;
  const back = py + (LIP[slug] > 0.1 ? lip - 0.03 * pw : 0.008 * pw);
  const front = py + lip;
  const mound = half * 0.13;

  const blob = (x, y, rx, ry, alpha) => {
    g.save();
    g.translate(x, y);
    g.scale(1, ry / rx);
    const s = g.createRadialGradient(0, 0, 0, 0, 0, rx);
    s.addColorStop(0, `rgba(24,16,8,${alpha})`);
    s.addColorStop(1, "rgba(24,16,8,0)");
    g.fillStyle = s;
    g.fillRect(-rx, -rx, rx * 2, rx * 2);
    g.restore();
  };
  blob(W / 2 + pw * 0.03, TABLE + 1, pw * 0.56, H * 0.017, 0.5);
  g.drawImage(potImage, px, py, pw, ph);

  const tile = g.createPattern(sandTile(sandColour(sand), !sand), "repeat");
  const heap = () => {
    g.beginPath();
    g.moveTo(x0 + half * 0.03, back + 1);
    g.bezierCurveTo(x0 + half * 0.4, back - mound, x1 - half * 0.4, back - mound, x1 - half * 0.03, back + 1);
    g.ellipse(cx, back + 1, half * 0.97, Math.max(1, front - back), 0, 0, Math.PI);
    g.closePath();
  };
  const behind = slug === "owl-planter"; // its face stands in front of the opening
  if (!behind) {
    g.save();
    heap();
    g.clip();
    g.fillStyle = tile;
    g.fillRect(x0, py - mound, x1 - x0, mound + lip * 2);
    const shade = g.createLinearGradient(x0, 0, x1, 0);
    shade.addColorStop(0, "rgba(20,12,4,0.34)");
    shade.addColorStop(0.25, "rgba(255,250,235,0.1)");
    shade.addColorStop(0.7, "rgba(20,12,4,0.06)");
    shade.addColorStop(1, "rgba(20,12,4,0.42)");
    g.fillStyle = shade;
    g.fillRect(x0, py - mound, x1 - x0, mound + lip * 2);
    g.restore();
  }

  things.forEach((t, i) => {
    if (!shown(t)) return;
    const deep = (t.y + 1) / 2;
    const k = 0.92 + deep * 0.12;
    const w = t.width * u * k, h = t.height * u * k;
    const x = cx + t.x * (half - Math.min(half * 0.55, w * 0.32));
    const line = back - mound * 0.62 * (1 - t.x * t.x) * (1 - deep) + (front - back) * deep * 0.8;
    if (!behind) {
      g.save();
      heap();
      g.clip();
      blob(x + w * 0.04, line, w * (t.plant ? 0.46 : 0.58), Math.max(8, w * 0.07), 0.55);
      g.restore();
    }
    const sink = t.plant ? h * 0.015 : 0;
    const left = x - (t.plant ? LIFT[slugOf(t.product)][3] : 0.5) * w;
    g.drawImage(pics[i], left, line - h * t.base + sink, w, h);
    if (t.plant && t.base > 0.93 && !behind) {
      // a little sand drawn up round the stem
      g.save();
      heap();
      g.clip();
      g.beginPath();
      g.ellipse(x, line + h * 0.03, w * 0.3, h * 0.05, 0, 0, 7);
      g.fillStyle = tile;
      g.fill();
      g.restore();
    }
  });
  if (behind) {
    g.save();
    g.beginPath();
    g.moveTo(px, py);
    g.lineTo(px + pw * 0.4, py + ph * 0.01);
    g.lineTo(px + pw * 0.51, py + ph * 0.155);
    g.lineTo(px + pw * 0.62, py + ph * 0.01);
    g.lineTo(px + pw, py);
    g.lineTo(px + pw, py + ph);
    g.lineTo(px, py + ph);
    g.clip();
    g.drawImage(potImage, px, py, pw, ph);
    g.restore();
  }
  return true;
}
