import { useCart } from "../context/CartContext.jsx";

export default function CartToast() {
  const { justAdded, isOpen, openCart } = useCart();
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-[calc(20px+var(--dock,0px))] z-[90] flex justify-center px-5" role="status">
      {justAdded && !isOpen && (
        <div key={justAdded.name + justAdded.color} className="pointer-events-auto flex animate-rise items-center gap-3 rounded-panel bg-ink py-1.5 pl-3 pr-1.5 text-white">
          {justAdded.image && <img src={justAdded.image} alt="" className="h-10 w-10 rounded-lg object-contain" />}
          <p className="text-[15px]">{justAdded.name} added</p>
          <button type="button" onClick={openCart} className="ml-auto h-12 shrink-0 whitespace-nowrap rounded-lg px-4 text-[17px] font-medium transition-colors hover:bg-white/10">View bag</button>
        </div>
      )}
    </div>
  );
}
