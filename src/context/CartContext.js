import React, { createContext, useEffect, useState } from "react";
import pizzas from "../data/pizzas.json";
export const CART_STORAGE_KEY = "pizzeria-paolo.cart.v1";
export const CartContext = createContext();

function restoreCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(CART_STORAGE_KEY) || "[]");
    if (!Array.isArray(saved)) return [];
    // Restore quantities using the catalog; never trust stored prices.
    return pizzas.flatMap((pizza) => {
      const item = saved.find((entry) => entry && entry.id === pizza.id);
      return item &&
        Number.isSafeInteger(item.quantity) &&
        item.quantity > 0 &&
        item.quantity <= 99
        ? [{ ...pizza, quantity: item.quantity }]
        : [];
    });
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const [cart, setCart] = useState(restoreCart);
  const [storageError, setStorageError] = useState(false);
  useEffect(() => {
    try {
      localStorage.setItem(
        CART_STORAGE_KEY,
        JSON.stringify(cart.map(({ id, quantity }) => ({ id, quantity }))),
      );
      setStorageError(false);
    } catch {
      setStorageError(true);
    }
  }, [cart]);
  const addToCart = (pizza) => {
    const product = pizzas.find((item) => item.id === pizza.id);
    if (!product) return;
    setCart((previous) =>
      previous.some((item) => item.id === product.id)
        ? previous.map((item) =>
            item.id === product.id
              ? { ...item, quantity: Math.min(99, item.quantity + 1) }
              : item,
          )
        : [...previous, { ...product, quantity: 1 }],
    );
  };
  const updateQuantity = (id, quantity) => {
    if (!Number.isSafeInteger(quantity) || quantity < 1 || quantity > 99)
      return;
    setCart((previous) =>
      previous.map((item) => (item.id === id ? { ...item, quantity } : item)),
    );
  };
  const removeFromCart = (id) =>
    setCart((previous) => previous.filter((item) => item.id !== id));
  const clearCart = () => setCart([]);
  const totalItems = cart.reduce((sum, pizza) => sum + pizza.quantity, 0);
  const total = cart.reduce(
    (sum, pizza) => sum + pizza.price * pizza.quantity,
    0,
  );
  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        total,
        totalItems,
        storageError,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}
