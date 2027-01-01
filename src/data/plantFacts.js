/**
 * What each plant is, keyed by its name in the billing app.
 *
 * `pets` follows ASPCA's own lists for cats and dogs, read in January 2027:
 *   "ok"  the plant or its genus is listed as non-toxic
 *   "no"  it is listed as toxic
 *   else  it isn't listed, or the name doesn't tell us enough, so we say so
 * `night` marks plants that take in carbon dioxide at night (CAM photosynthesis).
 * Don't add "air purifying" here: see AIR below for why.
 */
const DRY = "When the soil is fully dry";

const GROUPS = {
  echeveria: {
    botanical: "Echeveria", from: "Mexico and Central America", kind: "rosette", night: true,
    what: "A rosette of thick leaves that store water, each one set just off the last so they all catch light.",
    known: "Its shape. Colours get stronger with more sun.",
    light: "Bright, with some soft sun", water: DRY, pets: "ok", petName: "echeverias",
  },
  rosette: {
    kind: "rosette", night: true,
    what: "A tight rosette of water-storing leaves, sold across India under this name.",
    known: "Keeping its neat shape with very little help.",
    light: "Bright, with some soft sun", water: DRY,
  },
  haworthia: {
    botanical: "Haworthia", from: "Southern Africa", kind: "soft", night: true,
    what: "A small, slow plant that grows in the shade of rocks and shrubs in the wild, so a desk suits it.",
    known: "Putting up with softer light than most succulents.",
    light: "Bright or partly shaded", water: DRY, pets: "ok", petName: "haworthias",
  },
  gasteria: {
    botanical: "Gasteria", from: "Southern Africa", kind: "soft", night: true,
    what: "Thick, tongue-shaped leaves that stack into a fan. The name comes from its flowers, which are shaped like tiny stomachs.",
    known: "Coping in a quieter corner.",
    light: "Bright or partly shaded", water: DRY,
  },
  aloe: {
    botanical: "Aloe", from: "Africa and Arabia", night: true,
    what: "A star of pointed leaves filled with gel, which is how it gets through long dry spells.",
    known: "Being tough. Most trouble comes from too much water.",
    light: "Bright, with some soft sun", water: DRY, pets: "no", petName: "aloe vera",
  },
  sedum: {
    botanical: "Sedum", night: true,
    what: "Plump little leaves on stems that branch and spread. A leaf that falls can root and start again.",
    known: "Filling a pot quickly. Many blush orange or pink in sun.",
    light: "Bright, with some soft sun", water: DRY,
  },
  cactus: {
    botanical: "Cactaceae", from: "The Americas", kind: "cactus", night: true,
    what: "A stem that stores water, with spines where the leaves would be. They shade it and keep thirsty animals off.",
    known: "Needing less water than anything else on the shelf.",
    light: "The sunniest spot you have", water: "A little every two to three weeks, less in winter",
    petNote: "Mind the spines. Most cacti aren't on ASPCA's list by name.",
  },
  peperomia: {
    botanical: "Peperomia", from: "Central and South America", kind: "soft",
    what: "A small relative of black pepper with fleshy leaves that hold a little water.",
    known: "Being at home indoors, away from strong sun.",
    light: "Bright, out of direct sun", water: "When the top half of the soil is dry", pets: "ok", petName: "many peperomias",
  },
  kalanchoe: {
    botanical: "Kalanchoe tomentosa", from: "Madagascar", night: true,
    what: "Leaves covered in soft silver hairs, with brown stitching along the edges. The hairs help it lose less water.",
    known: "How it feels. Go on, touch it.",
    light: "Bright, with some soft sun", water: DRY, pets: "no", petName: "kalanchoes",
  },
  jade: {
    botanical: "Crassula ovata", from: "South Africa and Mozambique", night: true,
    what: "Glossy, coin-shaped leaves on a stem that turns woody, so it slowly becomes a tiny tree.",
    known: "Living for decades. People hand them down.",
    light: "Bright, with some soft sun", water: DRY, pets: "no", petName: "jade",
  },
  plain: {
    what: "A recent arrival. It stores water in its leaves, so treat it like any other succulent.",
    known: "Asking for very little.",
    light: "Bright, out of harsh afternoon sun", water: DRY,
  },
};

