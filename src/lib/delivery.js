/** What delivery costs, in rupees. Used on the page and again on the server, so change it only here. */
export const FREE_DELIVERY_FROM = 2000;
const FEE = { bengaluru: 99, elsewhere: 149 };

export const inBengaluru = (pin) => /^560\d{3}$/.test(String(pin ?? "").replace(/\s/g, ""));

/** Null until there is a full PIN code to go by. */
export function deliveryFee(pin, subtotal) {
  if (!/^[1-9]\d{5}$/.test(String(pin ?? "").replace(/\s/g, ""))) return null;
  if (subtotal >= FREE_DELIVERY_FROM) return 0;
  return inBengaluru(pin) ? FEE.bengaluru : FEE.elsewhere;
}
