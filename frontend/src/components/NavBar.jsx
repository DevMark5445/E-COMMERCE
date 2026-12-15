import { useEffect, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  HomeIcon,
  ShoppingBagIcon,
  ShoppingCartIcon,
  HeartIcon,
  UserIcon,
  MagnifyingGlassIcon,
  Bars3Icon,
  XMarkIcon,
} from "@heroicons/react/24/outline";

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

export default function Navbar({ cartCount = 0, wishlistCount = 0 }) {
  const [search, setSearch] = useState("");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();
  const counts = { cart: cartCount, wishlist: wishlistCount };

  useEffect(() => {
    if (!isMenuOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isMenuOpen]);

  function handleSearch(event) {
    event.preventDefault();
    const query = search.trim();
    navigate(query ? `/shop?search=${encodeURIComponent(query)}` : "/shop");
  }

  return (
    <>
      <header className="sticky top-0 z-50 bg-[#071a3a] text-white shadow-[0_4px_20px_rgba(7,26,58,0.24)]">
        <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3 sm:px-6 lg:px-8">
          <NavLink
            to="/"
            className="flex shrink-0 items-center gap-2 rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f7941d]"
          >
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#f7941d] text-[#071a3a]">
              <ShoppingBagIcon aria-hidden="true" className="h-6 w-6" />
            </span>
            <span className="hidden text-xl font-extrabold tracking-tight sm:block">
              Shop<span className="text-[#f7941d]">Hub</span>
            </span>
          </NavLink>

          <form
            role="search"
            onSubmit={handleSearch}
            className="mx-auto flex w-full max-w-xl items-center rounded-full bg-white p-1 shadow-inner"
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

          <div className="hidden items-center gap-1 md:flex">
            {NAV_ITEMS.slice(2).map(({ to, label, icon: Icon, end, badge }) => {
              const count = badge ? counts[badge] : 0;
              return (
                <NavLink
                  key={to}
                  to={to}
                  end={end}
                  aria-label={count ? `${label}, ${count} items` : label}
                  className={({ isActive }) =>
                    `group relative flex h-11 items-center gap-2 rounded-lg px-3 text-sm font-semibold transition-colors ${
                      isActive
                        ? "bg-white/10 text-[#f7941d]"
                        : "text-white hover:bg-white/10 hover:text-[#f7941d]"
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
                      <span>{label}</span>
                    </>
                  )}
                </NavLink>
              );
            })}
          </div>

          <button
            type="button"
            aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
            className="grid h-11 w-11 shrink-0 place-items-center rounded-lg border border-white/20 text-white transition-colors hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f7941d] md:hidden"
          >
            {isMenuOpen ? (
              <XMarkIcon aria-hidden="true" className="h-6 w-6" />
            ) : (
              <Bars3Icon aria-hidden="true" className="h-6 w-6" />
            )}
          </button>
        </div>

        <nav aria-label="Primary" className="hidden border-t border-white/10 md:block">
          <ul className="mx-auto flex max-w-7xl items-center gap-1 px-4 sm:px-6 lg:px-8">
            {NAV_ITEMS.slice(0, 2).map(({ to, label, icon: Icon, end }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  end={end}
                  className={({ isActive }) =>
                    `group flex items-center gap-2 rounded-md px-4 py-3 text-sm font-bold transition-colors ${
                      isActive
                        ? "text-[#f7941d]"
                        : "text-slate-200 hover:bg-white/10 hover:text-white"
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <Icon
                        aria-hidden="true"
                        className={`h-5 w-5 ${isActive ? "nav-icon-pop" : ""}`}
                      />
                      <span>{label}</span>
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

      </header>

      <nav
        id="mobile-navigation"
        aria-label="Mobile menu"
        aria-hidden={!isMenuOpen}
        className={`fixed inset-0 z-[60] overflow-y-auto bg-[#071a3a] px-4 pb-[env(safe-area-inset-bottom)] pt-4 text-white transition-transform duration-300 ease-in-out motion-reduce:transition-none md:hidden ${
          isMenuOpen ? "pointer-events-auto translate-x-0" : "pointer-events-none translate-x-full"
        }`}
      >
        <div className="mx-auto flex min-h-full max-w-lg flex-col" inert={!isMenuOpen ? "" : undefined}>
          <div className="flex items-center justify-between">
            <NavLink
              to="/"
              onClick={() => setIsMenuOpen(false)}
              className="flex items-center gap-2 rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f7941d]"
            >
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#f7941d] text-[#071a3a]">
                <ShoppingBagIcon aria-hidden="true" className="h-6 w-6" />
              </span>
              <span className="text-xl font-extrabold tracking-tight">
                Shop<span className="text-[#f7941d]">Hub</span>
              </span>
            </NavLink>

            <button
              type="button"
              aria-label="Close navigation menu"
              onClick={() => setIsMenuOpen(false)}
              className="grid h-11 w-11 place-items-center rounded-lg border border-white/20 text-white transition-colors hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f7941d]"
            >
              <XMarkIcon aria-hidden="true" className="h-6 w-6" />
            </button>
          </div>

          <ul className="flex flex-col gap-2 pt-10">
            {NAV_ITEMS.map(({ to, label, icon: Icon, end, badge }) => {
              const count = badge ? counts[badge] : 0;
              return (
                <li key={to}>
                  <NavLink
                    to={to}
                    end={end}
                    aria-label={count ? `${label}, ${count} items` : label}
                    onClick={() => setIsMenuOpen(false)}
                    className={({ isActive }) =>
                      `group flex items-center gap-4 rounded-2xl px-5 py-4 text-lg font-bold transition-colors ${
                        isActive
                          ? "bg-[#f7941d] text-[#071a3a]"
                          : "text-slate-200 hover:bg-white/10 hover:text-white"
                      }`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <span className="relative">
                          <Icon
                            aria-hidden="true"
                            className={`h-7 w-7 ${isActive ? "nav-icon-pop" : ""}`}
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
        </div>
      </nav>

      <nav
        aria-label="Mobile"
        className="fixed inset-x-0 bottom-0 z-50 border-t border-white/10 bg-[#071a3a] pb-[env(safe-area-inset-bottom)] shadow-[0_-4px_20px_rgba(7,26,58,0.24)] md:hidden"
      >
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
                    `group flex min-h-16 flex-col items-center justify-center gap-1 px-1 text-[11px] font-bold transition-colors ${
                      isActive ? "text-[#f7941d]" : "text-slate-200 hover:text-white"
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
                      <span>{label}</span>
                    </>
                  )}
                </NavLink>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}