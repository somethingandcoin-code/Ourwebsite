const clean = (v, max) =>
  String(v ?? "").replace(/[^\u0020-\uD7FF\uE000-\uFFFD]/g, " ").replace(/\s+/g, " ").trim().slice(0, max);

/** Tidies delivery details and lists what still needs fixing. Used on the page and again on the server. */
export function checkCustomer(input = {}) {
  const customer = {
    name: clean(input.name, 80),
    phone: String(input.phone ?? "").replace(/\D/g, "").replace(/^(?:0|91)(?=\d{10}$)/, ""),
    email: clean(input.email, 120),
    address: clean(input.address, 250),
    city: clean(input.city, 60),
    pin: String(input.pin ?? "").replace(/\s/g, ""),
    note: clean(input.note, 250),
  };
  const fields = {};
  if (customer.name.length < 2) fields.name = "Enter a name";
  if (!/^[6-9]\d{9}$/.test(customer.phone)) fields.phone = "Enter a 10-digit mobile number";
  if (customer.email && !/^\S+@\S+\.\S+$/.test(customer.email)) fields.email = "Check this email address";
  if (customer.address.length < 8) fields.address = "Enter the full address";
  if (customer.city.length < 2) fields.city = "Enter a city";
  if (!/^[1-9]\d{5}$/.test(customer.pin)) fields.pin = "Enter a 6-digit PIN code";
  return { customer, fields: Object.keys(fields).length ? fields : null };
}

const rupees = (n) => `₹${n.toLocaleString("en-IN")}`;

/** The WhatsApp message for an order: what, how much, where it goes, and how any pot made on the site was arranged. */
export function orderMessage(items, subtotal, customer, layouts = []) {
  const lines = items.map(({ name, color, quantity, price }) =>
    `• ${name}${color && color !== "Default" ? ` (${color})` : ""} × ${quantity}, ${rupees(price * quantity)}`);
  return [
    "Hi Something & Co! I'd like to order:",
    lines.join("\n"),
    `Subtotal: ${rupees(subtotal)}`,
    `Deliver to:\n${customer.name}\n${customer.address}\n${customer.city} ${customer.pin}\nPhone: ${customer.phone}`,
    customer.note && `Note: ${customer.note}`,
    layouts.length > 0 && `Arranged like this:\n${layouts.join("\n")}`,
  ].filter(Boolean).join("\n\n");
}
