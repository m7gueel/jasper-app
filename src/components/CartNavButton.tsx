"use client";

import Link from "next/link";
import { BagWithBadge } from "@/components/icons/BagIcon";
import { useCart } from "@/contexts/cart-context";
import { cn } from "@/lib/utils";

type Props = {
  className?: string;
  onClick?: () => void;
};

export default function CartNavButton({ className, onClick }: Props) {
  const { totalQuantity } = useCart();
  const ariaLabel = totalQuantity > 0 ? `Sacola com ${totalQuantity} itens` : "Sacola";
  const content = <BagWithBadge count={totalQuantity} iconClassName="text-[#eeeeee]" />;
  const sharedClassName = cn(
    "relative flex h-10 w-10 cursor-pointer items-center justify-center border-none bg-transparent",
    className
  );

  if (onClick) {
    return (
      <button type="button" aria-label={ariaLabel} onClick={onClick} className={sharedClassName}>
        {content}
      </button>
    );
  }

  return (
    <Link href="/cart" aria-label={ariaLabel} className={sharedClassName}>
      {content}
    </Link>
  );
}
