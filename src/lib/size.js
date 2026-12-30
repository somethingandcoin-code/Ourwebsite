/** How tall a cut-out stands next to the others, 0 to about 100. A small piece stays small next to a big one. */
export const standing = ({ category, size }) => (category === "plants" ? (size / 16.6) * 92 : 46 + ((size - 8) / 16) * 46);

/** File name of a cut-out, which is how the picture data is keyed. */
export const slugOf = (product) => product.cut?.split("/").pop().replace(".webp", "");
