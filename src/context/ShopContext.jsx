import { createContext, useContext, useState } from "react";

const ShopContext = createContext();

export function ShopProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);

  const addToCart = (watch, quantity = 1) => {
    if (!watch || !Number.isInteger(quantity) || quantity < 1) {
      return { success: false, updated: false };
    }

    const updated = cart.some((item) => item.id === watch.id);

    setCart((current) => {
      const existing = current.find(
        (item) => item.id === watch.id
      );

      if (existing) {
        return current.map((item) =>
          item.id === watch.id
            ? {
                ...item,
              quantity: item.quantity + quantity,
              }
            : item
        );
      }

      return [
        ...current,
        {
          ...watch,
          quantity,
        },
      ];
    });

    return { success: true, updated };
  };

  const removeFromCart = (id) => {
    setCart((current) =>
      current.filter((item) => item.id !== id)
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const increaseQuantity = (id) => {
    setCart((current) =>
      current.map((item) =>
        item.id === id
          ? {
              ...item,
              quantity: item.quantity + 1,
            }
          : item
      )
    );
  };

  const decreaseQuantity = (id) => {
    setCart((current) =>
      current
        .map((item) =>
          item.id === id
            ? {
                ...item,
                quantity: item.quantity - 1,
              }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const toggleWishlist = (watch) => {
    const wasWishlisted = wishlist.some((item) => item.id === watch.id);

    setWishlist((current) => {
      const exists = current.some(
        (item) => item.id === watch.id
      );

      if (exists) {
        return current.filter(
          (item) => item.id !== watch.id
        );
      }

      return [...current, watch];
    });

    return { added: !wasWishlisted };
  };

  const isInWishlist = (id) => {
    return wishlist.some((item) => item.id === id);
  };

  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const cartTotal = cart.reduce(
    (total, item) =>
      total + item.price * item.quantity,
    0
  );

  return (
    <ShopContext.Provider
      value={{
        cart,
        wishlist,
        cartCount,
        cartTotal,
        addToCart,
        removeFromCart,
        clearCart,
        increaseQuantity,
        decreaseQuantity,
        toggleWishlist,
        isInWishlist,
      }}
    >
      {children}
    </ShopContext.Provider>
  );
}

export function useShop() {
  return useContext(ShopContext);
}