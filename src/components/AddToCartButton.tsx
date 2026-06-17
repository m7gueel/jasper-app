"use client";

import { ShoppingCart } from "lucide-react";
import { BagWithBadge } from "@/components/icons/BagIcon";
import { useCart } from "@/contexts/cart-context";
import { cn } from "@/lib/utils";

type Props = {
  subscriptionSlug: string;
  planId: string;
  name: string;
  planName: string;
  price: number;
  cover: string;
  className?: string;
};

export default function AddToCartButton({
  subscriptionSlug,
  planId,
  name,
  planName,
  price,
  cover,
  className,
}: Props) {
  const { addItem, getItemQuantity } = useCart();
  const quantity = getItemQuantity(subscriptionSlug, planId);

  const handleClick = () => {
    addItem({ subscriptionSlug, planId, name, planName, price, cover });
  };

  if (quantity > 0) {
    return (
      <button
        type="button"
        aria-label={`Sacola com ${quantity} ${quantity === 1 ? "item" : "itens"}`}
        onClick={handleClick}
        className={cn(
          "relative flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl border-none bg-transparent text-[#eeeeee] transition-opacity hover:opacity-80",
          className
        )}
      >
        <BagWithBadge count={quantity} iconClassName="h-6 w-6 text-[#eeeeee]" />
      </button>
    );
  }

  return (
    <button
      type="button"
      aria-label="Adicionar ao carrinho"
      onClick={handleClick}
      className={cn(
        "flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-[#4d9fff]/25 bg-[#4d9fff]/10 text-[#4d9fff] transition-colors hover:bg-[#4d9fff]/20",
        className
      )}
    >
      <ShoppingCart className="h-5 w-5" strokeWidth={1.75} />
    </button>
  );
}