/** First match wins, so the particular ones come before their group. */
const PLANTS = [
  // The name says one thing and the picture or the listing says another. Describe what can be seen and
  // make no claim about pets until someone has checked the real plant.
  [/echeveria culibra/, "plain", { what: "Broad, upright leaves in a deep, dusty green, held in a loose rosette." }],
  [/donkey/, "plain", { what: "Cool, powdery leaves that point in every direction around a short stem.", known: "Its pale bloom. Try not to rub it off." }],
  [/elephant bush/, "plain", { what: "Slim, lime-green leaves on upright stems, like a tiny thicket.", known: "Its bright green. It lifts a dark corner of a desk." }],
  [/limifolia/, "plain", { what: "A full rosette of blue-green leaves with fine, dark tips.", known: "Its neat shape." }],
  [/haworthia red/, "plain", { what: "Dark leaves stacked tightly up a single column, red at the very top.", known: "Standing straight up, when most of the shelf spreads out." }],
  [/zebra red/, "plain", { what: "Small, soft rosettes in grey-green and pink that spread across the pot.", known: "Its mixed colours. No two leaves match." }],
  [/jade succulent/, "jade", { botanical: null, from: null, what: "Thick, glossy green leaves stacked close along the stem.", known: "Waiting patiently. Its leaves hold plenty of water." }],
  [/dwarf aloe duo/, "haworthia", { pets: null, what: "Two small plants sharing a pot, with raised white bumps along their pointed leaves." }],

  [/^hen and chick/, "rosette", { what: "A mother rosette that sends out small ones all round her. The nickname covers two lookalikes, echeveria and sempervivum.", known: "Making more of itself. Lift a chick off and pot it." }],
  [/black prince/, "echeveria", { botanical: "Echeveria 'Black Prince'", what: "Deep maroon leaves, close to black, around a green centre.", known: "Its colour. It darkens with more sun." }],
  [/black knight/, "echeveria", { botanical: "Echeveria 'Black Knight'", what: "Narrow, pointed leaves in near-black, green at the heart where the new ones grow.", known: "Its colour. It deepens in strong light." }],
  [/agavoides/, "echeveria", { botanical: "Echeveria agavoides", from: "Mexico", what: "Stiff, waxy leaves with sharp red tips. It looks like a tiny agave but isn't one.", known: "Red tips that spread in the sun." }],
  [/cubic frost/, "echeveria", { botanical: "Echeveria 'Cubic Frost'", what: "Lilac leaves that curl upwards, so the rosette looks folded.", known: "Its upturned leaves and frosty bloom. Try not to rub it off." }],
  [/moonglow|silver/, "echeveria", { known: "A pale, powdery bloom that works as sunscreen. Try not to rub it off." }, /echeveria/],
  [/lilacina/, "echeveria", { botanical: "Echeveria lilacina", from: "Mexico", what: "Broad, silvery leaves in an even rosette, often called the ghost echeveria.", known: "A pale, powdery bloom. Try not to rub it off." }],
  [/california sunset/, "rosette", { botanical: "× Graptosedum 'California Sunset'", what: "A cross between two Mexican succulents, Graptopetalum and Sedum, with loose rosettes on short stems.", known: "Turning pink and orange in the sun, and greener without it." }],
  [/echeveria/, "echeveria"],
  [/kamal|starbu?r?st/, "rosette"],

  [/cathedral window/, "haworthia", { what: "Soft, see-through leaf tips. Light enters through them and reaches the inside of the leaf.", known: "Those windows. Hold one up to the light." }],
  [/retusa/, "haworthia", { botanical: "Haworthia retusa", from: "South Africa", what: "In the wild it sits almost buried, with only the clear leaf tips at the surface to let light in.", known: "The windows in its leaves." }],
  [/reinwardtii/, "haworthia", { botanical: "Haworthiopsis reinwardtii", from: "South Africa", what: "Dark, pointed leaves dotted all over with raised white bumps.", known: "Those bumps, and growing slowly." }],
  [/zebra|haworthia/, "haworthia", { what: "Dark, pointed leaves banded with raised white ridges.", known: "Its stripes, and putting up with softer light than most." }, /zebra/],
  [/haworthia/, "haworthia"],

  [/lawyer/, "gasteria"],
  [/gasteraloe/, "aloe", { botanical: "× Gasteraloe", from: "A garden cross", what: "Half aloe, half gasteria, with speckled, pointed leaves.", known: "Having the toughness of one parent and the patience of the other." }],
  [/haworthiod|haworthioid/, "aloe", { botanical: "Aloe haworthioides", from: "Madagascar", what: "One of the smallest aloes, with soft white bristles along every leaf.", known: "Looking fierce and feeling soft." }],
  [/tiger tooth/, "aloe", { what: "Spotted leaves edged with small, pale teeth.", known: "Its jagged outline. The teeth are less sharp than they look." }],
  [/aloe/, "aloe"],

  [/burro/, "sedum", { botanical: "Sedum morganianum", from: "Southern Mexico and Honduras", what: "Stems packed with plump leaves that grow longer and begin to hang.", known: "Trailing over the edge of a shelf. Leaves drop if you brush them, so pick its place once.", pets: "ok", petName: "burro's tail" }],
  [/adolphi/, "sedum", { botanical: "Sedum adolphii", from: "Mexico", what: "Waxy leaves on thick stems, green in softer light.", known: "Going gold, then orange at the edges, in the sun." }],
  [/jelly bean/, "sedum", { what: "Plump, shiny leaves, a little like jelly beans, on an upright stem.", known: "Its colour, which warms up in the sun." }],
  [/sedum/, "sedum"],

  [/pencil cactus/, "plain", { botanical: "Euphorbia tirucalli", from: "Africa", what: "Not a cactus at all. The green, pencil-thin stems do the work that leaves do on other plants.", known: "Its bare, branching shape. A cut stem bleeds a milky sap that stings skin and eyes.", light: "The sunniest spot you have", pets: "no", petName: "pencil cactus" }],
  [/backbone/, "plain", { what: "Leaves set one above the other up the stem, like the bones of a spine.", known: "Its zigzag shape. Wash your hands after cutting it.", petNote: "Keep it out of reach. ASPCA lists a plant with this name as toxic to cats and dogs." }],
  [/moon cactus.*red/, "cactus", { botanical: "Gymnocalycium mihanovichii, grafted", what: "Two cacti in one. The bright top has too little green in it to feed itself, so it lives on the green cactus below.", known: "Its colour, with no flower needed. Grafts often last a few years.", light: "Bright, out of harsh sun" }],
  [/peanut/, "cactus", { botanical: "Echinopsis chamaecereus", from: "Argentina", what: "Finger-like stems that start out the size of peanuts and spread into a mat.", known: "Big orange-red flowers for its size, if it gets plenty of sun." }],
  [/mamillosa/, "cactus", { botanical: "Echinopsis mamillosa", from: "Bolivia and Argentina", what: "A round, ribbed cactus that grows long-stemmed flowers.", known: "Large flowers that open for a day or so." }],
  [/gymnocalycium/, "cactus", { botanical: "Gymnocalycium", from: "South America", what: "A small, round cactus. The name means 'naked cup', for its smooth flower buds.", known: "Large flowers on a small plant." }],
  [/silver torch/, "cactus", { botanical: "Cleistocactus strausii", from: "Bolivia and Argentina", what: "A slim column covered in fine white spines.", known: "Looking silver in the sun." }],
  [/cactus|echinopsis/, "cactus"],

  [/green bean/, "peperomia", { botanical: "Peperomia ferreyrae", from: "Peru", what: "Narrow leaves shaped like bean pods, each with a clear strip along the top that lets light in." }],
  [/axillaris|taco/, "peperomia", { botanical: "Peperomia axillaris", from: "Peru", what: "Leaves folded in half like tacos, with a clear line along the fold that lets light in." }],
  [/graveolens/, "peperomia", { botanical: "Peperomia graveolens", from: "Ecuador", what: "Folded leaves, green on the inside and ruby red underneath.", known: "Those red undersides. Put it where you can see them." }],
  [/peperomia/, "peperomia"],

  [/panda/, "kalanchoe"],
  [/sinocrassula/, "rosette", { botanical: "Sinocrassula yunnanensis", from: "China", what: "Dozens of fine, pointed leaves, dark and slightly fuzzy, packed into small rosettes.", known: "Being unusual. Few people will have seen one." }],
  [/jade/, "jade"],
  [/snake plant/, "plain", { botanical: "Dracaena trifasciata", from: "West Africa", what: "Upright, sword-shaped leaves with yellow edges, in a low nest.", known: "Surviving almost anything except too much water.", light: "Almost any, though brighter is better", night: true, pets: "no", petName: "snake plants" }],
  [/trailing green/, "plain", { what: "Clusters of small, bright green leaves on short, branching stems.", known: "Its bright green, and filling a pot well." }],
];

