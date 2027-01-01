import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { ChevronDown } from "lucide-react";
import {
  Bars3Icon,
  HomeIcon,
  MagnifyingGlassIcon,
  ShoppingBagIcon,
  ShoppingCartIcon,
  UserIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import { useCart } from "../context/CartContext";
import SafeImage from "./SafeImage";
import { categories } from "../data/categories";

const NAV_ITEMS = [
  { to: "/", label: "Home", icon: HomeIcon, end: true },
  { to: "/shop", label: "Shop", icon: ShoppingBagIcon },
  { to: "/cart", label: "Cart", icon: ShoppingCartIcon, badge: "cart" },
  { to: "/account", label: "Account", icon: UserIcon },
];

function Badge({ count }) {
  if (!count) return null;

  return (
    <span
      key={count}
      aria-hidden="true"
      className="nav-badge-bump absolute -right-2.5 -top-2 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-[#f7941d] px-1 text-[10px] font-bold leading-none text-[#071a3a]"
    >
      {count > 99 ? "99+" : count}
    </span>
  );
}

export default function Header({ wishlistCount = 0 }) {
  const [search, setSearch] = useState("");
  const [openMenu, setOpenMenu] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const { count: cartCount } = useCart();
  const counts = { cart: cartCount, wishlist: wishlistCount };

  function handleSearch(event) {
    event.preventDefault();
    const query = search.trim();
    navigate(query ? `/shop?search=${encodeURIComponent(query)}` : "/shop");
  }

  return (
    <>
      <header className="sticky top-0 z-50 bg-white text-[#071a3a] shadow-[0_4px_20px_rgba(7,26,58,0.12)]">
        <div className="mx-auto flex w-full items-center gap-2 px-3 py-3 sm:gap-4 sm:px-6 lg:px-8">
          <button
            type="button"
            aria-label="Open main menu"
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen(true)}
            className="grid h-10 w-10 shrink-0 place-items-center rounded-lg text-[#071a3a] hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f7941d] md:hidden"
          >
            <Bars3Icon aria-hidden="true" className="h-7 w-7" />
          </button>

          <NavLink
            to="/"
            className="flex shrink-0 items-center gap-2 rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f7941d]"
          >
            <SafeImage
              src="/images/branding/logo.png"
              alt="BuildRight Hardware"
              width={48}
              height={48}
              className="h-10 w-10 object-contain"
              fallbackClassName="h-10 w-10 rounded-xl"
            />
            <span className="block shrink-0 whitespace-nowrap leading-tight">
              <span className="block text-[11px] font-extrabold tracking-tight text-[#071a3a] sm:text-base lg:text-lg">
                NGUYA'S
              </span>
              <span className="block text-[9px] font-bold text-[#f7941d] sm:text-xs lg:text-sm">
                Hardware
              </span>
            </span>
          </NavLink>

          <form
            role="search"
            onSubmit={handleSearch}
            className="mx-auto flex min-w-0 flex-1 items-center rounded-full border border-[#cbd5e1] bg-[#f1f5f9] p-1 shadow-[0_2px_8px_rgba(15,23,42,0.12)] lg:max-w-xl"
          >
            <label htmlFor="site-search" className="sr-only">
              Search products
            </label>
            <input
              id="site-search"
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search for products..."
              className="min-w-0 flex-1 bg-transparent px-4 py-2 text-sm font-medium text-slate-900 outline-none placeholder:text-slate-500"
            />
            <button
              type="submit"
              aria-label="Search"
              className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#f7941d] text-[#071a3a] transition-transform hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#071a3a]"
            >
              <MagnifyingGlassIcon aria-hidden="true" className="h-5 w-5" />
            </button>
          </form>

          <nav aria-label="Primary navigation" className="hidden shrink-0 items-center gap-1 md:flex">
            {NAV_ITEMS.map(({ to, label, icon: Icon, end, badge }) => {
              const count = badge ? counts[badge] : 0;
              const menuId = `header-menu-${label.toLowerCase()}`;
              const hasDropdown = label === "Shop" || label === "Account";
              return (
                <div
                  key={to}
                  className="relative"
                  onMouseEnter={() => {
                    if (hasDropdown) setOpenMenu(label);
                  }}
                  onMouseLeave={() => {
                    if (hasDropdown) setOpenMenu("");
                  }}
                >
                  <NavLink
                    to={to}
                    end={end}
                    aria-haspopup={hasDropdown ? "menu" : undefined}
                    aria-expanded={hasDropdown ? openMenu === label : undefined}
                    aria-controls={hasDropdown ? menuId : undefined}
                    aria-label={count ? `${label}, ${count} items` : label}
                    className={({ isActive }) =>
                      `group relative flex h-11 items-center justify-center gap-1 rounded-lg px-2 text-sm font-semibold transition-colors lg:px-3 ${
                        isActive
                          ? "bg-[#f7941d]/10 text-[#f7941d]"
                          : "text-[#071a3a] hover:bg-[#071a3a]/5 hover:text-[#f7941d]"
                      }`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <span className="relative">
                          <Icon
                            aria-hidden="true"
                            className={`h-6 w-6 ${isActive ? "nav-icon-pop" : ""}`}
                          />
                          <Badge count={count} />
                        </span>
                        <span className="hidden lg:inline">{label}</span>
                        {hasDropdown && (
                          <ChevronDown aria-hidden="true" className="hidden h-3.5 w-3.5 lg:block" />
                        )}
                      </>
                    )}
                  </NavLink>
                  {hasDropdown && openMenu === label && (
                    <HeaderMenu
                      id={menuId}
                      label={label}
                      to={to}
                      onNavigate={() => setOpenMenu("")}
                    />
                  )}
                </div>
              );
            })}
          </nav>

        </div>

        <nav aria-label="Mobile quick links" className="border-t border-[#071a3a]/10 md:hidden">
          <ul className="grid grid-cols-5">
            {NAV_ITEMS.map(({ to, label, icon: Icon, end, badge }) => {
              const count = badge ? counts[badge] : 0;
              const hasDropdown = label === "Shop" || label === "Account";
              return (
                <li key={to} className="relative">
                  <div className="relative">
                    <NavLink
                      to={to}
                      end={end}
                      aria-label={count ? `${label}, ${count} items` : label}
                      className={({ isActive }) =>
                        `group flex min-h-16 flex-col items-center justify-center gap-1 px-1 text-[10px] font-bold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#f7941d] ${
                          isActive
                            ? "bg-[#f7941d]/10 text-[#f7941d]"
                            : "text-[#071a3a] hover:bg-[#071a3a]/5 hover:text-[#f7941d]"
                        }`
                      }
                    >
                      {({ isActive }) => (
                        <>
                          <span className="relative">
                            <Icon
                              aria-hidden="true"
                              className={`h-5 w-5 ${isActive ? "nav-icon-pop" : ""}`}
                            />
                            <Badge count={count} />
                          </span>
                          <span>{label}</span>
                        </>
                      )}
                    </NavLink>
                    {hasDropdown && (
                      <button
                        type="button"
                        aria-label={`Open ${label} menu`}
                        aria-expanded={openMenu === label}
                        onClick={() => setOpenMenu((current) => (current === label ? "" : label))}
                        className="absolute right-1 top-1 grid h-6 w-6 place-items-center rounded-full text-[#071a3a] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f7941d]"
                      >
                        <ChevronDown aria-hidden="true" className={`h-3.5 w-3.5 ${openMenu === label ? "rotate-180" : ""}`} />
                      </button>
                    )}
                  </div>
                  {hasDropdown && openMenu === label && (
                    <div className="fixed inset-x-2 top-[128px] z-[100] max-h-[55vh] overflow-y-auto rounded-xl border border-slate-200 bg-white p-2 shadow-2xl">
                      <button
                        type="button"
                        onClick={() => setOpenMenu("")}
                        className="mb-1 ml-auto block rounded-md px-3 py-1.5 text-sm font-bold text-[#071a3a] hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f7941d]"
                      >
                        Close
                      </button>
                      <HeaderMenu
                        id={`mobile-header-menu-${label.toLowerCase()}`}
                        label={label}
                        to={to}
                        onNavigate={() => setOpenMenu("")}
                        mobile
                      />
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>
      </header>

      {mobileMenuOpen && (
        <div className="md:hidden">
          <button
            type="button"
            aria-label="Close main menu"
            onClick={() => setMobileMenuOpen(false)}
            className="fixed inset-0 z-[110] bg-slate-950/45"
          />
          <aside
            aria-label="Main menu"
            className="fixed inset-y-0 left-0 z-[120] w-[min(86vw,360px)] overflow-y-auto bg-white shadow-2xl"
          >
            <div className="sticky top-0 flex items-center justify-between border-b border-slate-200 bg-white px-4 py-3">
              <Link
                to="/"
                onClick={() => setMobileMenuOpen(false)}
                className="text-lg font-extrabold text-[#071a3a]"
              >
                NGUYA'S <span className="text-[#f7941d]">Hardware</span>
              </Link>
              <button
                type="button"
                aria-label="Close main menu"
                onClick={() => setMobileMenuOpen(false)}
                className="grid h-10 w-10 place-items-center rounded-lg text-[#071a3a] hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f7941d]"
              >
                <XMarkIcon aria-hidden="true" className="h-6 w-6" />
              </button>
            </div>

            <nav className="p-3">
              <Link
                to="/account"
                onClick={() => setMobileMenuOpen(false)}
                className="mb-3 flex min-h-12 items-center gap-3 rounded-lg bg-[#071a3a] px-4 font-bold text-white"
              >
                <UserIcon aria-hidden="true" className="h-5 w-5 text-[#f7941d]" />
                My Account
              </Link>

              <ul className="space-y-1">
                <li>
                  <Link
                    to="/shop"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block rounded-lg px-4 py-3 text-sm font-extrabold text-[#071a3a] hover:bg-[#fff7ed]"
                  >
                    All Products
                  </Link>
                </li>
                <li>
                  <Link
                    to="/wishlist"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block rounded-lg px-4 py-3 text-sm font-semibold text-[#071a3a] hover:bg-slate-100"
                  >
                    Wishlist
                  </Link>
                </li>
              </ul>

              <p className="mt-4 px-4 pb-2 text-xs font-extrabold uppercase tracking-wider text-slate-500">
                Product Categories
              </p>
              <ul className="border-t border-slate-200">
                {categories.map((category) => (
                  <li key={category.id} className="border-b border-slate-100">
                    <Link
                      to={`/shop/${encodeURIComponent(category.id)}`}
                      onClick={() => setMobileMenuOpen(false)}
                      className="block px-4 py-3 text-sm font-semibold text-[#071a3a] hover:bg-[#fff7ed] hover:text-[#9a3412]"
                    >
                      {category.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>
        </div>
      )}

    </>
  );
}

function HeaderMenu({ id, label, to, onNavigate, mobile = false }) {
  if (label === "Shop") {
    return <ShopMegaMenu id={id} onNavigate={onNavigate} mobile={mobile} />;
  }

  if (label === "Account") {
    const accountLinks = [
      { to: "/signin", label: "Sign In" },
      { to: "/account", label: "My Account" },
      { to: "/orders", label: "Orders" },
      { to: "/wishlist", label: "Wishlist" },
    ];

    return (
      <div
        id={id}
        role="menu"
        className={
          mobile
            ? "w-full rounded-lg bg-white p-2"
            : "absolute right-0 top-full z-[100] w-56 rounded-xl border border-slate-200 bg-white p-2 shadow-2xl"
        }
      >
        {accountLinks.map((link) => (
          <Link
            key={link.to}
            role="menuitem"
            to={link.to}
            onClick={onNavigate}
            className="block rounded-md px-3 py-2 text-sm font-semibold text-[#071a3a] hover:bg-[#fff7ed] hover:text-[#9a3412]"
          >
            {link.label}
          </Link>
        ))}
      </div>
    );
  }

  const links =
    label === "Home"
      ? [
          { to: "/", label: "Landing page" },
          { to: "/shop", label: "Browse shop" },
        ]
      : [
          { to, label: `Go to ${label}` },
        ];

  return (
    <div
      id={id}
      role="menu"
      className={
        mobile
          ? "w-full rounded-lg bg-white p-2"
          : "absolute right-0 top-full z-[100] w-56 rounded-xl border border-slate-200 bg-white p-2 shadow-2xl"
      }
    >
      {links.map((link) => (
        <Link
          key={`${link.to}-${link.label}`}
          role="menuitem"
          to={link.to}
          onClick={onNavigate}
          className="block rounded-md px-3 py-2 text-sm text-[#071a3a] hover:bg-[#fff7ed] hover:text-[#9a3412]"
        >
          {link.label}
        </Link>
      ))}
    </div>
  );
}

function ShopMegaMenu({ id, onNavigate, mobile = false }) {
  const [activeCategoryId, setActiveCategoryId] = useState(categories[0].id);
  const [activeSubcategoryId, setActiveSubcategoryId] = useState(
    categories[0].subcategories?.[0]?.id || "",
  );
  const activeCategory =
    categories.find((category) => category.id === activeCategoryId) || categories[0];
  const subcategories = activeCategory.subcategories || [];
  const activeSubcategory =
    subcategories.find((subcategory) => subcategory.id === activeSubcategoryId) ||
    subcategories[0];

  function selectCategory(category) {
    setActiveCategoryId(category.id);
    setActiveSubcategoryId(category.subcategories?.[0]?.id || "");
  }

  if (mobile) {
    return (
      <div id={id} role="menu" className="w-full bg-white">
        <Link
          role="menuitem"
          to="/shop"
          onClick={onNavigate}
          className="block rounded-md px-3 py-2 text-sm font-bold text-[#071a3a] hover:bg-[#fff7ed]"
        >
          Browse all products
        </Link>
        {categories.map((category) => (
          <div key={category.id}>
            <Link
              role="menuitem"
              to={`/shop/${encodeURIComponent(category.id)}`}
              onClick={onNavigate}
              className="block rounded-md px-3 py-2 text-sm font-semibold text-[#071a3a] hover:bg-[#fff7ed]"
            >
              {category.name}
            </Link>
            {category.subcategories?.map((subcategory) => (
              <div key={subcategory.id}>
                <Link
                  role="menuitem"
                  to={`/shop/${encodeURIComponent(category.id)}/${encodeURIComponent(subcategory.id)}`}
                  onClick={onNavigate}
                  className="block py-1.5 pl-6 pr-3 text-xs font-semibold text-slate-700 hover:text-[#9a3412]"
                >
                  {subcategory.name}
                </Link>
                {subcategory.subcategories?.map((type) => (
                  <Link
                    key={type.id}
                    role="menuitem"
                    to={`/shop/${encodeURIComponent(category.id)}/${encodeURIComponent(subcategory.id)}/${encodeURIComponent(type.id)}`}
                    onClick={onNavigate}
                    className="block py-1.5 pl-10 pr-3 text-xs text-slate-600 hover:text-[#9a3412]"
                  >
                    {type.name}
                  </Link>
                ))}
              </div>
            ))}
          </div>
        ))}
      </div>
    );
  }

  return (
    <div
      id={id}
      role="menu"
      className="absolute right-0 top-full z-[100] grid max-h-[70vh] w-[calc(100vw-2rem)] max-w-[820px] grid-cols-[180px_200px_minmax(0,1fr)] overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xl lg:grid-cols-[220px_240px_minmax(280px,1fr)]"
    >
      <nav aria-label="Shop categories" className="border-r border-slate-200 bg-slate-50 p-2">
        <Link
          role="menuitem"
          to="/shop"
          onClick={onNavigate}
          className="mb-1 block rounded-md px-3 py-2 text-sm font-bold text-[#071a3a] hover:bg-white hover:text-[#9a3412]"
        >
          Browse all
        </Link>
        {categories.map((category) => (
          <Link
            key={category.id}
            role="menuitem"
            to={`/shop/${encodeURIComponent(category.id)}`}
            onClick={onNavigate}
            onMouseEnter={() => selectCategory(category)}
            onFocus={() => selectCategory(category)}
            className={`block w-full rounded-md px-3 py-2 text-left text-sm ${
              activeCategoryId === category.id
                ? "bg-[#fff7ed] font-bold text-[#9a3412]"
                : "text-[#071a3a] hover:bg-white hover:text-[#9a3412]"
            }`}
          >
            {category.name}
          </Link>
        ))}
      </nav>

      <nav aria-label={`${activeCategory.name} groups`} className="overflow-y-auto border-r border-slate-200 p-3">
        <Link
          role="menuitem"
          to={`/shop/${encodeURIComponent(activeCategory.id)}`}
          onClick={onNavigate}
          className="mb-2 block text-sm font-bold text-[#071a3a] hover:text-[#9a3412]"
        >
          All {activeCategory.name}
        </Link>
        {subcategories.length ? (
          subcategories.map((subcategory) => (
            <Link
              key={subcategory.id}
              role="menuitem"
              to={`/shop/${encodeURIComponent(activeCategory.id)}/${encodeURIComponent(subcategory.id)}`}
              onClick={onNavigate}
              onMouseEnter={() => setActiveSubcategoryId(subcategory.id)}
              onFocus={() => setActiveSubcategoryId(subcategory.id)}
              className={`block w-full rounded-md px-2 py-2 text-left text-sm ${
                activeSubcategory?.id === subcategory.id
                  ? "bg-[#fff7ed] font-semibold text-[#9a3412]"
                  : "text-[#071a3a] hover:bg-slate-50 hover:text-[#9a3412]"
              }`}
            >
              {subcategory.name}
            </Link>
          ))
        ) : (
          <p className="text-sm text-slate-500">Select All {activeCategory.name} to browse.</p>
        )}
      </nav>

      <div className="max-h-[70vh] overflow-y-auto p-3">
        {activeSubcategory?.subcategories?.length ? (
          <>
            <p className="mb-2 text-xs font-bold uppercase tracking-wide text-slate-500">
              {activeSubcategory.name}
            </p>
            <div className="grid grid-cols-2 gap-x-3">
              {activeSubcategory.subcategories.map((type) => (
                <Link
                  key={type.id}
                  role="menuitem"
                  to={`/shop/${encodeURIComponent(activeCategory.id)}/${encodeURIComponent(activeSubcategory.id)}/${encodeURIComponent(type.id)}`}
                  onClick={onNavigate}
                  className="rounded-md px-2 py-2 text-sm text-[#071a3a] hover:bg-[#fff7ed] hover:text-[#9a3412]"
                >
                  {type.name}
                </Link>
              ))}
            </div>
          </>
        ) : activeSubcategory ? (
          <Link
            role="menuitem"
            to={`/shop/${encodeURIComponent(activeCategory.id)}/${encodeURIComponent(activeSubcategory.id)}`}
            onClick={onNavigate}
            className="block rounded-md px-2 py-2 text-sm font-semibold text-[#071a3a] hover:bg-[#fff7ed] hover:text-[#9a3412]"
          >
            Browse {activeSubcategory.name}
          </Link>
        ) : (
          <Link
            role="menuitem"
            to={`/shop/${encodeURIComponent(activeCategory.id)}`}
            onClick={onNavigate}
            className="block rounded-md px-2 py-2 text-sm font-semibold text-[#071a3a] hover:bg-[#fff7ed] hover:text-[#9a3412]"
          >
            Browse {activeCategory.name}
          </Link>
        )}
      </div>
    </div>
  );
}
