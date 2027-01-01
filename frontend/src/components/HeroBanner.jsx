import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { heroSlides } from "../data/heroSlides";
import SafeImage from "./SafeImage";

export default function HeroBanner() {
  const slide = heroSlides[0];

  return (
    <section aria-label="Featured offers" className="relative mx-3 h-[300px] w-[calc(100%-1.5rem)] overflow-hidden rounded-xl bg-white shadow-[0_8px_24px_rgba(7,26,58,.18)] sm:mx-0 sm:h-[340px] sm:w-full lg:h-[380px]">
      <SafeImage
        src="/images/hero/pic1.jpg"
        alt="Paint, drill, hard hat and cement products at a construction site"
        width={768}
        height={785}
        className="absolute inset-y-0 left-[38%] h-full w-[62%] object-cover object-[center_58%]"
        fallbackClassName="absolute inset-y-0 left-[38%] h-full w-[62%]"
      />
      <div
        className="absolute inset-0 bg-white"
        style={{ clipPath: "polygon(0 0, 68% 0, 48% 100%, 0 100%)" }}
      />
      <div className="relative z-10 flex h-full max-w-[62%] flex-col justify-center px-5 py-6 sm:px-8 lg:px-12">
        <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-[#f7941d] sm:text-sm">
          {slide.eyebrow}
        </p>
        <h1 className="text-3xl font-extrabold leading-[1.05] text-[#071a3a] sm:text-5xl lg:text-6xl">
          {slide.title}
          <span className="block text-[#f7941d]">{slide.accent}</span>
        </h1>
        <p className="mt-3 max-w-xl text-sm font-medium leading-6 text-[#071a3a]/90 sm:text-lg">
          {slide.description}
        </p>
        <Link
          to="/shop"
          className="mt-5 flex w-fit items-center gap-2 rounded-full bg-[#f7941d] px-5 py-2.5 text-sm font-bold text-[#071a3a] transition-all hover:bg-white active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          Shop Now
          <ArrowRight aria-hidden="true" className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}
