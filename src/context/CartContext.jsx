import React, { createContext, useState } from "react";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState({ items: [] });

  const addToCart = (product) => {
    setCart((prev) => {
      const existingItem = prev.items.find((item) => item.id === product.id);
      if (existingItem) {
        return {
          ...prev,
          items: prev.items.map((item) =>
            item.id === product.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          ),
        };
      } else {
        return { ...prev, items: [...prev.items, { ...product, quantity: 1 }] };
      }
    });
  };

  const increaseQuantity = (productId) => {
    setCart((prev) => ({
      ...prev,
      items: prev.items.map((item) =>
        item.id === productId
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ),
    }));
  };

  const decreaseQuantity = (productId) => {
    setCart((prev) => ({
      ...prev,
      items: prev.items
        .map((item) =>
          item.id === productId
            ? { ...item, quantity: Math.max(item.quantity - 1, 1) }
            : item
        )
        .filter((item) => item.quantity > 0),
    }));
  };

  const removeFromCart = (productId) => {
    setCart((prev) => ({
      ...prev,
      items: prev.items.filter((item) => item.id !== productId),
    }));
  };

  const getCartCount = () =>
    cart.items.reduce((acc, item) => acc + item.quantity, 0);

  const getTotalPrice = () =>
    cart.items.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        increaseQuantity,
        decreaseQuantity,
        getCartCount,
        getTotalPrice,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
