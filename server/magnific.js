// One finished picture from a layout, through Magnific's API. Every picture costs the shop credits.
const URL_ = "https://api.magnific.com/v1/ai/text-to-image/nano-banana-2-1";
const headers = () => ({ "Content-Type": "application/json", "x-magnific-api-key": process.env.MAGNIFIC_API_KEY });

export const pictureReady = () => !!process.env.MAGNIFIC_API_KEY;

/** The words are ours. Nothing the visitor sends ends up in them, only which parts are there. */
export const promptFor = ({ plants, mini, sand }) =>
  [
    "Turn Image 1, a rough paste-up, into one real photograph.",
    `Keep exactly what is there: the same pot, the same ${plants === 1 ? "plant" : `${plants} plants`}${mini ? ", the same small ornament" : ""}, each in the same place, at the same size, with the same shape and colours.`,
    "Keep the camera straight on from the side at the height of the pot rim, the same framing, the same oak table and the same soft garden behind glass.",
    `Make it look planted: stems go naturally into the ${sand ? "coloured sand" : "fine grit"} in the pot, which keeps its colour, with real contact shadows and one soft daylight from the left.`,
    "Do not add or remove any plant, object, text or person.",
  ].join(" ");

async function call(url, options) {
  const res = await fetch(url, { ...options, headers: headers(), signal: AbortSignal.timeout(20_000) });
  const body = await res.json().catch(() => ({}));
  if (!res.ok || !body.data) throw new Error(`Magnific answered ${res.status}`);
  return body.data;
}

export async function startPicture(image, parts) {
  const data = await call(URL_, {
    method: "POST",
    body: JSON.stringify({ prompt: promptFor(parts), reference_images: [{ image, mime_type: "image/jpeg" }], aspect_ratio: "3:2", resolution: "1K" }),
  });
  return data.task_id;
}

export async function checkPicture(id) {
  const data = await call(`${URL_}/${id}`, { method: "GET" });
  if (data.status === "COMPLETED" && data.generated?.[0]) return { status: "done", url: data.generated[0] };
  return { status: data.status === "FAILED" ? "failed" : "waiting" };
}
