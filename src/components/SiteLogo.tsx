import Link from "next/link";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

type SiteLogoProps = {
  className?: string;
  size?: "sm" | "md" | "lg";
};

const sizeClass = {
  sm: "text-[22px]",
  md: "text-[26px]",
  lg: "text-[28px]",
} as const;

export default function SiteLogo({ className, size = "md" }: SiteLogoProps) {
  return (
    <Link
      href="/"
      className={cn(
        "font-extrabold tracking-[-0.04em] text-white no-underline select-none",
        sizeClass[size],
        className
      )}
    >
      {siteConfig.nameLogo}
    </Link>
  );
}
