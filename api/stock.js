import { loadShelf } from "../server/order.js";

/** The billing app's product list for the shelves. Asked for here so the database key stays on the server. */
export async function GET() {
  try {
    return Response.json(await loadShelf(), { headers: { "Cache-Control": "public, max-age=0, s-maxage=30, stale-while-revalidate=120" } });
  } catch (err) {
    console.error("stock", err.message);
    return Response.json({ error: "We can't reach the stock list right now." }, { status: 502, headers: { "Cache-Control": "no-store" } });
  }
}
