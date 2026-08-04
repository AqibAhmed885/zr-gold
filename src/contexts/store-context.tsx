"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { Product } from "@/types/product";

type CartItem = { product: Product; quantity: number };
type StoreContextValue = {
  cart: CartItem[]; wishlist: Product[]; cartCount: number; wishlistCount: number;
  addToCart: (product: Product, quantity?: number) => void; removeFromCart: (id: string) => void;
  setQuantity: (id: string, quantity: number) => void; clearCart: () => void;
  toggleWishlist: (product: Product) => void; clearWishlist: () => void; isWishlisted: (id: string) => boolean;
  notice: string; closeNotice: () => void;
};

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<Product[]>([]);
  const [notice, setNotice] = useState("");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      // Hydrate persisted client-only state after the server render.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setCart(JSON.parse(localStorage.getItem("zr-cart") || "[]"));
      setWishlist(JSON.parse(localStorage.getItem("zr-wishlist") || "[]"));
    } catch { /* Ignore malformed local browser data. */ }
    setReady(true);
  }, []);
  useEffect(() => { if (ready) localStorage.setItem("zr-cart", JSON.stringify(cart)); }, [cart, ready]);
  useEffect(() => { if (ready) localStorage.setItem("zr-wishlist", JSON.stringify(wishlist)); }, [wishlist, ready]);
  useEffect(() => { if (!notice) return; const timer = setTimeout(() => setNotice(""), 2600); return () => clearTimeout(timer); }, [notice]);

  const addToCart = useCallback((product: Product, quantity = 1) => {
    setCart((items) => items.some((item) => item.product.id === product.id)
      ? items.map((item) => item.product.id === product.id ? { ...item, quantity: item.quantity + quantity } : item)
      : [...items, { product, quantity }]);
    setNotice(`${product.name} added to cart.`);
  }, []);
  const removeFromCart = useCallback((id: string) => setCart((items) => items.filter((item) => item.product.id !== id)), []);
  const setQuantity = useCallback((id: string, quantity: number) => setCart((items) => items.map((item) => item.product.id === id ? { ...item, quantity: Math.max(1, quantity) } : item)), []);
  const toggleWishlist = useCallback((product: Product) => {
    setWishlist((items) => {
      const exists = items.some((item) => item.id === product.id);
      setNotice(exists ? `${product.name} removed from wishlist.` : `${product.name} saved to wishlist.`);
      return exists ? items.filter((item) => item.id !== product.id) : [...items, product];
    });
  }, []);
  const value = useMemo(() => ({ cart, wishlist, cartCount: cart.reduce((sum, item) => sum + item.quantity, 0), wishlistCount: wishlist.length,
    addToCart, removeFromCart, setQuantity, clearCart: () => setCart([]), toggleWishlist, clearWishlist: () => setWishlist([]),
    isWishlisted: (id: string) => wishlist.some((item) => item.id === id), notice, closeNotice: () => setNotice("") }), [cart, wishlist, addToCart, removeFromCart, setQuantity, toggleWishlist, notice]);
  return <StoreContext.Provider value={value}>{children}<div className={`toast ${notice ? "show" : ""}`} role="status" aria-live="polite">{notice}</div></StoreContext.Provider>;
}

export function useStore() {
  const value = useContext(StoreContext);
  if (!value) throw new Error("useStore must be used within StoreProvider");
  return value;
}
