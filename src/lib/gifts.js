export const NOTICE_DAYS = 14;

const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
/** The first day return gifts can be ready, as a date field writes it. */
export function earliest(now = new Date()) {
  return iso(new Date(now.getFullYear(), now.getMonth(), now.getDate() + NOTICE_DAYS));
}
export const sayDate = (date) => new Date(`${date}T00:00`).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });

/** What still needs fixing before the request makes sense. Null when it's ready. */
export function checkGifts({ count, date }, now) {
  const fields = {};
  if (!/^[1-9]\d{0,3}$/.test(String(count ?? "").trim())) fields.count = "Enter how many you need";
  if (!date) fields.date = "Choose a date";
  else if (date < earliest(now)) fields.date = `We need 2 weeks. The earliest is ${sayDate(earliest(now))}`;
  return Object.keys(fields).length ? fields : null;
}

export const giftMessage = ({ kind, extras, count, date, words }) =>
  [
    "Hi Something & Co! I'd like return gifts:",
    `• ${Number(count)} ${kind.toLowerCase()}`,
    `• Needed by ${sayDate(date)}`,
    extras.length > 0 && `• With ${extras.join(", ").toLowerCase()}`,
    words?.trim() && `• Message: ${words.trim()}`,
    "\nCan you send me ideas and a price?",
  ].filter(Boolean).join("\n");
