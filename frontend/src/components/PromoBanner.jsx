import { ArrowRight, Tag, Truck } from "lucide-react";
import { Link } from "react-router-dom";
import SafeImage from "./SafeImage";

export default function PromoBanner() {
  return (
    <section
      aria-label="Delivery and promotional offers"
      className="relative min-h-[150px] w-full overflow-hidden rounded-2xl bg-[#071a3a] shadow-[0_2px_8px_rgba(7,26,58,.08)] sm:min-h-[110px]"
    >
      <div
        className="absolute inset-y-0 right-0 w-[58%] bg-[#f7941d]"
        style={{ clipPath: "polygon(20% 0, 100% 0, 100% 100%, 0 100%)" }}
      />
      <SafeImage
        src="/images/promotions/promo-bg.png"
        alt="Hard hat beside bricks"
        width={520}
        height={220}
        className="absolute bottom-0 right-0 hidden h-full w-[38%] object-contain object-bottom sm:block"
        fallbackClassName="absolute bottom-0 right-0 hidden h-full w-[38%] sm:block"
      />
      <div className="relative z-10 mx-auto grid min-h-[150px] w-full max-w-screen-xl grid-cols-1 items-center gap-4 px-5 py-5 sm:min-h-[110px] sm:grid-cols-[1fr_1px_1fr_auto] sm:px-8">
        <div className="flex items-center gap-3">
          <Truck aria-hidden="true" className="h-9 w-9 shrink-0 text-white" />
          <div>
            <p className="text-lg font-bold text-white">Free Delivery</p>
            <p className="text-xs font-medium text-white/90">On orders over KSh 5,000</p>
          </div>
        </div>
        <div className="hidden h-14 w-px bg-white/40 sm:block" />
        <div className="flex items-center gap-3">
          <Tag aria-hidden="true" className="h-8 w-8 shrink-0 text-white" />
          <div>
            <p className="text-sm font-bold text-white">Special Offers</p>
            <p className="text-xs font-medium text-white/90">
              Up to <span className="text-2xl font-extrabold text-[#071a3a]">30%</span>{" "}
              <span className="font-bold uppercase text-[#071a3a]">OFF</span>
            </p>
          </div>
        </div>
        <Link
          to="/shop"
          className="flex w-fit items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-bold text-[#071a3a] transition-all hover:bg-[#071a3a] hover:text-white active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          Shop Now
          <ArrowRight aria-hidden="true" className="h-4 w-4 text-[#f7941d]" />
        </Link>
      </div>
    </section>
  );
}
