"use client";

import { usePathname } from "next/navigation";
import PageBreadcrumb from "@/components/PageBreadcrumb";

const ROUTE_LABELS: Record<string, string> = {
  card: "Ficha",
  cart: "Sacola",
};

function labelFromSegment(segment: string): string {
  if (ROUTE_LABELS[segment]) return ROUTE_LABELS[segment];
  return segment
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

export default function PageBreadcrumbBar() {
  const pathname = usePathname();

  if (pathname === "/") return null;

  // Card, subscription and cart pages use their own header/breadcrumb
  if (
    pathname.startsWith("/card/") ||
    pathname.startsWith("/subscription/") ||
    pathname === "/cart" ||
    pathname.startsWith("/checkout/")
  ) {
    return null;
  }

  const segments = pathname.split("/").filter(Boolean);
  const items: { label: string; href?: string }[] = [{ label: "Página Inicial", href: "/" }];

  let path = "";
  segments.forEach((segment, index) => {
    path += `/${segment}`;
    const isLast = index === segments.length - 1;
    const item: { label: string; href?: string } = {
      label: labelFromSegment(segment),
    };
    if (!isLast) item.href = path;
    items.push(item);
  });

  return <PageBreadcrumb items={items} />;
}
