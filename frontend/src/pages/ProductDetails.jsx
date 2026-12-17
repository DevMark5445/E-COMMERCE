import { useState } from "react";
import { Check, ShoppingCart } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import SafeImage from "../components/SafeImage";
import { useCart } from "../context/CartContext";
import { catalogProducts } from "../data/catalog";

function getCategoryPath(product) {
  if (product.category === "paints" && product.brandId) {
    const brandPath = `/shop/${product.category}/${product.brandId}`;
    return product.paintType ? `${brandPath}/${product.paintType}` : brandPath;
  }
  return product.subcategory
    ? `/shop/${product.category}/${product.subcategory}`
    : `/shop/${product.category}`;
}

export default function ProductDetails() {
  const { productId } = useParams();
  const product = catalogProducts.find((item) => item.id === productId);
  const { addItem } = useCart();
  const packSizes = product?.packSizes || (product?.packSize ? [product.packSize] : []);
  const [selectedPackSize, setSelectedPackSize] = useState(packSizes[0] || "");
  const [selectedColor, setSelectedColor] = useState("");
  const [customColor, setCustomColor] = useState("");
  const [added, setAdded] = useState(false);
  const selectedPrice =
    packSizes.length > 1 ? product?.packPrices?.[selectedPackSize] : product?.price;
  const isOutOfStock = product?.stockStatus?.toLowerCase() === "out of stock";
  const canAddToCart =
    Boolean(product) &&
    !product.setupRequired &&
    !product.priceIsPlaceholder &&
    Boolean(selectedPrice) &&
    (!packSizes.length || Boolean(selectedPackSize)) &&
    !isOutOfStock &&
    (!product?.category || product.category !== "paints" || Boolean(selectedColor || customColor.trim()));

  if (!product) {
    return (
      <main className="min-h-screen bg-[#f4f6fa] px-4 py-16 text-center">
        <h1 className="text-2xl font-extrabold text-[#071a3a]">Product not found</h1>
        <Link
          to="/shop"
          className="mt-4 inline-flex text-sm font-semibold text-[#b45309] underline underline-offset-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f7941d]"
        >
          Return to Shop
        </Link>
      </main>
    );
  }

  function handleAdd() {
    addItem(product, selectedPackSize || undefined, {
      color: selectedColor || customColor.trim(),
      colorCode: "",
    });
    setAdded(true);
    window.setTimeout(() => setAdded(false), 900);
  }

  return (
    <main className="min-h-screen bg-[#f4f6fa] px-4 py-8 pb-24 sm:px-6 md:pb-10 lg:px-8">
      <div className="mx-auto w-full max-w-screen-xl">
        <Link
          to={getCategoryPath(product)}
          className="text-sm font-semibold text-[#b45309] underline underline-offset-4 hover:text-[#7c2d12] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f7941d]"
        >
          Back to category
        </Link>

        <article className="mt-5 grid gap-8 rounded-xl border border-[#e5e9f0] bg-white p-5 shadow-[0_2px_8px_rgba(7,26,58,.08)] md:grid-cols-2 md:p-8">
          <SafeImage
            src={product.image}
            alt={product.name}
            width={600}
            height={480}
            className="h-72 w-full object-contain"
            fallbackClassName="h-72 w-full rounded-lg"
          />

          <div>
            {product.setupRequired && (
              <p className="inline-flex rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-900">
                Product setup required
              </p>
            )}
            <h1 className="mt-3 text-2xl font-extrabold text-[#071a3a] sm:text-3xl">
              {product.name}
            </h1>
            <dl className="mt-5 space-y-3 text-sm">
              <Detail label="Company / brand" value={product.brandName || "Not provided"} />
              <Detail label="Paint category" value={product.paintTypeName || "Not provided"} />
              <Detail label="Suitable surface" value={product.surface || "Not provided"} />
              <Detail label="Finish" value={product.finish || "Not provided"} />
              <Detail
                label="Available pack sizes"
                value={packSizes.length ? packSizes.join(", ") : "Not provided"}
              />
              <Detail label="Price" value={product.price || "Not provided"} />
              <Detail label="Stock status" value={product.stockStatus || "Not provided"} />
            </dl>

            {product.setupRequired && (
              <p className="mt-5 rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900">
                Add verified price, pack size, stock, and product image information before this
                product can be purchased.
              </p>
            )}

            {packSizes.length > 1 && (
              <label className="mt-5 block text-sm font-semibold text-[#071a3a]">
                Pack size
                <select
                  value={selectedPackSize}
                  onChange={(event) => setSelectedPackSize(event.target.value)}
                  className="mt-1 min-h-11 w-full rounded-md border border-slate-300 bg-white px-3 text-[#071a3a] focus:border-[#f7941d] focus:outline-none focus:ring-2 focus:ring-[#f7941d]/40"
                >
                  <option value="">Select a pack size</option>
                  {packSizes.map((packSize) => (
                    <option key={packSize} value={packSize}>
                      {packSize}
                    </option>
                  ))}
                </select>
              </label>
            )}

            {product.category === "paints" && (
              <fieldset className="mt-5">
                <legend className="text-sm font-semibold text-[#071a3a]">
                  Paint color
                </legend>
                <p className="mt-1 text-xs text-slate-600">
                  Choose an available catalog color or enter the exact brand color name/code.
                </p>
                {product.colors?.length ? (
                  <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
                    {product.colors.map((color) => (
                      <label
                        key={color.code || color.name}
                        className={`flex cursor-pointer items-center gap-2 rounded-md border p-2 text-sm ${
                          selectedColor === color.name
                            ? "border-[#f7941d] ring-2 ring-[#f7941d]/30"
                            : "border-slate-300"
                        }`}
                      >
                        <input
                          type="radio"
                          name="paint-color"
                          value={color.name}
                          checked={selectedColor === color.name}
                          onChange={() => {
                            setSelectedColor(color.name);
                            setCustomColor("");
                          }}
                          className="sr-only"
                        />
                        <span
                          aria-hidden="true"
                          className="h-6 w-6 shrink-0 rounded-full border border-slate-400"
                          style={{ backgroundColor: color.hex || "#ffffff" }}
                        />
                        <span>
                          {color.name}
                          {color.code ? ` (${color.code})` : ""}
                        </span>
                      </label>
                    ))}
                  </div>
                ) : (
                  <p className="mt-2 text-xs font-medium text-amber-800">
                    Store catalog colors are not available. Enter a brand color name/code below.
                  </p>
                )}
                <label className="mt-3 block text-sm font-semibold text-[#071a3a]">
                  Color name or code
                  <input
                    type="text"
                    value={customColor}
                    onChange={(event) => {
                      setCustomColor(event.target.value);
                      if (event.target.value) setSelectedColor("");
                    }}
                    placeholder="e.g. Magnolia or CP 1234"
                    className="mt-1 min-h-11 w-full rounded-md border border-slate-300 px-3 text-sm font-normal text-[#071a3a] focus:border-[#f7941d] focus:outline-none focus:ring-2 focus:ring-[#f7941d]/40"
                  />
                </label>
              </fieldset>
            )}

            <p className="mt-5 text-2xl font-extrabold text-[#d32f2f]">
              {product.price || "Price not provided"}
            </p>
            <button
              type="button"
              onClick={handleAdd}
              disabled={!canAddToCart}
              className="mt-4 flex min-h-11 w-full items-center justify-center gap-2 rounded-md bg-[#071a3a] px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-[#f7941d] hover:text-[#071a3a] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f7941d] disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-600 disabled:hover:bg-slate-300 disabled:hover:text-slate-600"
            >
              {added ? (
                <>
                  <Check aria-hidden="true" className="h-5 w-5" />
                  Added to Cart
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
      </div>
    </main>
  );
}

function Detail({ label, value }) {
  return (
    <div className="grid grid-cols-[minmax(8rem,auto)_1fr] gap-3">
      <dt className="font-semibold text-slate-700">{label}</dt>
      <dd className="text-slate-600">{value}</dd>
    </div>
  );
}
