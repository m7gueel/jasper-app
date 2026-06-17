"use client";

import { cn } from "@/lib/utils";

type CarouselArrowButtonProps = {
  direction: "left" | "right";
  onClick: () => void;
  visible?: boolean;
  className?: string;
  ariaLabel?: string;
  size?: "sm" | "md";
  /** Centraliza o botão na borda do carrossel (metade dentro, metade fora). */
  edge?: boolean;
};

export function CarouselArrowButton({
  direction,
  onClick,
  visible = true,
  className,
  ariaLabel,
  size = "md",
  edge = false,
}: CarouselArrowButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={!visible}
      aria-label={
        ariaLabel ?? (direction === "left" ? "Rolar para a esquerda" : "Rolar para a direita")
      }
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      className={cn(
        "flex shrink-0 items-center justify-center rounded-full border-none bg-[#4d9fff] text-black shadow-[0_2px_12px_rgba(0,0,0,0.35)] transition-all hover:bg-[#3b8fe8]",
        size === "sm" ? "h-9 w-9 md:h-10 md:w-10" : "h-10 w-10",
        visible ? "cursor-pointer opacity-100" : "pointer-events-none cursor-default opacity-0",
        edge && "absolute z-10",
        edge && direction === "left" && "left-0 -translate-x-1/2",
        edge && direction === "right" && "right-0 translate-x-1/2",
        className
      )}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        width={size === "sm" ? 20 : 24}
        height={size === "sm" ? 20 : 24}
        className={cn(
          "text-black",
          size === "sm" && "md:h-6 md:w-6",
          direction === "left" && "rotate-180"
        )}
        aria-hidden="true"
      >
        <path
          d="M9.70498 6L8.29498 7.41L12.875 12L8.29498 16.59L9.70498 18L15.705 12L9.70498 6Z"
          fill="currentColor"
        />
      </svg>
    </button>
  );
}
