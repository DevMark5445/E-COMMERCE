import { useEffect, useState } from "react";
import { Check, Heart, MapPin, RotateCcw, ShieldCheck, ShoppingCart, Store, Truck } from "lucide-react";
import { Link, useNavigate, useParams } from "react-router-dom";
import SafeImage from "../components/SafeImage";
import { useCart } from "../context/CartContext";
import { getCatalogProducts } from "../data/catalog";
import { useWishlist } from "../context/WishlistContext";
import ProductCard from "../components/ProductCard";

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
  const navigate = useNavigate();
  const catalogProducts = getCatalogProducts();
  const product = catalogProducts.find((item) => item.id === productId);
  const { addItem } = useCart();
  const { ids: wishlistIds, toggle: toggleWishlist } = useWishlist();
  const [quantity, setQuantity] = useState(1);
  const [zoomed, setZoomed] = useState(false);
  const packSizes = product?.packSizes || (product?.packSize ? [product.packSize] : []);
  const [selectedPackSize, setSelectedPackSize] = useState(packSizes[0] || "");
  const [selectedColor, setSelectedColor] = useState("");
  const [customColor, setCustomColor] = useState("");
  const [added, setAdded] = useState(false);
  const [selectedCounty, setSelectedCounty] = useState("");
  const [selectedArea, setSelectedArea] = useState("");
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

  useEffect(() => {
    if (!product) return;
    try {
      const stored = JSON.parse(window.localStorage.getItem("nguyas-recently-viewed") || "[]");
      const next = [product.id, ...stored.filter((id) => id !== product.id)].slice(0, 8);
      window.localStorage.setItem("nguyas-recently-viewed", JSON.stringify(next));
    } catch {
      window.localStorage.setItem("nguyas-recently-viewed", JSON.stringify([product.id]));
    }
  }, [product]);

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
      quantity,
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

        <article className="mt-5 block rounded-xl border border-[#e5e9f0] bg-white p-3 shadow-[0_2px_8px_rgba(7,26,58,.08)] sm:p-4 md:grid md:grid-cols-[minmax(0,1.8fr)_minmax(180px,.7fr)] md:gap-4 md:p-8 lg:grid-cols-[minmax(0,1fr)_320px]">
          <div className="block md:grid md:grid-cols-[minmax(280px,.85fr)_minmax(0,1.15fr)] md:gap-4">
            <button type="button" onClick={() => setZoomed(true)} aria-label="Zoom product image" className="h-fit rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f7941d]">
              <SafeImage
                src={product.image}
                alt={product.name}
                width={600}
                height={480}
                className="h-64 w-full cursor-zoom-in object-contain sm:h-72 md:h-72"
                fallbackClassName="h-64 w-full rounded-lg sm:h-72 md:h-72"
              />
            </button>

            <div className="min-w-0">
            {product.setupRequired && (
              <p className="inline-flex rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-900">
                Product setup required
              </p>
            )}
            <h1 className="mt-4 text-lg font-extrabold leading-6 text-[#071a3a] sm:mt-3 sm:text-xl sm:leading-7 md:text-2xl lg:text-3xl">
              {product.name}
            </h1>
            <p className="mt-2 text-xs leading-5 text-slate-600 sm:text-sm">
              {product.description || "Product details should be confirmed with the seller before purchase."}
            </p>
            {Number(product.rating) > 0 && (
              <p className="mt-2 text-xs font-bold text-amber-700 sm:text-sm">
                ★ {Number(product.rating).toFixed(1)} ({product.reviews || 0} reviews)
              </p>
            )}
            <dl className="mt-3 space-y-2 text-xs sm:mt-5 sm:space-y-3 sm:text-sm">
              <Detail label="Company / brand" value={product.brandName || "Not provided"} />
              <Detail label="Paint category" value={product.paintTypeName || "Not provided"} />
              <Detail label="Suitable surface" value={product.surface || "Not provided"} />
              <Detail label="Finish" value={product.finish || "Not provided"} />
              <Detail
                label="Available pack sizes"
                value={packSizes.length ? packSizes.join(", ") : "Not provided"}
              />
              <Detail label="Price" value={selectedPrice || "Not provided"} />
              <Detail label="Stock status" value={product.stockStatus || "Not provided"} />
            </dl>
            {product.specifications?.length > 0 && (
              <section className="mt-3 rounded-lg border border-slate-200 p-2 sm:mt-5 sm:p-3" aria-label="Product specifications">
                <h2 className="text-xs font-extrabold text-[#071a3a] sm:text-sm">Specifications</h2>
                <dl className="mt-2 space-y-1 text-[9px] sm:text-xs">
                  {product.specifications.map((specification) => (
                    <Detail
                      key={`${specification.label}-${specification.value}`}
                      label={specification.label}
                      value={specification.value}
                    />
                  ))}
                </dl>
              </section>
            )}

            {product.setupRequired && (
              <p className="mt-5 rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900">
                Add verified price, pack size, stock, and product image information before this
                product can be purchased.
              </p>
            )}

            {packSizes.length > 1 && (
              <label className="mt-3 block text-xs font-semibold text-[#071a3a] sm:mt-5 sm:text-sm">
                Pack size
                <select
                  value={selectedPackSize}
                  onChange={(event) => setSelectedPackSize(event.target.value)}
                  className="mt-1 min-h-10 w-full rounded-md border border-slate-300 bg-white px-2 text-xs text-[#071a3a] focus:border-[#f7941d] focus:outline-none focus:ring-2 focus:ring-[#f7941d]/40 sm:min-h-11 sm:px-3 sm:text-sm"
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
              <fieldset className="mt-3 sm:mt-5">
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

            <p className="mt-3 text-base font-extrabold text-[#d32f2f] sm:mt-5 sm:text-2xl">
              {selectedPrice || "Price not provided"}
            </p>
            <div className="mt-3 flex items-center gap-2">
              <span className="text-xs font-bold text-slate-700">Quantity</span>
              <button type="button" onClick={() => setQuantity((value) => Math.max(1, value - 1))} className="grid h-9 w-9 place-items-center rounded-md border border-slate-300 font-bold">−</button>
              <span className="min-w-6 text-center text-sm font-bold">{quantity}</span>
              <button type="button" onClick={() => setQuantity((value) => value + 1)} className="grid h-9 w-9 place-items-center rounded-md border border-slate-300 font-bold">+</button>
            </div>
            <button
              type="button"
              onClick={() => toggleWishlist(product.id)}
              className={`mt-2 flex min-h-9 w-full items-center justify-center gap-2 rounded-md border text-xs font-bold ${wishlistIds.includes(product.id) ? "border-red-300 bg-red-50 text-red-700" : "border-slate-300 text-[#071a3a]"}`}
            >
              <Heart aria-hidden="true" className="h-4 w-4" fill={wishlistIds.includes(product.id) ? "currentColor" : "none"} />
              {wishlistIds.includes(product.id) ? "Saved to Wishlist" : "Add to Wishlist"}
            </button>
            <button
              type="button"
              onClick={handleAdd}
              disabled={!canAddToCart}
              className="mt-3 hidden min-h-10 w-full items-center justify-center gap-1.5 rounded-md bg-[#071a3a] px-2 py-2 text-xs font-bold text-white transition-colors hover:bg-[#f7941d] hover:text-[#071a3a] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f7941d] disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-600 sm:mt-4 sm:min-h-11 sm:px-4 sm:py-3 sm:text-sm md:flex"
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
            <button
              type="button"
              onClick={() => {
                if (!canAddToCart) return;
                handleAdd();
                navigate("/cart");
              }}
              disabled={!canAddToCart}
              className="mt-2 hidden min-h-10 w-full rounded-md border border-[#f7941d] bg-[#fff7ed] px-2 py-2 text-xs font-bold text-[#071a3a] hover:bg-[#f7941d] disabled:cursor-not-allowed disabled:opacity-50 sm:min-h-11 sm:text-sm md:block"
            >
              Buy Now
            </button>
            </div>
          </div>
          <DeliverySidebar
            selectedCounty={selectedCounty}
            selectedArea={selectedArea}
            onCountyChange={(county) => {
              setSelectedCounty(county);
              setSelectedArea("");
            }}
            onAreaChange={setSelectedArea}
          />
        </article>
        <div className="fixed inset-x-0 bottom-0 z-[90] grid grid-cols-[1fr_1fr] gap-2 border-t border-slate-200 bg-white p-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] shadow-[0_-6px_20px_rgba(7,26,58,.12)] md:hidden">
          <button
            type="button"
            onClick={handleAdd}
            disabled={!canAddToCart}
            className="min-h-12 rounded-lg border border-[#071a3a] bg-white px-3 text-sm font-extrabold text-[#071a3a] disabled:cursor-not-allowed disabled:border-slate-300 disabled:text-slate-400"
          >
            {added ? "Added" : "Add to Cart"}
          </button>
          <button
            type="button"
            onClick={() => {
              if (!canAddToCart) return;
              handleAdd();
              navigate("/cart");
            }}
            disabled={!canAddToCart}
            className="min-h-12 rounded-lg bg-[#071a3a] px-3 text-sm font-extrabold text-white disabled:cursor-not-allowed disabled:bg-slate-300"
          >
            Buy Now
          </button>
        </div>
        {zoomed && (
          <div role="dialog" aria-modal="true" aria-label="Product image zoom" onClick={() => setZoomed(false)} className="fixed inset-0 z-[200] grid place-items-center bg-black/75 p-6">
            <button type="button" aria-label="Close zoom" className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-white text-xl font-bold">×</button>
            <img src={product.image} alt={product.name} className="max-h-[85vh] max-w-[90vw] object-contain" />
          </div>
        )}
        <RelatedProducts product={product} catalogProducts={catalogProducts} />
      </div>
    </main>
  );
}

