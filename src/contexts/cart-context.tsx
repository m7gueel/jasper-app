"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";

export type CartItem = {
  key: string;
  subscriptionSlug: string;
  planId: string;
  name: string;
  planName: string;
  price: number;
  cover: string;
  quantity: number;
};

type CartItemInput = Omit<CartItem, "key" | "quantity">;

type CartContextValue = {
  items: CartItem[];
  totalQuantity: number;
  totalPrice: number;
  addItem: (item: CartItemInput) => void;
  removeItem: (key: string) => void;
  updateQuantity: (key: string, quantity: number) => void;
  getItemQuantity: (subscriptionSlug: string, planId: string) => number;
};

const CartContext = createContext<CartContextValue | null>(null);

function makeCartKey(subscriptionSlug: string, planId: string) {
  return `${subscriptionSlug}:${planId}`;
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);

  const addItem = useCallback((item: CartItemInput) => {
    const key = makeCartKey(item.subscriptionSlug, item.planId);

    setItems((current) => {
      const existing = current.find((entry) => entry.key === key);

      if (existing) {
        return current.map((entry) =>
          entry.key === key ? { ...entry, quantity: entry.quantity + 1 } : entry
        );
      }

      return [...current, { ...item, key, quantity: 1 }];
    });
  }, []);

  const removeItem = useCallback((key: string) => {
    setItems((current) => current.filter((entry) => entry.key !== key));
  }, []);

  const updateQuantity = useCallback((key: string, quantity: number) => {
    if (quantity <= 0) {
      setItems((current) => current.filter((entry) => entry.key !== key));
      return;
    }

    setItems((current) =>
      current.map((entry) => (entry.key === key ? { ...entry, quantity } : entry))
    );
  }, []);

  const getItemQuantity = useCallback(
    (subscriptionSlug: string, planId: string) => {
      const key = makeCartKey(subscriptionSlug, planId);
      return items.find((entry) => entry.key === key)?.quantity ?? 0;
    },
    [items]
  );

  const totalQuantity = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const totalPrice = useMemo(
    () => items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [items]
  );

  const value = useMemo(
    () => ({
      items,
      totalQuantity,
      totalPrice,
      addItem,
      removeItem,
      updateQuantity,
      getItemQuantity,
    }),
    [items, totalQuantity, totalPrice, addItem, removeItem, updateQuantity, getItemQuantity]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within CartProvider");
  }
  return context;
}
