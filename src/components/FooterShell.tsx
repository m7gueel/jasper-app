"use client";

import { usePathname } from "next/navigation";
import Footer from "@/components/Footer";

export default function FooterShell() {
  const pathname = usePathname();
  const hideFooter = pathname === "/cart" || pathname.startsWith("/checkout/");

  if (hideFooter) {
    return null;
  }

  return <Footer />;
}
