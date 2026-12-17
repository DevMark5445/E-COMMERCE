import { createContext, useContext, useMemo, useState } from "react";

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);
  const count = items.reduce((total, item) => total + item.quantity, 0);

  function addItem(product, packSize, options = {}) {
    if (!product?.id || !product.price || product.setupRequired || product.priceIsPlaceholder) {
      throw new Error("This product needs complete catalog data before it can be added to the cart.");
    }

    const packSizes = product.packSizes || (product.packSize ? [product.packSize] : []);
    if (packSizes.length && !packSizes.includes(packSize)) {
      throw new Error("Select an available pack size before adding this product to the cart.");
    }
    if (packSizes.length > 1 && !product.packPrices?.[packSize]) {
      throw new Error("The selected pack size needs a verified price before purchase.");
    }

    const color = options.color || "";
    const colorCode = options.colorCode || "";
    const key = `${product.id}:${packSize || ""}:${color}:${colorCode}`;
    setItems((currentItems) => {
      const existing = currentItems.find((item) => item.key === key);
      if (existing) {
        return currentItems.map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + 1 } : item,
        );
      }

      return [
        ...currentItems,
        { key, product, packSize, color, colorCode, quantity: 1 },
      ];
    });
  }

  function removeItem(key) {
    setItems((currentItems) => currentItems.filter((item) => item.key !== key));
  }

  function updateQuantity(key, quantity) {
    const nextQuantity = Math.floor(Number(quantity));
    if (!Number.isFinite(nextQuantity) || nextQuantity < 1) {
      removeItem(key);
      return;
    }
    setItems((currentItems) =>
      currentItems.map((item) =>
        item.key === key ? { ...item, quantity: nextQuantity } : item,
      ),
    );
  }

  const value = useMemo(
    () => ({ count, items, addItem, removeItem, updateQuantity }),
    [count, items],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used inside CartProvider");
  return context;
}
