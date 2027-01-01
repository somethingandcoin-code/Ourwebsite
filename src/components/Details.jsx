import { Link } from "react-router-dom";
import { airLine, factsFor, petsLine } from "../data/plantFacts.js";

/** What sits under a product's close-up. */
export default function Details({ product }) {
  const plant = factsFor(product);
  const features = [...product.features, ...(plant ? [{ title: "Around pets", desc: petsLine(plant) }, { title: "The air", desc: airLine(plant) }] : [])];
  return (
    <section className="section max-lg:pt-14">
      <div className="wrap grid gap-14 lg:grid-cols-[1fr_1fr] lg:gap-20">
        <div>
          <h2 className="title-lg max-w-[14ch]">What to know</h2>
          <dl className="mt-10">
            {features.map((f) => (
              <div key={f.title} className="grid gap-1 border-t border-line py-5 sm:grid-cols-[1fr_1.4fr] sm:gap-6">
                <dt className="font-medium">{f.title}</dt>
                <dd className="text-mute">{f.desc}</dd>
              </div>
            ))}
          </dl>
          <Link to="/care" className="link mt-6 inline-block">Read the care guide</Link>
        </div>
        <figure>
          <div className={`grid gap-3 ${product.gallery.length > 1 ? "grid-cols-2" : ""}`}>
            {product.gallery.map((src) => (
              <img key={src} src={src} alt={`${product.name}`} loading="lazy" className="aspect-[4/5] w-full rounded-media object-cover" />
            ))}
          </div>
          <figcaption className="mt-3 text-sm text-mute">Every plant grows a little differently, so yours will too.</figcaption>
        </figure>
      </div>
    </section>
  );
}
