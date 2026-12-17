import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import SafeImage from "../components/SafeImage";

function getPrice(product, packSize) {
  if (product.packSizes?.length > 1) {
    return product.packPrices?.[packSize] || "";
  }
  return product.price || "";
}

function parsePrice(price) {
  const amount = Number(String(price).replace(/[^\d.]/g, ""));
  return Number.isFinite(amount) ? amount : 0;
}

export default function Cart() {
  const { items, count, removeItem, updateQuantity } = useCart();
  const subtotal = items.reduce(
    (total, item) => total + parsePrice(getPrice(item.product, item.packSize)) * item.quantity,
    0,
  );

  return (
    <main className="min-h-screen bg-[#f4f6fa] px-4 py-8 pb-24 sm:px-6 md:pb-10 lg:px-8">
      <div className="mx-auto w-full max-w-screen-xl">
        <h1 className="text-3xl font-extrabold tracking-tight text-[#071a3a]">Your Cart</h1>
        {items.length === 0 ? (
          <div className="mt-8 rounded-xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
            <p className="font-semibold text-[#071a3a]">Your cart is empty.</p>
            <Link
              to="/shop"
              className="mt-4 inline-flex min-h-10 items-center rounded-md bg-[#071a3a] px-4 py-2 text-sm font-bold text-white hover:bg-[#f7941d] hover:text-[#071a3a] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f7941d]"
            >
              Browse products
            </Link>
          </div>
        ) : (
          <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_320px]">
            <section aria-label="Cart items" className="space-y-3">
              {items.map(({ key, product, packSize, quantity }) => (
                <article
                  key={key}
                  className="grid gap-4 rounded-xl border border-[#e5e9f0] bg-white p-4 shadow-[0_2px_8px_rgba(7,26,58,.08)] sm:grid-cols-[120px_1fr_auto]"
                >
                  <SafeImage
                    src={product.image}
                    alt={product.name}
                    width={160}
                    height={120}
                    className="h-24 w-full object-contain"
                    fallbackClassName="h-24 w-full rounded-lg"
                  />
                  <div>
                    <h2 className="font-bold text-[#071a3a]">{product.name}</h2>
                    {product.brandName && (
                      <p className="mt-1 text-xs font-semibold text-slate-600">{product.brandName}</p>
                    )}
                    {packSize && (
                      <p className="mt-1 text-sm text-slate-600">Pack size: {packSize}</p>
                    )}
                    {item.color && (
                      <p className="mt-1 text-sm text-slate-600">Paint color: {item.color}</p>
                    )}
                    {item.colorCode && (
                      <p className="mt-1 text-sm text-slate-600">Color code: {item.colorCode}</p>
                    )}
                    <p className="mt-2 font-bold text-[#d32f2f]">
                      {getPrice(product, packSize)}
                    </p>
                    {!product.stockStatus && (
                      <p className="mt-1 text-xs text-slate-600">Stock status not provided</p>
                    )}
                  </div>
                  <div className="flex items-center gap-2 sm:flex-col sm:items-end sm:justify-between">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        aria-label={`Decrease quantity of ${product.name}`}
                        onClick={() => updateQuantity(key, quantity - 1)}
                        className="grid h-9 w-9 place-items-center rounded-md border border-slate-300 font-bold text-[#071a3a] hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f7941d]"
                      >
                        −
                      </button>
                      <span aria-live="polite" className="min-w-6 text-center font-semibold">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        aria-label={`Increase quantity of ${product.name}`}
                        onClick={() => updateQuantity(key, quantity + 1)}
                        className="grid h-9 w-9 place-items-center rounded-md border border-slate-300 font-bold text-[#071a3a] hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f7941d]"
                      >
                        +
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeItem(key)}
                      className="text-sm font-semibold text-red-700 underline underline-offset-2 hover:text-red-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f7941d]"
                    >
                      Remove
                    </button>
                  </div>
                </article>
              ))}
            </section>

            <aside className="h-fit rounded-xl border border-[#e5e9f0] bg-white p-5 shadow-[0_2px_8px_rgba(7,26,58,.08)]">
              <h2 className="text-lg font-bold text-[#071a3a]">Order summary</h2>
              <p className="mt-4 flex justify-between text-sm text-slate-600">
                <span>Items</span>
                <span>{count}</span>
              </p>
              <p className="mt-3 flex justify-between border-t border-slate-200 pt-3 font-bold text-[#071a3a]">
                <span>Subtotal</span>
                <span>KSh {subtotal.toLocaleString("en-KE")}</span>
              </p>
              <p className="mt-3 text-xs text-slate-500">
                Delivery and final charges are confirmed at checkout.
              </p>
            </aside>
          </div>
        )}
      </div>
    </main>
  );
}
