import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function SectionHeader({ icon: Icon, title, to = "/shop", headingId }) {
  return (
    <div className="mb-4 flex items-center justify-between gap-4">
      <h2 id={headingId} className="flex items-center gap-2 text-xl font-bold text-[#071a3a]">
        {Icon && <Icon aria-hidden="true" className="h-6 w-6 text-[#f7941d]" />}
        {title}
      </h2>
      <Link
        to={to}
        className="flex shrink-0 items-center gap-1 text-sm font-semibold text-[#f7941d] transition-colors hover:text-[#d97808] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f7941d]"
      >
        See All
        <ArrowRight aria-hidden="true" className="h-4 w-4" />
      </Link>
    </div>
  );
}
