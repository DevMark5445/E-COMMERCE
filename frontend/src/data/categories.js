import { plumbingToolSubcategories } from "./plumbingTools";
import { housePaintBrands } from "./housePaints";

export const categories = [
  {
    id: "paints",
    name: "House Paints",
    image: "/images/categories/category_paints.jpg",
    subcategories: housePaintBrands,
  },
  {
    id: "cement",
    name: "Cement & Building Materials",
    image: "/images/categories/category_cement.jpg",
  },
  {
    id: "power-tools",
    name: "Power Tools",
    image: "/images/categories/category_power_tools.jpg",
  },
  {
    id: "plumbing",
    name: "Plumbing Equipment",
    image: "/images/categories/category_plumbing.jpg",
  },
  {
    id: "plumbing-tools",
    name: "Plumbing Tools",
    image: "/images/categories/category_plumbing.jpg",
    subcategories: plumbingToolSubcategories.map(({ id, name }) => ({ id, name })),
  },
  {
    id: "electrical",
    name: "Electrical Supplies",
    image: "/images/categories/category_electrical.jpg",
  },
  {
    id: "roofing",
    name: "Roofing Materials",
    image: "/images/categories/category_roofing.jpg",
  },
  {
    id: "safety",
    name: "Safety Equipment",
    image: "/images/categories/category_safety.jpg",
  },
]
