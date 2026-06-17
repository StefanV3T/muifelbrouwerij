"use client";

import { createContext, useContext, useEffect, useState, useCallback } from "react";

interface CartItem { key: string; qty: number; }

interface Cart {
  count: number;
  items: CartItem[];
}

interface CartCtx {
  cart: Cart;
  addItem: (key: string, qty?: number) => void;
  removeItem: (key: string) => void;
  updateQty: (key: string, qty: number) => void;
  clearCart: () => void;
}

const CART_KEY = "muifel-cart";
const empty: Cart = { count: 0, items: [] };

export const CartContext = createContext<CartCtx>({
  cart: empty,
  addItem: () => {},
  removeItem: () => {},
  updateQty: () => {},
  clearCart: () => {},
});

function persist(cart: Cart) {
  try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch {}
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<Cart>(empty);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(CART_KEY);
      if (!raw) return;
      const stored = JSON.parse(raw);
      // Migrate old format (items as object) to array
      if (stored.items && !Array.isArray(stored.items)) {
        const items: CartItem[] = Object.entries(stored.items).map(([key, qty]) => ({ key, qty: qty as number }));
        const count = items.reduce((s, i) => s + i.qty, 0);
        setCart({ count, items });
      } else if (Array.isArray(stored.items)) {
        setCart(stored);
      }
    } catch {}
  }, []);

  const addItem = useCallback((key: string, qty = 1) => {
    setCart(prev => {
      const existing = prev.items.find(i => i.key === key);
      const items = existing
        ? prev.items.map(i => i.key === key ? { ...i, qty: i.qty + qty } : i)
        : [...prev.items, { key, qty }];
      const next: Cart = { count: prev.count + qty, items };
      persist(next);
      return next;
    });
  }, []);

  const removeItem = useCallback((key: string) => {
    setCart(prev => {
      const items = prev.items.filter(i => i.key !== key);
      const count = items.reduce((s, i) => s + i.qty, 0);
      const next: Cart = { count, items };
      persist(next);
      return next;
    });
  }, []);

  const updateQty = useCallback((key: string, qty: number) => {
    if (qty <= 0) { removeItem(key); return; }
    setCart(prev => {
      const items = prev.items.map(i => i.key === key ? { ...i, qty } : i);
      const count = items.reduce((s, i) => s + i.qty, 0);
      const next: Cart = { count, items };
      persist(next);
      return next;
    });
  }, [removeItem]);

  const clearCart = useCallback(() => {
    setCart(empty);
    try { localStorage.removeItem(CART_KEY); } catch {}
  }, []);

  return (
    <CartContext.Provider value={{ cart, addItem, removeItem, updateQty, clearCart }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
