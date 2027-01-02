import { useState } from "react";
import { Link, Navigate } from "react-router-dom";
import Footer from "../components/Footer.jsx";
import { BagLine, Row } from "../components/OrderLines.jsx";
import { formatINR } from "../context/CartContext.jsx";
import { lastOrder } from "../lib/lastOrder.js";
import { whatsapp } from "../lib/links.js";

/** What you see after paying. */
export default function OrderPage() {
  const [order] = useState(lastOrder);
  if (!order) return <Navigate to="/shop" replace />;
  const { status, number, amount, paymentId, items, delivery, customer } = order;
  const paid = status === "paid";

  return (
    <main>
      <section className="page-top pb-[clamp(72px,9vw,144px)]">
        <div className="wrap grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-20">
          <div>
            <h1 className="title-xl">{paid ? `Thank you, ${customer.name.split(" ")[0]}.` : "One moment."}</h1>
            <p className="lede mt-6 max-w-[40ch]">
              {paid
                ? "Your payment is in and we have your order. We'll message you to arrange delivery."
                : "Your payment was sent, but we couldn't confirm it here. Please don't pay again. Message us and we'll check it."}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
              {paid && <Link to="/care" className="btn btn-primary">How to care for it</Link>}
              <a
                href={whatsapp(paid ? `Hi Something & Co! I have a question about my order ${number}.` : `Hi Something & Co! Please check my payment ${paymentId} for order ${number}.`)}
                target="_blank" rel="noopener noreferrer" className={paid ? "link py-2" : "btn btn-primary"}
              >
                {paid ? "Ask about this order" : "Check my payment"}
              </a>
            </div>
            <dl className="mt-12 grid max-w-[560px] gap-6 border-t border-line pt-6 sm:grid-cols-2">
              <div><dt className="text-mute">Going to</dt><dd className="mt-1.5 break-words">{customer.name}<br />{customer.address}<br />{customer.city} {customer.pin}</dd></div>
              <div><dt className="text-mute">Order number</dt><dd className="mt-1.5">{number}</dd>{customer.email && paid && <dd className="mt-1 text-mute">We're emailing a copy to {customer.email}</dd>}</div>
              {customer.note && <div className="sm:col-span-2"><dt className="text-mute">Your note</dt><dd className="mt-1.5 break-words">{customer.note}</dd></div>}
            </dl>
          </div>
          <div className="rounded-media bg-white p-5 sm:p-8">
            <h2 className="title-md mb-5">Your order</h2>
            <ul>{items.map((item) => <BagLine key={item.key} item={item} />)}</ul>
            <dl className="border-t border-line pt-4">
              <Row label="Delivery">{delivery ? formatINR(delivery) : "Free"}</Row>
              <div className="title-md mt-3 flex justify-between border-t border-line pt-4"><dt>{paid ? "Paid" : "Amount"}</dt><dd className="tnum">{formatINR(amount)}</dd></div>
            </dl>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
