const KEY = "sco_order_v1";

/** The order that was just paid, kept for this tab so its page survives a refresh. */
export function keepOrder(order) {
  try {
    sessionStorage.setItem(KEY, JSON.stringify(order));
  } catch { /* the payment still stands, and the receipt has the details */ }
}

export function lastOrder() {
  try {
    return JSON.parse(sessionStorage.getItem(KEY));
  } catch {
    return null;
  }
}
