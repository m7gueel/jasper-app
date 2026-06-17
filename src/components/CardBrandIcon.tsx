import type { CardBrand } from "@/lib/input-masks";
import { CARD_BRAND_LABELS } from "@/lib/card-brands";
import { cn } from "@/lib/utils";

type CardBrandIconProps = {
  brand: CardBrand;
  className?: string;
};

export function CardBrandIcon({ brand, className }: CardBrandIconProps) {
  return (
    <span className={cn("text-xs font-bold uppercase tracking-wide", className)}>
      {CARD_BRAND_LABELS[brand]}
    </span>
  );
}