function Detail({ label, value }) {
  return (
    <div className="grid grid-cols-1 gap-0 sm:grid-cols-[minmax(8rem,auto)_1fr] sm:gap-3">
      <dt className="truncate font-semibold text-slate-700 sm:whitespace-normal">{label}</dt>
      <dd className="line-clamp-2 text-slate-600">{value}</dd>
    </div>
  );
}

function RelatedProducts({ product, catalogProducts }) {
  let recentlyViewedIds = [];
  try {
    recentlyViewedIds = JSON.parse(window.localStorage.getItem("nguyas-recently-viewed") || "[]");
  } catch {
    recentlyViewedIds = [];
  }

  const related = catalogProducts
    .filter((item) => item.id !== product.id && item.category === product.category)
    .slice(0, 5);
  const recentlyViewed = catalogProducts
    .filter((item) => item.id !== product.id && recentlyViewedIds.includes(item.id))
    .slice(0, 5);

  return (
    <>
      {related.length > 0 && (
        <section className="mt-8">
          <h2 className="text-xl font-extrabold text-[#071a3a]">Related products</h2>
          <div className="mt-4 grid grid-cols-2 gap-2 md:grid-cols-3 lg:grid-cols-5">
            {related.map((item) => <ProductCard key={item.id} product={item} />)}
          </div>
        </section>
      )}
      {recentlyViewed.length > 0 && (
        <section className="mt-8">
          <h2 className="text-xl font-extrabold text-[#071a3a]">Recently viewed</h2>
          <div className="mt-4 grid grid-cols-2 gap-2 md:grid-cols-3 lg:grid-cols-5">
            {recentlyViewed.map((item) => <ProductCard key={item.id} product={item} />)}
          </div>
        </section>
      )}
    </>
  );
}

