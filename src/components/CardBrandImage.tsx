import Image from "next/image";
import type { CardBrand } from "@/lib/input-masks";
import { CARD_BRAND_IMAGES, CARD_BRAND_LABELS } from "@/lib/card-brands";
import { cn } from "@/lib/utils";

type CardBrandImageProps = {
  brand: CardBrand;
  className?: string;
};

export function CardBrandImage({ brand, className }: CardBrandImageProps) {
  return (
    <Image
      src={CARD_BRAND_IMAGES[brand]}
      alt={CARD_BRAND_LABELS[brand]}
      width={32}
      height={18}
      className={cn("h-[18px] w-auto shrink-0 object-contain", className)}
    />
  );
}
