import { products } from "./products";
import { housePaintProducts } from "./housePaintProducts";
import { plumbingToolsProducts } from "./plumbingTools";
import { completeCatalogProducts } from "./completeCatalog";

export const baseCatalogProducts = [
  ...products,
  ...housePaintProducts,
  ...plumbingToolsProducts,
  ...completeCatalogProducts,
];

export const catalogProducts = baseCatalogProducts;

export function getCatalogProducts() {
  if (typeof window === "undefined") return baseCatalogProducts;
  try {
    const stored = JSON.parse(window.localStorage.getItem("nguyas-products") || "[]");
    const deleted = JSON.parse(window.localStorage.getItem("nguyas-deleted-products") || "[]");
    const records = Array.isArray(stored) ? stored : [];
    const deletedIds = new Set(Array.isArray(deleted) ? deleted : []);
    const byId = new Map(records.map((product) => [product.id, product]));
    const merged = baseCatalogProducts
      .filter((product) => !deletedIds.has(product.id))
      .map((product) => byId.has(product.id) ? byId.get(product.id) : product);
    const custom = records.filter((product) => !baseCatalogProducts.some((item) => item.id === product.id));
    return [...merged, ...custom];
  } catch {
    return baseCatalogProducts;
  }
}