const counties = [
  "Baringo", "Bomet", "Bungoma", "Busia", "Elgeyo-Marakwet", "Embu", "Garissa",
  "Homa Bay", "Isiolo", "Kajiado", "Kakamega", "Kericho", "Kiambu", "Kilifi",
  "Kirinyaga", "Kisii", "Kisumu", "Kitui", "Kwale", "Laikipia", "Lamu",
  "Machakos", "Makueni", "Marsabit", "Meru", "Migori", "Mombasa", "Murang'a",
  "Nairobi", "Nakuru", "Nandi", "Narok", "Nyamira", "Nyandarua", "Nyeri",
  "Samburu", "Siaya", "Taita-Taveta", "Tana River", "Tharaka-Nithi",
  "Trans-Nzoia", "Turkana", "Uasin Gishu", "Vihiga", "Wajir", "West Pokot",
];

const nairobiAreas = [
  "A.S.K. Showground / Wang'ye", "Adams Arcade / Dagoretti Corner", "Bahati / Marish / Viwandani",
  "Buruburu / Hamza / Harambee", "CBD - GPO / City Market / Nation Centre",
  "CBD - KICC / Parliament / Kencom", "CBD - Luthuli / Afya Centre / River Road",
  "Dagoretti South - Ngand'o / Riruta", "Dam Estate / Wilson / Uhuru Gardens",
  "Embakasi - Fedha / Tasia", "Embakasi East - Donholm / Greenfields / Kayole",
  "Embakasi East - Pipeline / Transami / Airport North Road", "Embakasi South - Mombasa Road / Sameer",
  "Gigiri / Village Market / UN", "Githurai 44 / Zimmerman", "GSU / Mihango / Utawala",
  "Hurlingham / DOD / Yaya Centre", "Imara Daima / AA / Maziwa", "Karen",
  "Kasarani / Clay City / Mwiki", "Kileleshwa / Riverside", "Kilimani",
  "Langata - Madaraka / T-Mall / Strathmore", "Lavington / Valley Arcade", "Madaraka / T-Mall / Strathmore",
  "Muthaiga / CID / Karura", "Nairobi West / South C / Bellevue", "Nyayo Estate / Embakasi",
  "Parklands / Highridge / Limuru Road", "Roysambu / Lumumba Drive / TRM",
  "Runda / Rosslyn", "Spring Valley / Kyuna", "Upperhill / Community / KNH",
  "Westlands - Central", "Westlands - Highridge / Parklands",
];

