import { useMemo, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import { categories } from "../data/categories";
import { getCatalogProducts } from "../data/catalog";

export default function Shop() {
  const { categoryId = "", subcategoryId = "", typeId = "" } = useParams();
  const [searchParams] = useSearchParams();
  const [brand, setBrand] = useState("");
  const [sort, setSort] = useState("featured");
  const [maxPrice, setMaxPrice] = useState("");
  const selectedCategory = categoryId || searchParams.get("category") || "";
  const searchQuery = searchParams.get("search") || "";
  const search = searchQuery.trim().toLowerCase();
  const category = categories.find((item) => item.id === selectedCategory);
  const subcategory = category?.subcategories?.find((item) => item.id === subcategoryId);
  const type = subcategory?.subcategories?.find((item) => item.id === typeId);
  const matchingCategories = categories.filter(
    (item) =>
      item.name.toLowerCase().includes(search) ||
      item.subcategories?.some(
        (child) =>
          child.name.toLowerCase().includes(search) ||
          child.subcategories?.some((paintType) => paintType.name.toLowerCase().includes(search)),
      ),
  );
  const matchingSubcategories = categories.flatMap((item) =>
    (item.subcategories || [])
      .filter((child) => child.name.toLowerCase().includes(search))
      .map((child) => ({ category: item, subcategory: child })),
  );
  const matchingTypes = categories.flatMap((item) =>
    (item.subcategories || []).flatMap((child) =>
      (child.subcategories || [])
        .filter((paintType) => paintType.name.toLowerCase().includes(search))
        .map((paintType) => ({ category: item, subcategory: child, type: paintType })),
    ),
  );

  const catalogProducts = getCatalogProducts();
  const brands = useMemo(
    () =>
      [...new Set(catalogProducts
        .filter((product) => !selectedCategory || product.category === selectedCategory)
        .map((product) => product.brandName)
        .filter(Boolean))]
        .sort(),
    [selectedCategory],
  );
  const filteredProducts = useMemo(
    () => {
      const priceAmount = (product) =>
        Number(String(product.price || "").replace(/[^\d.]/g, ""));
      const results = catalogProducts.filter((product) => {
        const matchesCategory = !selectedCategory || product.category === selectedCategory;
        const productGroupId =
          product.category === "paints"
            ? product.brandId || "brand-not-specified"
            : product.subcategory;
        const matchesSubcategory = !subcategoryId || productGroupId === subcategoryId;
        const matchesType = !typeId || product.paintType === typeId;
        const productCategory = categories.find((item) => item.id === product.category);
        const productGroup = productCategory?.subcategories?.find(
          (item) =>
            item.id ===
            (product.category === "paints"
              ? product.brandId || "brand-not-specified"
              : product.subcategory),
        );
        const productType = productGroup?.subcategories?.find(
          (item) => item.id === product.paintType,
        );
        const matchesSearch =
          !search ||
          product.name.toLowerCase().includes(search) ||
          product.brandName?.toLowerCase().includes(search) ||
          productCategory?.name.toLowerCase().includes(search) ||
          productGroup?.name.toLowerCase().includes(search) ||
          productType?.name.toLowerCase().includes(search);
        const matchesBrand = !brand || product.brandName === brand;
        const matchesPrice = !maxPrice || priceAmount(product) <= Number(maxPrice);
        return matchesCategory && matchesSubcategory && matchesType && matchesSearch && matchesBrand && matchesPrice;
      });
      return [...results].sort((a, b) => {
        if (sort === "price-low") return priceAmount(a) - priceAmount(b);
        if (sort === "price-high") return priceAmount(b) - priceAmount(a);
        if (sort === "popularity") return (b.reviews || 0) - (a.reviews || 0);
        if (sort === "new") return Number(b.newArrival) - Number(a.newArrival);
        if (sort === "discount") return (b.discount || 0) - (a.discount || 0);
        return Number(b.featured) - Number(a.featured);
      });
    },
    [brand, maxPrice, search, selectedCategory, subcategoryId, sort, typeId],
  );

  if (
    (selectedCategory && !category) ||
    (subcategoryId && !subcategory) ||
    (typeId && !type)
  ) {
    const backTo = type && subcategory
      ? `/shop/${category.id}/${subcategory.id}`
      : subcategory
        ? `/shop/${category.id}`
        : "/shop";
    return (
      <main className="min-h-screen bg-[#f4f6fa] px-4 py-16 text-center">
        <h1 className="text-2xl font-extrabold text-[#071a3a]">Category not found</h1>
        <Link
          to={backTo}
          className="mt-4 inline-block font-semibold text-[#f7941d] hover:text-[#d97808]"
        >
          {subcategory ? `Browse ${subcategory.name}` : category ? `Browse ${category.name}` : "Browse all categories"}
        </Link>
      </main>
    );
  }

  const pageTitle = type?.name || subcategory?.name || category?.name || "Shop by Category";
  const nestedGroups = subcategory?.subcategories?.length ? subcategory.subcategories : null;
  const childGroups =
    nestedGroups || (category?.id === "paints" && subcategory ? [] : category?.subcategories || []);
  const childGroupTitle = subcategory?.subcategories?.length
    ? "Browse by paint type"
    : category?.id === "paints"
      ? "Shop by company or brand"
      : "Browse by tool type";

  return (
    <main className="min-h-screen bg-[#f4f6fa] pb-24 md:pb-10">
      <div className="mx-auto w-full max-w-screen-xl px-4 py-8 sm:px-6 lg:px-8">
        <header className="mb-8">
          <p className="text-sm font-bold uppercase tracking-wider text-[#f7941d]">
            {type
              ? "Shop this paint type"
              : subcategory && category?.id === "paints"
                ? "Shop this company"
                : subcategory
                  ? "Shop this tool type"
                  : category
                    ? "Shop this category"
                    : "Find what you need"}
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-[#071a3a] sm:text-4xl">
            {pageTitle}
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
            {type
              ? `Browse ${type.name.toLowerCase()} from ${subcategory.name}.`
              : subcategory && category?.id === "paints"
                ? `Browse House Paints from ${subcategory.name}.`
                : subcategory
                  ? `Browse ${subcategory.name.toLowerCase()} products.`
              : category
                ? `Browse our ${category.name.toLowerCase()} products.`
                : "Choose a category to find the building supplies you need."}
          </p>
        </header>

        <aside className="mb-5 grid grid-cols-2 gap-2 rounded-xl border border-slate-200 bg-white p-3 sm:grid-cols-4" aria-label="Product filters">
          <label className="text-xs font-bold text-slate-700">
            Brand
            <select
              value={brand}
              onChange={(event) => setBrand(event.target.value)}
              className="mt-1 min-h-10 w-full rounded-md border border-slate-300 px-2 text-sm"
            >
              <option value="">All brands</option>
              {brands.map((item) => <option key={item} value={item}>{item}</option>)}
            </select>
          </label>
          <label className="text-xs font-bold text-slate-700">
            Maximum price
            <input
              type="number"
              min="0"
              value={maxPrice}
              onChange={(event) => setMaxPrice(event.target.value)}
              placeholder="KSh"
              className="mt-1 min-h-10 w-full rounded-md border border-slate-300 px-2 text-sm"
            />
          </label>
          <label className="text-xs font-bold text-slate-700">
            Sort
            <select
              value={sort}
              onChange={(event) => setSort(event.target.value)}
              className="mt-1 min-h-10 w-full rounded-md border border-slate-300 px-2 text-sm"
            >
              <option value="featured">Featured</option>
              <option value="price-low">Price: Low to high</option>
              <option value="price-high">Price: High to low</option>
              <option value="popularity">Popularity</option>
              <option value="new">New arrivals</option>
              <option value="discount">Best discounts</option>
            </select>
          </label>
          <button
            type="button"
            onClick={() => {
              setBrand("");
              setMaxPrice("");
              setSort("featured");
            }}
            className="mt-auto min-h-10 rounded-md border border-slate-300 text-sm font-bold text-[#071a3a] hover:bg-slate-100"
          >
            Clear filters
          </button>
        </aside>

        <section aria-labelledby="shop-products-heading" className="mt-4">
          <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
            <div>
              <h2 id="shop-products-heading" className="text-xl font-extrabold text-[#071a3a] sm:text-2xl">
                {pageTitle === "Shop by Category" ? (search ? "Search results" : "All Products") : pageTitle}
              </h2>
              {search && (
                <p className="mt-1 text-sm text-slate-600">Matching “{searchQuery}”</p>
              )}
            </div>
            <p className="text-sm text-slate-600">
              {filteredProducts.length} {filteredProducts.length === 1 ? "product" : "products"}
            </p>
          </div>

          {filteredProducts.length ? (
            <div className="grid grid-cols-2 gap-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="rounded-xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
              <h3 className="font-bold text-[#071a3a]">No products found</h3>
              <p className="mt-2 text-sm text-slate-600">
                {type
                  ? "There are no confirmed products in this paint type yet."
                  : subcategory && category?.id === "paints"
                    ? "There are no confirmed products for this company yet."
                    : subcategory
                      ? "There are no products in this tool type yet."
                  : search
                    ? "Try another search or explore a matching category above."
                    : "There are no products in this category yet."}
              </p>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
