import { Flame } from "lucide-react";
import HeroBanner from "../components/HeroBanner";
import SectionHeader from "../components/SectionHeader";
import ProductCard from "../components/ProductCard";
import PromoBanner from "../components/PromoBanner";
import Footer from "../components/Footer";
import { products } from "../data/products";

export default function Home() {
  return (
    <>
      <main className="min-h-screen bg-[#f4f6fa] pb-24 md:pb-0">
        <div className="flex w-full flex-col gap-6">
          <HeroBanner />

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