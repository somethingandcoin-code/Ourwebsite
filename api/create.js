import { checkPicture, pictureReady, startPicture } from "../server/magnific.js";

const json = (body, status = 200) => Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
const HOUR = 3600_000;
const EACH = 3; // pictures per visitor per hour
const LARGEST = 900_000; // characters of base64

// Counted per running copy of this function, so this slows people down but is not a hard spending limit.
const made = [];
function allowed(who) {
  const now = Date.now();
  while (made.length && now - made[0].at > 24 * HOUR) made.shift();
  if (made.length >= (Number(process.env.MAGNIFIC_DAILY_LIMIT) || 30)) return false;
  return made.filter((m) => m.who === who && now - m.at < HOUR).length < EACH;
}

/** With no id: whether pictures are switched on. With an id: how that picture is getting on. */
export async function GET(request) {
  const id = new URL(request.url).searchParams.get("id");
  if (!id) return json({ ready: pictureReady() });
  if (!pictureReady() || !/^[\w-]{8,64}$/.test(id)) return json({ error: "We can't find that picture." }, 404);
  try {
    return json(await checkPicture(id));
  } catch (e) {
    console.error("create: check failed", e.message);
    return json({ status: "waiting" });
  }
}

export async function POST(request) {
  if (!pictureReady()) return json({ error: "Finished pictures aren't switched on yet." }, 503);
  // Each picture costs money, so other websites can't have their visitors make them
  const from = request.headers.get("sec-fetch-site");
  if (from && from !== "same-origin") return json({ error: "Please make the picture on our own page." }, 403);
  const body = await request.json().catch(() => null);
  const image = body?.image;
  // Only a JPEG of a sensible size, which is what the page sends
  if (typeof image !== "string" || image.length > LARGEST || !image.startsWith("/9j/") || !/^[A-Za-z0-9+/]+=*$/.test(image)) {
    return json({ error: "That layout couldn't be read. Please try again." }, 400);
  }
  const plants = Math.max(1, Math.min(3, Math.round(Number(body.plants)) || 1));
  const who = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "local";
  if (!allowed(who)) return json({ error: "That's enough pictures for now. Try again in an hour, or save the free preview." }, 429);
  const entry = { who, at: Date.now() };
  made.push(entry);
  try {
    return json({ id: await startPicture(image, { plants, mini: !!body.mini, sand: !!body.sand }) });
  } catch (e) {
    made.splice(made.indexOf(entry), 1);
    console.error("create: start failed", e.message);
    return json({ error: "We couldn't make the picture. Please try again." }, 502);
  }
}
