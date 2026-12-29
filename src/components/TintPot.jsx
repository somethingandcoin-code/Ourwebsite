/** An off-white printed pot, tinted by multiplying a colour through its own silhouette. */
export default function TintPot({ shape, color, small = false, className = "", style }) {
  const src = `/images/collection/pot-${shape}${small ? "-sm" : ""}.webp`;
  const mask = `url(${src}) center / 100% 100% no-repeat`;
  return (
    <span className={`relative isolate block ${className}`} style={style}>
      <img src={src} alt="" className="block h-full w-full" style={{ filter: "brightness(1.08) contrast(1.28)" }} />
      <span
        aria-hidden
        className="absolute inset-0 mix-blend-multiply transition-colors duration-500"
        style={{ backgroundColor: color, WebkitMask: mask, mask }}
      />
    </span>
  );
}
