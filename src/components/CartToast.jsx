import { useCart } from "../context/CartContext.jsx";

export default function CartToast() {
  const { justAdded, openCart } = useCart();

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-6 z-[90] flex justify-center px-4">
      {justAdded && (
        <div
          key={justAdded.name + justAdded.color}
          className="pointer-events-auto flex items-center gap-3 rounded-full bg-ink/95 py-2 pl-2 pr-2 text-white shadow-lift animate-[scale-in_0.35s_cubic-bezier(0.22,1,0.36,1)_both] backdrop-blur"
        >
          <img
            src={justAdded.image}
            alt=""
            className="h-10 w-10 rounded-full object-cover"
          />
          <div className="pr-1">
            <p className="text-[13px] font-medium leading-tight">Added to bag</p>
            <p className="text-[11px] text-white/55 leading-tight">
              {justAdded.name}
            </p>
          </div>
          <button
            type="button"
            onClick={openCart}
            className="ml-1 rounded-full bg-white px-4 py-2 text-[13px] font-medium text-ink transition-transform hover:scale-[1.03] active:scale-95"
          >
            View bag
          </button>
        </div>
      )}
    </div>
  );
}
