import { createContext, useContext, useMemo, useState } from "react";

const WishlistContext = createContext(null);

export function WishlistProvider({ children }) {
  const [ids, setIds] = useState(() => {
    try {
      return JSON.parse(window.localStorage.getItem("nguyas-wishlist") || "[]");
    } catch {
      return [];
    }
  });

  function toggle(productId) {
    setIds((current) => {
      const next = current.includes(productId)
        ? current.filter((id) => id !== productId)
        : [...current, productId];
      window.localStorage.setItem("nguyas-wishlist", JSON.stringify(next));
      return next;
    });
  }

  const value = useMemo(() => ({ ids, toggle, count: ids.length }), [ids]);
  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
}

export function useWishlist() {
  const context = useContext(WishlistContext);
  if (!context) throw new Error("useWishlist must be used inside WishlistProvider");
  return context;
}
