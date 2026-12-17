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
  const [selectedColor, setSelectedColor] = useState("");
  const [customColor, setCustomColor] = useState("");
  const selectedPrice =
    packSizes.length > 1 ? product.packPrices?.[selectedPackSize] : product.price;
  const isOutOfStock = product.stockStatus?.toLowerCase() === "out of stock";
  const canAddToCart =
    !product.setupRequired &&
    !product.priceIsPlaceholder &&
    Boolean(selectedPrice) &&
    (!packSizes.length || Boolean(selectedPackSize)) &&
    !isOutOfStock &&
    (product.category !== "paints" || Boolean(selectedColor || customColor.trim()));

  function handleAdd() {
    addItem(product, selectedPackSize || undefined, {
      color: selectedColor || customColor.trim(),
      colorCode: "",
    });
    setAdded(true);
    window.setTimeout(() => setAdded(false), 900);
  }

  return (
    <article className="group flex h-full flex-col rounded-xl border border-[#e5e9f0] bg-white p-3 shadow-[0_2px_8px_rgba(7,26,58,.08)] transition-all duration-200 hover:-translate-y-1 hover:border-[#f7941d] hover:shadow-[0_12px_24px_rgba(7,26,58,.16)] motion-reduce:transition-none">
      <div className="relative">
        {product.discount != null && (
          <span className="absolute left-0 top-0 z-10 rounded-md bg-[#e53935] px-2 py-1 text-xs font-bold text-white">
            -{product.discount}%
          </span>
        )}
        <SafeImage
          src={product.image}
          alt={product.name}
          width={260}
          height={180}
          className="h-32 w-full object-contain transition-transform duration-200 group-hover:scale-105 motion-reduce:transition-none"
          fallbackClassName="h-32 w-full rounded-lg"
        />
      </div>
      {product.brandName && (
        <p className="mt-2 text-xs font-bold uppercase tracking-wide text-slate-600">
          {product.brandName}
        </p>
      )}
      <h3 className="mt-2 line-clamp-2 min-h-10 text-sm font-semibold leading-5 text-[#071a3a]">
        {product.name}
      </h3>
      {product.paintTypeName && (
        <p className="mt-1 text-xs text-slate-600">{product.paintTypeName}</p>
      )}
      {product.surface && (
        <p className="mt-1 text-xs text-slate-600">Surface: {product.surface}</p>
      )}
      {product.finish && (
        <p className="mt-1 text-xs text-slate-600">Finish: {product.finish}</p>
      )}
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
      ) : packSizes.length === 1 ? (
        <p className="mt-1 text-xs font-medium text-slate-600">
          Pack size: {packSizes[0]}
        </p>
      ) : product.category === "paints" ? (
        <p className="mt-1 text-xs text-slate-600">Pack size not provided</p>
      ) : null}
      <div className="mt-2 flex flex-wrap items-baseline gap-x-2 gap-y-1">
        <span className="font-bold text-[#d32f2f]">
          {product.price
            ? `${product.priceIsPlaceholder ? "Sample price: " : ""}${product.price}`
            : "Price not provided"}
        </span>
        {product.oldPrice && (
          <span className="text-xs text-[#6b7280] line-through">{product.oldPrice}</span>
        )}
      </div>
      {product.priceIsPlaceholder && (
        <p className="mt-1 text-[11px] font-medium text-amber-700">
          Placeholder only — replace before publishing.
        </p>
      )}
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
      {product.category === "paints" && (
        <fieldset className="mt-3">
          <legend className="text-xs font-semibold text-[#071a3a]">Paint color</legend>
          {product.colors?.length ? (
            <select
              value={selectedColor}
              onChange={(event) => {
                setSelectedColor(event.target.value);
                setCustomColor("");
              }}
              className="mt-1 min-h-10 w-full rounded-md border border-slate-300 bg-white px-2 text-sm text-[#071a3a] focus:border-[#f7941d] focus:outline-none focus:ring-2 focus:ring-[#f7941d]/40"
            >
              <option value="">Select catalog color</option>
              {product.colors.map((color) => (
                <option key={color.code || color.name} value={color.name}>
                  {color.name}{color.code ? ` (${color.code})` : ""}
                </option>
              ))}
            </select>
          ) : (
            <p className="mt-1 text-[11px] text-amber-800">
              Store catalog colors unavailable. Enter a brand color name/code.
            </p>
          )}
          <label className="mt-2 block text-xs font-medium text-slate-700">
            Color name or code
            <input
              type="text"
              value={customColor}
              onChange={(event) => {
                setCustomColor(event.target.value);
                if (event.target.value) setSelectedColor("");
              }}
              placeholder="e.g. Magnolia or CP 1234"
              className="mt-1 min-h-10 w-full rounded-md border border-slate-300 px-2 text-sm text-[#071a3a] focus:border-[#f7941d] focus:outline-none focus:ring-2 focus:ring-[#f7941d]/40"
            />
          </label>
        </fieldset>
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
