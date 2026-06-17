import type { CardBrand } from "@/lib/input-masks";

export const CARD_BRAND_LABELS: Record<CardBrand, string> = {
  visa: "Visa",
  mastercard: "Mastercard",
  elo: "Elo",
};

export const CARD_BRAND_IMAGES: Record<CardBrand, string> = {
  visa: "/cards/visa.png",
  mastercard: "/cards/mastercard.png",
  elo: "/cards/elo.png",
};

export function formatSavedCardLabel(brand: CardBrand, lastFour: string): string {
  return `${CARD_BRAND_LABELS[brand]} ***${lastFour}`;
}
