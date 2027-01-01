import { Flame } from "lucide-react";
import { Link } from "react-router-dom";
import HeroBanner from "../components/HeroBanner";
import SectionHeader from "../components/SectionHeader";
import ProductCard from "../components/ProductCard";
import PromoBanner from "../components/PromoBanner";
import Footer from "../components/Footer";
import { products } from "../data/products";
import { categories } from "../data/categories";
import { getCatalogProducts } from "../data/catalog";

export default function Home() {
  const catalogProducts = getCatalogProducts();
  return (
    <>
      <main className="min-h-screen bg-[#f4f6fa] pb-24 md:pb-0">
        <div className="flex w-full flex-col gap-6">
          <HeroBanner />

          <section aria-labelledby="categories-heading" className="mx-auto w-full max-w-screen-xl px-4 sm:px-6 lg:px-8">
            <SectionHeader
              title="Shop by Category"
              to="/shop"
              headingId="categories-heading"
            />
            <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
              {categories.filter((category) => category.id !== "paints").map((category) => {
                const count = catalogProducts.filter((product) => product.category === category.id).length;
                return (
                  <Link
                    key={category.id}
                    to={`/shop/${category.id}`}
                    className="group overflow-hidden rounded-xl border border-slate-200 bg-white shadow-[0_2px_8px_rgba(7,26,58,.08)] transition hover:-translate-y-1 hover:border-[#f7941d]"
                  >
                    <img
                      src={category.image}
                      alt=""
                      loading="lazy"
                      className="h-28 w-full object-cover transition-transform group-hover:scale-105"
                    />
                    <div className="p-3">
                      <h3 className="text-sm font-extrabold text-[#071a3a]">{category.name}</h3>
                      <p className="mt-1 text-xs font-semibold text-slate-500">{count} products</p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>

          <section aria-labelledby="trending-heading" className="mx-auto w-full max-w-screen-xl px-4 sm:px-6 lg:px-8">
            <SectionHeader
              icon={Flame}
              title="Trending Products"
              to="/shop"
              headingId="trending-heading"
            />
            <div className="grid grid-cols-2 gap-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </section>

          <div className="mx-auto mb-8 w-full max-w-screen-xl px-4 sm:px-6 lg:px-8">
            <PromoBanner />
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}