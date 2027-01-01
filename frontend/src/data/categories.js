import { housePaintBrands } from "./housePaints";
import { completeCategoryDefinitions } from "./completeCatalog";

const customCategoryRecords =
  typeof window !== "undefined"
    ? JSON.parse(window.localStorage.getItem("nguyas-custom-categories") || "[]")
    : [];

export const categories = [
  {
    id: "paints",
    name: "House Paints",
    image: "/images/categories/category_paints.jpg",
    subcategories: housePaintBrands,
  },
  ...completeCategoryDefinitions.map((category) => ({
    id: category.id,
    name: category.name,
    image: category.image,
    subcategories: [...new Set(category.products.map(([, subcategory]) => subcategory))]
      .map((name) => ({
        id: name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""),
        name,
      })),
  })),
  ...(Array.isArray(customCategoryRecords)
    ? customCategoryRecords.map((category) => ({
        id: category.id,
        name: category.name,
        image: "/images/categories/category_power_tools.jpg",
        subcategories: [],
      }))
    : []),
]
