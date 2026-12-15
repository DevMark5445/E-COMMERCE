import { Link } from "react-router-dom";
import SafeImage from "./SafeImage";

export default function CategoryCard({ category }) {
  return (
    <Link
      to={`/shop?category=${encodeURIComponent(category.id)}`}
      className="group flex min-w-[132px] snap-start flex-col items-center rounded-xl border border-[#e5e9f0] bg-white p-3 text-center shadow-[0_2px_8px_rgba(7,26,58,.08)] transition-all duration-200 hover:-translate-y-1 hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f7941d] lg:min-w-0"
    >
      <SafeImage
        src={category.image}
        alt={category.name}
        width={180}
        height={120}
        className="h-[92px] w-full object-contain transition-transform duration-200 group-hover:scale-105"
        fallbackClassName="h-[92px] w-full rounded-lg"
      />
      <span className="mt-2 line-clamp-2 text-sm font-semibold leading-5 text-[#071a3a]">
        {category.name}
      </span>
    </Link>
  );
}
