import { Link } from "react-router-dom";
import SafeImage from "./SafeImage";

export default function ProductCard({ product }) {
  const packSizes = product.packSizes || (product.packSize ? [product.packSize] : []);
  const startingPrice =
    packSizes.length > 1
      ? Object.values(product.packPrices || {}).find(Boolean)
      : product.price;
  const offerPercentage =
    product.discount != null
      ? product.discount
      : calculatePercentage(startingPrice, product.oldPrice);

  return (
    <Link
      to={`/product/${encodeURIComponent(product.id)}`}
      aria-label={`View ${product.name}`}
      className="group flex h-full flex-col rounded-lg border border-[#e5e9f0] bg-white p-2.5 shadow-[0_2px_8px_rgba(7,26,58,.08)] transition-all duration-200 hover:-translate-y-1 hover:border-[#f7941d] hover:shadow-[0_10px_20px_rgba(7,26,58,.14)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f7941d] sm:p-3"
    >
      <article className="flex h-full flex-col">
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
        <div className="mt-auto flex flex-wrap items-baseline gap-x-2 pt-2">
          <span className="text-sm font-bold text-[#d32f2f] sm:text-base">
            {startingPrice
              ? `${product.priceIsPlaceholder ? "Sample price: " : ""}${startingPrice}`
              : "Price not provided"}
          </span>
          {product.oldPrice && (
            <span className="text-xs text-[#6b7280] line-through">{product.oldPrice}</span>
          )}
        </div>
        {startingPrice && offerPercentage && (
          <span className="mt-1 text-[11px] font-bold text-[#16a34a] sm:text-xs">
            Offer: {offerPercentage}% off
          </span>
        )}
      </article>
    </Link>
  );
}

function calculatePercentage(currentPrice, oldPrice) {
  const current = Number(String(currentPrice || "").replace(/[^\d.]/g, ""));
  const old = Number(String(oldPrice || "").replace(/[^\d.]/g, ""));
  if (!current || !old || old <= current) return null;
  return Math.round(((old - current) / old) * 100);
}
