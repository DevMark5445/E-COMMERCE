import { Link } from "react-router-dom";
import SafeImage from "./SafeImage";

export default function CategoryCard({ category }) {
  return (
    <Link
      to={`/shop/${encodeURIComponent(category.id)}`}
      className="group flex min-w-[132px] snap-start flex-col items-center rounded-xl border border-[#e5e9f0] bg-white p-3 text-center shadow-[0_2px_8px_rgba(7,26,58,.08)] transition-all duration-200 hover:-translate-y-1 hover:border-[#f7941d] hover:bg-[#fffaf3] hover:shadow-[0_12px_24px_rgba(7,26,58,.16)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f7941d] motion-reduce:transition-none lg:min-w-0"
    >
      <SafeImage
        src={category.image}
        alt={category.name}
        width={180}
        height={120}
        className="h-[92px] w-full object-contain transition-transform duration-200 group-hover:scale-105"
        fallbackClassName="h-[92px] w-full rounded-lg"
      />
      <span className="mt-2 line-clamp-2 text-sm font-semibold leading-5 text-[#071a3a] group-hover:text-[#9a3412] group-hover:underline group-hover:underline-offset-4">
        {category.name}
      </span>
    </Link>
  );
}
