import { useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import { heroSlides } from "../data/heroSlides";
import SafeImage from "./SafeImage";

export default function HeroCarousel() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const touchStart = useRef(null);

  const show = (index) => setActive((index + heroSlides.length) % heroSlides.length);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotionPreference = () => setReducedMotion(mediaQuery.matches);

    mediaQuery.addEventListener("change", updateMotionPreference);
    return () => mediaQuery.removeEventListener("change", updateMotionPreference);
  }, []);

  useEffect(() => {
    if (paused || reducedMotion) return undefined;
    const timer = window.setInterval(() => show(active + 1), 5000);
    return () => window.clearInterval(timer);
  }, [active, paused, reducedMotion]);

  function handleKeyDown(event) {
    if (event.key === "ArrowLeft") show(active - 1);
    if (event.key === "ArrowRight") show(active + 1);
  }

  function handleTouchEnd(event) {
    if (touchStart.current === null) return;
    const distance = touchStart.current - event.changedTouches[0].clientX;
    if (Math.abs(distance) > 45) show(active + (distance > 0 ? 1 : -1));
    touchStart.current = null;
  }

  return (
    <section
      aria-label="Featured offers"
      aria-roledescription="carousel"
      tabIndex="0"
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onTouchStart={(event) => {
        touchStart.current = event.touches[0].clientX;
      }}
      onTouchEnd={handleTouchEnd}
      className="relative h-[300px] w-full overflow-hidden bg-white shadow-[0_8px_24px_rgba(7,26,58,.18)] outline-none focus-visible:ring-2 focus-visible:ring-[#f7941d] sm:h-[340px] lg:h-[380px]"
    >
      <div
        className="flex h-full transition-transform duration-500 ease-in-out motion-reduce:transition-none"
        style={{ transform: `translateX(-${active * 100}%)` }}
      >
        {heroSlides.map((slide, index) => (
          <article
            key={slide.id}
            aria-hidden={index !== active}
            className="relative h-full w-full shrink-0"
          >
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
          </article>
        ))}
      </div>

      <button
        type="button"
        aria-label="Previous slide"
        onClick={() => show(active - 1)}
        className="absolute left-3 top-1/2 z-20 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-[#071a3a] shadow-md transition hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f7941d]"
      >
        <ChevronLeft aria-hidden="true" className="h-6 w-6" />
      </button>
      <button
        type="button"
        aria-label="Next slide"
        onClick={() => show(active + 1)}
        className="absolute right-3 top-1/2 z-20 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-[#071a3a] shadow-md transition hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f7941d]"
      >
        <ChevronRight aria-hidden="true" className="h-6 w-6" />
      </button>

      <div className="absolute bottom-4 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2">
        {heroSlides.map((slide, index) => (
          <button
            key={slide.id}
            type="button"
            aria-label={`Go to slide ${index + 1}`}
            aria-current={index === active}
            onClick={() => show(index)}
            className={`h-2 rounded-full transition-all ${
              index === active ? "w-8 bg-[#f7941d]" : "w-2 bg-white/70"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
