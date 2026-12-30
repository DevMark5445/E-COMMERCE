import { useState } from "react";
import { Check, ShoppingCart } from "lucide-react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import SafeImage from "./SafeImage";

export default function ProductCard({ product }) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);
  const packSizes = product.packSizes || (product.packSize ? [product.packSize] : []);
  const [selectedPackSize, setSelectedPackSize] = useState(packSizes[0] || "");
  const [paintColor, setPaintColor] = useState("");
  const selectedPrice =
    packSizes.length > 1 ? product.packPrices?.[selectedPackSize] : product.price;
  const isOutOfStock = product.stockStatus?.toLowerCase() === "out of stock";
  const canAddToCart =
    !product.setupRequired &&
    !product.priceIsPlaceholder &&
    Boolean(selectedPrice) &&
    (!packSizes.length || Boolean(selectedPackSize)) &&
    !isOutOfStock &&
    (product.category !== "paints" || Boolean(paintColor.trim()));

  function handleAdd() {
    addItem(product, selectedPackSize || undefined, {
      color: product.category === "paints" ? paintColor.trim() : "",
      colorCode: "",
    });
    setAdded(true);
    window.setTimeout(() => setAdded(false), 900);
  }

  return (
    <article className="group flex h-full flex-col rounded-lg border border-[#e5e9f0] bg-white p-2.5 shadow-[0_2px_8px_rgba(7,26,58,.08)] transition-all duration-200 hover:-translate-y-1 hover:border-[#f7941d] hover:shadow-[0_10px_20px_rgba(7,26,58,.14)] motion-reduce:transition-none sm:p-3">
      <div className="relative">
        {product.discount != null && (
          <span className="absolute left-0 top-0 z-10 rounded-md bg-[#e53935] px-2 py-1 text-xs font-bold text-white">
            -{product.discount}%
          </span>
        )}
        <SafeImage
          src={product.image}
          alt={product.name}
          width={220}
          height={150}
          className="h-24 w-full object-contain transition-transform duration-200 group-hover:scale-105 motion-reduce:transition-none sm:h-28"
          fallbackClassName="h-24 w-full rounded-lg sm:h-28"
        />
      </div>
      <h3 className="mt-2 line-clamp-2 min-h-9 text-xs font-semibold leading-4 text-[#071a3a] sm:text-sm sm:leading-5">
        {product.name}
      </h3>
      {packSizes.length > 1 ? (
        <label className="mt-2 block text-xs font-medium text-slate-700">
          Pack size
          <select
            value={selectedPackSize}
            onChange={(event) => setSelectedPackSize(event.target.value)}
            className="mt-1 min-h-10 w-full rounded-md border border-slate-300 bg-white px-2 text-sm text-[#071a3a] focus:border-[#f7941d] focus:outline-none focus:ring-2 focus:ring-[#f7941d]/40"
          >
            <option value="">Select a pack size</option>
            {packSizes.map((packSize) => (
              <option key={packSize} value={packSize}>
                {packSize}
              </option>
            ))}
          </select>
        </label>
      ) : null}
      {product.category === "paints" && (
        <label className="mt-2 block text-xs font-medium text-slate-700">
          Paint color
          <input
            type="text"
            value={paintColor}
            onChange={(event) => setPaintColor(event.target.value)}
            placeholder="Enter the color name or code"
            className="mt-1 min-h-10 w-full rounded-md border border-slate-300 bg-white px-2 text-sm text-[#071a3a] focus:border-[#f7941d] focus:outline-none focus:ring-2 focus:ring-[#f7941d]/40"
          />
        </label>
      )}
      <div className="mt-2 flex flex-wrap items-baseline gap-x-2 gap-y-1">
        <span className="text-sm font-bold text-[#d32f2f] sm:text-base">
          {selectedPrice
            ? `${product.priceIsPlaceholder ? "Sample price: " : ""}${selectedPrice}`
            : "Price not provided"}
        </span>
        {product.oldPrice && (
          <span className="text-xs text-[#6b7280] line-through">{product.oldPrice}</span>
        )}
      </div>
      {product.stockStatus ? (
        <p
          className={`mt-2 flex items-center gap-1.5 text-xs font-medium ${
            isOutOfStock ? "text-red-700" : "text-[#16a34a]"
          }`}
        >
          <span className={`h-2 w-2 rounded-full ${isOutOfStock ? "bg-red-700" : "bg-[#16a34a]"}`} />
          {product.stockStatus}
        </p>
      ) : product.category === "paints" ? (
        <p className="mt-2 text-xs text-slate-600">Stock status not provided</p>
      ) : null}
      {product.setupRequired && (
        <p className="mt-2 text-xs font-semibold text-amber-800">Needs product setup before purchase</p>
      )}
      <div className="mt-auto grid gap-2 pt-3">
        <Link
          to={`/product/${encodeURIComponent(product.id)}`}
          className="inline-flex min-h-10 w-full items-center justify-center rounded-md border border-[#071a3a] px-3 py-2 text-sm font-bold text-[#071a3a] transition-colors hover:bg-[#fff7ed] hover:text-[#071a3a] hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f7941d]"
        >
          View Details
        </Link>
        <button
          type="button"
          onClick={handleAdd}
          disabled={!canAddToCart}
          className="flex min-h-10 w-full items-center justify-center gap-2 rounded-md bg-[#071a3a] px-3 py-2 text-sm font-bold text-white transition-all hover:bg-[#f7941d] hover:text-[#071a3a] active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f7941d] disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-600 disabled:hover:bg-slate-300 disabled:hover:text-slate-600 disabled:active:scale-100"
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
      </div>
    </article>
  );
}
