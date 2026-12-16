import { Flame, LayoutGrid } from "lucide-react";
import HeroCarousel from "../components/HeroCarousel";
import SectionHeader from "../components/SectionHeader";
import CategoryCard from "../components/CategoryCard";
import ProductCard from "../components/ProductCard";
import PromoBanner from "../components/PromoBanner";
import Footer from "../components/Footer";
import { categories } from "../data/categories";
import { products } from "../data/products";

export default function Home() {
  return (
    <>
      <main className="min-h-screen bg-[#f4f6fa] pb-24 md:pb-0">
        <div className="flex w-full flex-col gap-6">
          <HeroCarousel />

          <section aria-labelledby="categories-heading" className="mx-auto w-full max-w-screen-xl px-4 sm:px-6 lg:px-8">
            <SectionHeader
              icon={LayoutGrid}
              title="Shop by Category"
              to="/shop"
              headingId="categories-heading"
            />
            <ul
              aria-label="Shop categories"
              className="flex w-full snap-x snap-mandatory divide-x divide-slate-300 overflow-x-auto overscroll-x-contain scroll-smooth px-1 pb-2"
            >
              {categories.map((category) => (
                <li key={category.id} className="shrink-0 snap-start">
                  <CategoryCard category={category} />
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="trending-heading" className="mx-auto w-full max-w-screen-xl px-4 sm:px-6 lg:px-8">
            <SectionHeader
              icon={Flame}
              title="Trending Products"
              to="/shop"
              headingId="trending-heading"
            />
            <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-5">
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