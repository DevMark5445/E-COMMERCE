import { products } from "./products";
import { housePaintProducts } from "./housePaintProducts";
import { plumbingToolsProducts } from "./plumbingTools";

export const catalogProducts = [...products, ...housePaintProducts, ...plumbingToolsProducts];
