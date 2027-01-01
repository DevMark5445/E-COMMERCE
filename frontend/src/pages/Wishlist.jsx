import { Link } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import { useWishlist } from "../context/WishlistContext";
import { getCatalogProducts } from "../data/catalog";

export default function Wishlist() {
  const { ids } = useWishlist();
  const products = getCatalogProducts().filter((product) => ids.includes(product.id));

  return (
    <main className="min-h-screen bg-[#f4f6fa] px-4 py-8 pb-24 sm:px-6">
      <div className="mx-auto max-w-screen-xl">
        <h1 className="text-3xl font-extrabold text-[#071a3a]">Your Wishlist</h1>
        {products.length === 0 ? (
          <div className="mt-8 rounded-xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
            <p className="font-semibold text-slate-700">Your wishlist is empty.</p>
            <Link to="/shop" className="mt-4 inline-flex min-h-10 items-center rounded-md bg-[#071a3a] px-4 py-2 text-sm font-bold text-white">Browse products</Link>
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-2 gap-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
            {products.map((product) => <ProductCard key={product.id} product={product} />)}
          </div>
        )}
      </div>
    </main>
  );
}
