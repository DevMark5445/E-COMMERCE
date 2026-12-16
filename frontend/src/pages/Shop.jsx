import { useMemo } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import CategoryCard from "../components/CategoryCard";
import ProductCard from "../components/ProductCard";
import { categories } from "../data/categories";
import { catalogProducts } from "../data/catalog";

const horizontalRowClass =
  "flex snap-x snap-mandatory gap-3 overflow-x-auto overscroll-x-contain px-1 py-2 scroll-smooth";

export default function Shop() {
  const { categoryId = "", subcategoryId = "", typeId = "" } = useParams();
  const [searchParams] = useSearchParams();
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

  const filteredProducts = useMemo(
    () =>
      catalogProducts.filter((product) => {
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
        return matchesCategory && matchesSubcategory && matchesType && matchesSearch;
      }),
    [search, selectedCategory, subcategoryId, typeId],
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

        <section aria-label="Product categories">
          <nav
            aria-label="Shop categories"
            className="mb-4 flex gap-2 overflow-x-auto overscroll-x-contain pb-2"
          >
            <div className="flex w-max min-w-full gap-2">
              <CategoryFilter
                label="All products"
                active={!selectedCategory}
                search={searchQuery}
              />
              {categories.map((item) => (
                <CategoryFilter
                  key={item.id}
                  category={item.id}
                  label={item.name}
                  active={selectedCategory === item.id}
                  search={searchQuery}
                />
              ))}
            </div>
          </nav>
          {!selectedCategory && (
            <ul aria-label="Product categories" className={horizontalRowClass}>
              {(search && matchingCategories.length ? matchingCategories : categories).map((item) => (
                <li key={item.id} className="w-[230px] shrink-0 snap-start">
                  <CategoryCard category={item} />
                </li>
              ))}
            </ul>
          )}
          {childGroups.length > 0 && (
            <section aria-labelledby="category-groups-heading" className="mt-6">
              <h2 id="category-groups-heading" className="mb-3 text-lg font-bold text-[#071a3a]">
                {childGroupTitle}
              </h2>
              <ul aria-label={childGroupTitle} className={horizontalRowClass}>
                {childGroups.map((child) => (
                  <li key={child.id} className="w-[260px] shrink-0 snap-start">
                    <SubcategoryCard
                      category={category}
                      subcategory={child}
                      parentSubcategory={nestedGroups ? subcategory : undefined}
                      active={typeId ? typeId === child.id : subcategoryId === child.id}
                    />
                  </li>
                ))}
              </ul>
            </section>
          )}
          {!selectedCategory && search && (matchingSubcategories.length > 0 || matchingTypes.length > 0) && (
            <section aria-labelledby="matching-tool-types-heading" className="mt-6">
              <h2
                id="matching-tool-types-heading"
                className="mb-3 text-lg font-bold text-[#071a3a]"
              >
                Matching groups and paint types
              </h2>
              <ul aria-label="Matching groups and paint types" className={horizontalRowClass}>
                {matchingSubcategories.map(({ category: parent, subcategory: child }) => (
                  <li key={`${parent.id}-${child.id}`} className="w-[260px] shrink-0 snap-start">
                    <SubcategoryCard
                      category={parent}
                      subcategory={child}
                    />
                  </li>
                ))}
                {matchingTypes.map(({ category: parent, subcategory: group, type: child }) => (
                  <li key={`${parent.id}-${group.id}-${child.id}`} className="w-[260px] shrink-0 snap-start">
                    <SubcategoryCard
                      category={parent}
                      subcategory={child}
                      parentSubcategory={group}
                    />
                  </li>
                ))}
              </ul>
            </section>
          )}
        </section>

        <section aria-labelledby="shop-products-heading" className="mt-10">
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
            <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-5">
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

function SubcategoryCard({
  category,
  subcategory,
  parentSubcategory,
  active = false,
}) {
  const to = parentSubcategory
    ? `/shop/${encodeURIComponent(category.id)}/${encodeURIComponent(parentSubcategory.id)}/${encodeURIComponent(subcategory.id)}`
    : `/shop/${encodeURIComponent(category.id)}/${encodeURIComponent(subcategory.id)}`;

  return (
    <Link
      to={to}
      aria-current={active ? "page" : undefined}
      className={`flex min-h-[68px] items-center break-words rounded-xl border p-4 text-sm font-semibold leading-5 shadow-[0_2px_8px_rgba(7,26,58,.08)] transition-all duration-200 hover:-translate-y-1 hover:underline hover:underline-offset-4 hover:shadow-[0_12px_24px_rgba(7,26,58,.16)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f7941d] focus-visible:underline focus-visible:underline-offset-4 motion-reduce:transition-none ${
        active
          ? "border-[#071a3a] bg-[#071a3a] text-white hover:border-[#f7941d] hover:bg-[#102a55] hover:text-white"
          : "border-[#e5e9f0] bg-white text-[#071a3a] hover:border-[#f7941d] hover:bg-[#fff7ed] hover:text-[#071a3a]"
      }`}
    >
      {subcategory.name}
    </Link>
  );
}

function CategoryFilter({ category = "", label, active, search = "" }) {
  const searchQuery = search ? `?search=${encodeURIComponent(search)}` : "";
  const to = category
    ? `/shop/${encodeURIComponent(category)}${searchQuery}`
    : `/shop${searchQuery}`;
  return (
    <Link
      to={to}
      aria-current={active ? "page" : undefined}
      className={`shrink-0 whitespace-nowrap rounded-full border px-4 py-2 text-sm font-semibold transition-colors hover:underline hover:underline-offset-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f7941d] focus-visible:underline focus-visible:underline-offset-4 ${
        active
          ? "border-[#071a3a] bg-[#071a3a] text-white hover:border-[#f7941d] hover:bg-[#102a55] hover:text-white"
          : "border-slate-200 bg-white text-[#071a3a] hover:border-[#f7941d] hover:bg-[#fff7ed] hover:text-[#071a3a]"
      }`}
    >
      {label}
    </Link>
  );
}