/** Everything we can say about a plant, or null for a pot or a miniature. */
export function factsFor(product) {
  if (product.category !== "plants") return null;
  const name = product.name.toLowerCase();
  const hit = PLANTS.find(([test, , , also]) => test.test(name) && (!also || also.test(name)));
  const facts = { ...GROUPS[hit?.[1] ?? "plain"], ...hit?.[2] };
  return { ...facts, light: product.light || facts.light, water: product.water || facts.water };
}

export function petsLine({ pets, petName, petNote }) {
  if (pets === "ok") return `ASPCA lists ${petName} as non-toxic to cats and dogs. Eating any plant can still upset a stomach.`;
  if (pets === "no") return `Keep it out of reach. ASPCA lists ${petName} as toxic to cats and dogs.`;
  return petNote || "We can't confirm this one on ASPCA's list, so keep it out of reach.";
}

/**
 * Plants do take some chemicals out of sealed test chambers. In a real room you would need 10 to 1,000
 * plants per square metre to match ordinary ventilation (Cummings and Waring, 2020).
 */
export const airLine = ({ night }) =>
  `${night ? "Takes in carbon dioxide at night, while most plants do it by day. " : ""}It won't purify a room by itself. An open window does far more.`;

export const SOURCES = [
  ["Pets: ASPCA plant list", "https://www.aspca.org/pet-care/animal-poison-control/toxic-and-non-toxic-plants"],
  ["Air: 2020 review of 12 studies", "https://doi.org/10.1038/s41370-019-0175-9"],
];
