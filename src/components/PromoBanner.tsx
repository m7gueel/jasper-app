"use client";

import Image from "next/image";
import Link from "next/link";
import { BlurReveal } from "@/components/ui/blur-reveal";

export default function PromoBanner() {
  return (
    <BlurReveal delay={0.32} duration={0.6} className="block w-full">
      <Link
        href="#"
        className="group relative block w-full overflow-hidden rounded-lg"
        style={{ aspectRatio: "1280 / 200" }}
      >
        <Image
          src="/banner.webp"
          alt="Banner promocional HBO Max"
          fill
          sizes="(max-width: 1280px) 100vw, 1280px"
          className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
        />
      </Link>
    </BlurReveal>
  );
}
