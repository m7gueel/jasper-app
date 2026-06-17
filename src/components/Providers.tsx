"use client";

import { CartProvider } from "@/contexts/cart-context";
import { SavedCardsProvider } from "@/contexts/saved-cards-context";

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <CartProvider>
      <SavedCardsProvider>{children}</SavedCardsProvider>
    </CartProvider>
  );
}