function DeliverySidebar({
  selectedCounty,
  selectedArea,
  onCountyChange,
  onAreaChange,
}) {
  return (
    <aside className="h-fit divide-y divide-slate-200 rounded-lg border border-slate-200 bg-white lg:sticky lg:top-28">
      <section className="p-1.5 sm:p-3">
        <h2 className="flex items-center gap-1 text-[9px] font-extrabold leading-3 text-[#071a3a] sm:text-sm sm:leading-normal">
          <Truck aria-hidden="true" className="h-3 w-3 shrink-0 text-[#f7941d] sm:h-5 sm:w-5" />
          Delivery &amp; Returns
        </h2>

        <div className="mt-2 sm:mt-4">
          <p className="flex items-center gap-1 text-[8px] font-bold leading-3 text-[#071a3a] sm:text-sm sm:leading-normal">
            <MapPin aria-hidden="true" className="h-3 w-3 shrink-0 text-[#f7941d] sm:h-4 sm:w-4" />
            Express delivery
          </p>
        </div>

        <div className="mt-2 sm:mt-4">
          <p className="text-[8px] font-bold text-[#071a3a] sm:text-sm">Choose location</p>
          <label className="mt-1 block text-[8px] font-semibold text-slate-700 sm:text-xs">
            County
            <select
              value={selectedCounty}
              onChange={(event) => onCountyChange(event.target.value)}
              className="mt-1 min-h-8 w-full rounded-md border border-slate-300 bg-white px-1 text-[8px] text-[#071a3a] focus:border-[#f7941d] focus:outline-none focus:ring-1 focus:ring-[#f7941d]/40 sm:min-h-11 sm:px-3 sm:text-sm"
            >
              <option value="">Please select</option>
              {counties.map((county) => (
                <option key={county} value={county}>{county}</option>
              ))}
            </select>
          </label>

          {selectedCounty === "Nairobi" ? (
            <label className="mt-1.5 block text-[8px] font-semibold text-slate-700 sm:mt-3 sm:text-xs">
              City / area
              <select
                value={selectedArea}
                onChange={(event) => onAreaChange(event.target.value)}
                className="mt-1 min-h-8 w-full rounded-md border border-slate-300 bg-white px-1 text-[8px] text-[#071a3a] focus:border-[#f7941d] focus:outline-none sm:min-h-11 sm:px-3 sm:text-sm"
              >
                <option value="">Select your city / area</option>
                {nairobiAreas.map((area) => (
                  <option key={area} value={area}>{area}</option>
                ))}
              </select>
            </label>
          ) : selectedCounty ? (
            <label className="mt-1.5 block text-[8px] font-semibold text-slate-700 sm:mt-3 sm:text-xs">
              City / area
              <input
                type="text"
                value={selectedArea}
                onChange={(event) => onAreaChange(event.target.value)}
                placeholder="City / area"
                className="mt-1 min-h-8 w-full rounded-md border border-slate-300 px-1 text-[8px] text-[#071a3a] focus:border-[#f7941d] focus:outline-none sm:min-h-11 sm:px-3 sm:text-sm"
              />
            </label>
          ) : null}
        </div>

        <div className="mt-2 border-t border-slate-200 pt-2 sm:mt-5 sm:pt-4">
          <h3 className="text-[8px] font-bold text-[#071a3a] sm:text-sm">Pickup Station</h3>
          <p className="mt-1 text-[8px] font-bold leading-3 text-[#d32f2f] sm:text-sm sm:leading-normal">Fee: KSh 79</p>
          <p className="mt-1 text-[7px] leading-3 text-slate-600 sm:text-xs sm:leading-5">
            02–04 Jan
          </p>
        </div>

        <div className="mt-2 border-t border-slate-200 pt-2 sm:mt-4 sm:pt-4">
          <h3 className="text-[8px] font-bold text-[#071a3a] sm:text-sm">Door Delivery</h3>
          <p className="mt-1 text-[8px] font-bold leading-3 text-[#d32f2f] sm:text-sm sm:leading-normal">Fee: KSh 160</p>
          <p className="mt-1 text-[7px] leading-3 text-slate-600 sm:text-xs sm:leading-5">
            02–04 Jan
          </p>
        </div>

        <div className="mt-2 border-t border-slate-200 pt-2 sm:mt-4 sm:pt-4">
          <h3 className="flex items-center gap-1 text-[8px] font-bold leading-3 text-[#071a3a] sm:text-sm sm:leading-normal">
            <RotateCcw aria-hidden="true" className="h-3 w-3 text-[#f7941d] sm:h-4 sm:w-4" />
            Return Policy
          </h3>
          <p className="mt-1 text-[7px] leading-3 text-slate-600 sm:text-xs sm:leading-5">Easy return</p>
        </div>
      </section>

      <section className="p-1.5 sm:p-4">
        <h2 className="flex items-center gap-1 text-[8px] font-extrabold text-[#071a3a] sm:text-base">
          <Store aria-hidden="true" className="h-3 w-3 text-[#f7941d] sm:h-5 sm:w-5" />
          Seller
        </h2>
        <p className="mt-1 text-[8px] font-bold leading-3 text-[#071a3a] sm:mt-3 sm:text-base sm:leading-normal">NGUYA'S Hardware</p>
        <p className="mt-1 flex items-center gap-1 text-[7px] font-semibold leading-3 text-[#16a34a] sm:mt-2 sm:text-sm sm:leading-normal">
          <ShieldCheck aria-hidden="true" className="h-3 w-3 shrink-0 sm:h-5 sm:w-5" />
          100%
        </p>
      </section>
    </aside>
  );
}
