import { Link } from "react-router-dom";

export default function CategoryCard({ category }) {
  return (
    <Link
      to={`/shop/${encodeURIComponent(category.id)}`}
      className="inline-flex min-h-11 shrink-0 snap-start items-center whitespace-nowrap px-4 py-2 text-sm font-semibold text-[#071a3a] transition-colors hover:text-[#9a3412] hover:underline hover:underline-offset-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f7941d]"
    >
      {category.name}
    </Link>
  );
}
