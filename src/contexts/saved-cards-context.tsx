"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { CardBrand } from "@/lib/input-masks";
import { siteConfig } from "@/lib/site-config";

export type SavedCard = {
  id: string;
  brand: CardBrand;
  lastFour: string;
  holderName: string;
  expiry: string;
};

type SavedCardInput = Omit<SavedCard, "id">;

type SavedCardsContextValue = {
  cards: SavedCard[];
  addCard: (card: SavedCardInput) => void;
  removeCard: (id: string) => void;
};

const STORAGE_KEY = `${siteConfig.storageKeyPrefix}-saved-cards`;

const SavedCardsContext = createContext<SavedCardsContextValue | null>(null);

function makeCardId(brand: CardBrand, lastFour: string) {
  return `${brand}-${lastFour}`;
}

export function SavedCardsProvider({ children }: { children: ReactNode }) {
  const [cards, setCards] = useState<SavedCard[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        setCards(JSON.parse(stored) as SavedCard[]);
      }
    } catch {
      setCards([]);
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cards));
  }, [cards, hydrated]);

  const addCard = useCallback((card: SavedCardInput) => {
    const id = makeCardId(card.brand, card.lastFour);

    setCards((current) => {
      const existing = current.find((entry) => entry.id === id);
      if (existing) {
        return current.map((entry) => (entry.id === id ? { ...entry, ...card, id } : entry));
      }
      return [...current, { ...card, id }];
    });
  }, []);

  const removeCard = useCallback((id: string) => {
    setCards((current) => current.filter((entry) => entry.id !== id));
  }, []);

  const value = useMemo(
    () => ({
      cards,
      addCard,
      removeCard,
    }),
    [cards, addCard, removeCard]
  );

  return <SavedCardsContext.Provider value={value}>{children}</SavedCardsContext.Provider>;
}

export function useSavedCards() {
  const context = useContext(SavedCardsContext);
  if (!context) {
    throw new Error("useSavedCards must be used within SavedCardsProvider");
  }
  return context;
}
