import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  HeartIcon,
  HomeIcon,
  MagnifyingGlassIcon,
  ShoppingBagIcon,
  ShoppingCartIcon,
  UserIcon,
} from "@heroicons/react/24/outline";
import { useCart } from "../context/CartContext";
import SafeImage from "./SafeImage";

const NAV_ITEMS = [
  { to: "/", label: "Home", icon: HomeIcon, end: true },
  { to: "/shop", label: "Shop", icon: ShoppingBagIcon },
  { to: "/cart", label: "Cart", icon: ShoppingCartIcon, badge: "cart" },
  { to: "/wishlist", label: "Wishlist", icon: HeartIcon, badge: "wishlist" },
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

          <div className="hidden shrink-0 items-center gap-1 md:flex">
            {NAV_ITEMS.map(({ to, label, icon: Icon, end, badge }) => {
              const count = badge ? counts[badge] : 0;
              return (
                <NavLink
                  key={to}
                  to={to}
                  end={end}
                  aria-label={count ? `${label}, ${count} items` : label}
                  className={({ isActive }) =>
                    `group relative flex h-11 items-center justify-center gap-2 rounded-lg px-2 text-sm font-semibold transition-colors lg:px-3 ${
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
                    </>
                  )}
                </NavLink>
              );
            })}
          </div>

        </div>

        <nav aria-label="Mobile quick links" className="border-t border-[#071a3a]/10 md:hidden">
          <ul className="grid grid-cols-5">
            {NAV_ITEMS.map(({ to, label, icon: Icon, end, badge }) => {
              const count = badge ? counts[badge] : 0;
              return (
                <li key={to}>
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
                </li>
              );
            })}
          </ul>
        </nav>
      </header>

    </>
  );
}
