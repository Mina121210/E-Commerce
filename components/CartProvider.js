"use client";

import { createContext, useContext, useEffect, useState } from "react";

const CartContext = createContext(null);
const CART_STORAGE_KEY = "creatorgear-cart";
const WISHLIST_STORAGE_KEY = "creatorgear-wishlist";

function removeStoredItem(key) {
  try {
    localStorage.removeItem(key);
  } catch {}
}

function normalizeCart(savedCart) {
  if (!Array.isArray(savedCart)) {
    return [];
  }

  const normalizedCart = [];

  for (const item of savedCart) {
    if (
      !item ||
      !Number.isInteger(item.id) ||
      !Number.isInteger(item.quantity) ||
      item.quantity < 1
    ) {
      continue;
    }

    const existingItem = normalizedCart.find((cartItem) => cartItem.id === item.id);

    if (existingItem) {
      existingItem.quantity += item.quantity;
      continue;
    }

    normalizedCart.push({
      id: item.id,
      quantity: item.quantity
    });
  }

  return normalizedCart;
}

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [wishlistLoaded, setWishlistLoaded] = useState(false);
  const [cartLoaded, setCartLoaded] = useState(false);

  useEffect(() => {
    try {
      const savedWishlist = localStorage.getItem(WISHLIST_STORAGE_KEY);

      if (savedWishlist) {
        const parsedWishlist = JSON.parse(savedWishlist);

        if (Array.isArray(parsedWishlist)) {
          setWishlist(parsedWishlist.filter(Number.isInteger));
        }
      }
    } catch {
      removeStoredItem(WISHLIST_STORAGE_KEY);
    } finally {
      setWishlistLoaded(true);
    }
  }, []);

  useEffect(() => {
    if (!wishlistLoaded) return;

    try {
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlist));
    } catch {}
  }, [wishlist, wishlistLoaded]);

  useEffect(() => {
    try {
      const savedCart = localStorage.getItem(CART_STORAGE_KEY);

      if (savedCart) {
        const parsedCart = JSON.parse(savedCart);
        setCart(normalizeCart(parsedCart));
      }
    } catch {
      removeStoredItem(CART_STORAGE_KEY);
    } finally {
      setCartLoaded(true);
    }
  }, []);

  useEffect(() => {
    if (!cartLoaded) return;

    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {}
  }, [cart, cartLoaded]);

  function addToCart(id) {
    setCart((currentCart) => {
      const alreadyAdded = currentCart.some((item) => item.id === id);

      if (alreadyAdded) return currentCart;

      return [...currentCart, { id, quantity: 1 }];
    });
  }

  function changeQuantity(id, quantity) {
    if (!Number.isInteger(quantity) || quantity < 1) return;

    setCart((currentCart) =>
      currentCart.map((item) =>
        item.id === id ? { ...item, quantity } : item
      )
    );
  }

  function removeFromCart(id) {
    setCart((currentCart) => currentCart.filter((item) => item.id !== id));
  }

  function clearCart() {
    setCart([]);
  }

  function toggleWishlist(id) {
    setWishlist((currentWishlist) =>
      currentWishlist.includes(id)
        ? currentWishlist.filter((itemId) => itemId !== id)
        : [...currentWishlist, id]
    );
  }

  function isInWishlist(id) {
    return wishlist.includes(id);
  }

  function isInCart(id) {
    return cart.some((item) => item.id === id);
  }

  function clearWishlist() {
    setWishlist([]);
  }

  const count = cart.length;

  const contextValue = {
    cart,
    addToCart,
    changeQuantity,
    removeFromCart,
    clearCart,
    count,
    wishlist,
    toggleWishlist,
    isInWishlist,
    isInCart,
    clearWishlist,
    wishlistLoaded,
    cartLoaded
  };

  return (
    <CartContext.Provider value={contextValue}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const contextValue = useContext(CartContext);

  if (!contextValue) {
    throw new Error("useCart must be inside CartProvider");
  }

  return contextValue;
}