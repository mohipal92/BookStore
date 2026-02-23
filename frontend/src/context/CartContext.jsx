// src/context/CartContext.jsx
// Manages cart state globally — syncs with backend

import { createContext, useContext, useState, useEffect } from "react";
import api from "../utils/api.js";
import { useAuth } from "./AuthContext.jsx";

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);   // Array of { book, quantity }
  const [cartLoading, setCartLoading] = useState(false);
  const { isLoggedIn } = useAuth();

  // Fetch cart from backend whenever user logs in
  useEffect(() => {
    if (isLoggedIn) {
      fetchCart();
    } else {
      setCart([]); // clear cart when logged out
    }
  }, [isLoggedIn]);

  // ─── Fetch cart from backend ──────────────────────────────────────────────
  const fetchCart = async () => {
    try {
      setCartLoading(true);
      const response = await api.get("/cart");
      setCart(response.data.cart);
    } catch (error) {
      console.error("Failed to fetch cart:", error);
    } finally {
      setCartLoading(false);
    }
  };

  // ─── Add book to cart ─────────────────────────────────────────────────────
  const addToCart = async (bookId) => {
    const response = await api.post("/cart/add", { bookId });
    setCart(response.data.cart);
    return response.data;
  };

  // ─── Remove book from cart ────────────────────────────────────────────────
  const removeFromCart = async (bookId) => {
    const response = await api.delete(`/cart/remove/${bookId}`);
    setCart(response.data.cart);
  };

  // ─── Clear entire cart ────────────────────────────────────────────────────
  const clearCart = async () => {
    await api.delete("/cart/clear");
    setCart([]);
  };

  // Calculate total items in cart (for badge on cart icon)
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  // Calculate total price
  const cartTotal = cart.reduce(
    (total, item) => total + item.book.price * item.quantity,
    0
  );

  const value = { cart, cartLoading, cartCount, cartTotal, addToCart, removeFromCart, clearCart, fetchCart };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used inside <CartProvider>");
  return context;
};
