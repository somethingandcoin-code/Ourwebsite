import { Link } from "react-router-dom";
import { formatINR } from "../../context/CartContext.jsx";
import { Right } from "../Icons.jsx";
import Reveal from "../Reveal.jsx";

/** What stands on each shelf: picture, width / height, and height next to the others (0 to 1). */
const SHELVES = [
  {
    kind: "plants", to: "/shop", name: "Succulents", wall: "glass", top: 0.3478,
    line: "Rosettes, aloes and cacti, for a desk, a sill or someone you like.",
    things: [["collection/zebra", 0.778, 1], ["collection/echeveria", 1.151, 0.74], ["collection/cactus", 0.916, 0.86]],
  },
  {
    kind: "pots", to: "/shop/pots", name: "Pots", wall: "clay", top: 0.3515,
    line: "Glazed bowls, ribbed planters and trays, for a plant of ours or one of yours.",
    things: [["studio/pillar-pot-black", 0.916, 0.86], ["studio/caramel-glaze-basin-medium", 2.051, 0.5], ["studio/chinese-pot", 0.726, 1]],
  },
  {
    kind: "miniatures", to: "/shop/miniatures", name: "Miniatures", wall: "sage", top: 0.3515,
    line: "Tiny trees, bridges and lanterns that turn a pot into a little garden.",
    things: [["studio/lantern", 0.648, 0.92], ["studio/bridge-white", 2.659, 0.36], ["studio/tree-miniature-1", 1.277, 0.86]],
  },
];
const GAP = 0.035; // between things, as a share of the card's width

/** The lowest price on each shelf today. Nothing is shown until billing has answered. */
const lowest = (list) => {
  const prices = list.filter((p) => !p.soldOut && p.price > 0).map((p) => p.price);
  return prices.length ? Math.min(...prices) : null;
};

/** Three doors into the shop, each a piece of the room behind it. */
export default function Shelves({ catalogue }) {
  const { plants, extraPlants, extraOther, loading, error } = catalogue;
  const from = loading || error ? {} : {
    plants: lowest([...plants, ...extraPlants]),
    pots: lowest(extraOther.filter((p) => p.category === "pots")),
    miniatures: lowest(extraOther.filter((p) => p.category === "miniatures")),
  };
  return (
    <section className="section">
      <div className="wrap">
        <Reveal className="grid gap-5 lg:grid-cols-2 lg:items-end">
          <h2 className="title-xl max-w-[12ch]">Three shelves to shop from.</h2>
          <p className="lede max-w-[42ch] lg:justify-self-end">Buy one piece on its own, or choose a few to go together. In Bengaluru, we plant them for you.</p>
        </Reveal>
        <ul className="mt-12 grid gap-x-5 gap-y-10 md:grid-cols-3 lg:mt-16">
          {SHELVES.map(({ kind, to, name, wall, top, line, things }) => {
            const wide = 0.86 - GAP * (things.length - 1);
            const k = Math.min(0.4, wide / things.reduce((sum, [, ratio, h]) => sum + ratio * h, 0));
            return (
              <li key={kind}>
                <Link to={to} className="door group block">
                  <span className="door-view">
                    <img src={`/images/room/${wall}.webp`} alt="" loading="lazy" className="door-wall" style={{ "--shelf": top }} />
                    <span className="door-things" style={{ gap: `${GAP * 100}cqw` }}>
                      {things.map(([file, ratio, h], i) => (
                        <span key={file} className="door-thing" style={{ width: `${ratio * h * k * 100}cqw`, aspectRatio: ratio, transitionDelay: `${i * 40}ms` }}>
                          <img src={`/images/${file}.webp`} alt="" loading="lazy" />
                        </span>
                      ))}
                    </span>
                  </span>
                  <span className="mt-5 flex items-baseline justify-between gap-4">
                    <span className="title-lg flex items-center gap-2.5" style={{ fontSize: "clamp(1.5rem, 2.1vw, 2rem)" }}>
                      {name}
                      <span className="transition-transform duration-300 ease-out group-hover:translate-x-1.5"><Right /></span>
                    </span>
                    {from[kind] && <span className="animate-fade-in shrink-0 text-[15px] tnum">from {formatINR(from[kind])}</span>}
                  </span>
                  <span className="mt-2 block max-w-[36ch] text-mute">{line}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
