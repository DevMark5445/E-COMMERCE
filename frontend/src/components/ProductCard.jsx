import { useState } from "react";
import { Check, ShoppingCart } from "lucide-react";
import { useCart } from "../context/CartContext";
import SafeImage from "./SafeImage";

export default function ProductCard({ product }) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  function handleAdd() {
    addItem();
    setAdded(true);
    window.setTimeout(() => setAdded(false), 900);
  }

  return (
    <article className="flex h-full flex-col rounded-xl border border-[#e5e9f0] bg-white p-3 shadow-[0_2px_8px_rgba(7,26,58,.08)]">
      <div className="relative">
        <span className="absolute left-0 top-0 z-10 rounded-md bg-[#e53935] px-2 py-1 text-xs font-bold text-white">
          -{product.discount}%
        </span>
        <SafeImage
          src={product.image}
          alt={product.name}
          width={260}
          height={180}
          className="h-32 w-full object-contain"
          fallbackClassName="h-32 w-full rounded-lg"
        />
      </div>
      <h3 className="mt-2 line-clamp-2 min-h-10 text-sm font-semibold leading-5 text-[#071a3a]">
        {product.name}
      </h3>
      <div className="mt-2 flex flex-wrap items-baseline gap-x-2 gap-y-1">
        <span className="font-bold text-[#d32f2f]">{product.price}</span>
        <span className="text-xs text-[#6b7280] line-through">{product.oldPrice}</span>
      </div>
      <p className="mt-2 flex items-center gap-1.5 text-xs font-medium text-[#16a34a]">
        <span className="h-2 w-2 rounded-full bg-[#16a34a]" />
        In Stock
      </p>
      <button
        type="button"
        onClick={handleAdd}
        className="mt-3 flex min-h-10 w-full items-center justify-center gap-2 rounded-md bg-[#071a3a] px-3 py-2 text-sm font-bold text-white transition-all hover:bg-[#f7941d] hover:text-[#071a3a] active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f7941d]"
      >
        {added ? (
          <>
            <Check aria-hidden="true" className="h-5 w-5" />
            Added
          </>
        ) : (
          <>
            <ShoppingCart aria-hidden="true" className="h-5 w-5" />
            Add to Cart
          </>
        )}
      </button>
    </article>
  );
}
