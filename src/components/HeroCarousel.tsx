"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { siteConfig } from "@/lib/site-config";

const slides = [
  {
    id: 1,
    alt: "Banner Disney+",
    bg: "https://d2d7ho1ae66ldi.cloudfront.net/ArquivoProdutoImagems/08c104c9-876a-11f0-aa7d-b1a1e9a25cc3/Disney%2b+Thumb+Default.png",
    href: siteConfig.subdomainUrl("disney-plus"),
    bgColor: "#001a5e",
  },
  {
    id: 2,
    alt: "Banner HBO Max",
    bg: "https://d2d7ho1ae66ldi.cloudfront.net/ArquivoProdutoImagems/2c7ea965-9a2d-11f0-aa7d-b1a1e9a25cc3/HBO+Max+tvOS.png",
    href: "#",
    bgColor: "#000a3c",
  },
  {
    id: 3,
    alt: "Banner Paramount+",
    bg: "https://d2d7ho1ae66ldi.cloudfront.net/ArquivoProdutoImagems/4eebe785-876a-11f0-aa7d-b1a1e9a25cc3/Paramount%2b+Thumb+Default.png",
    href: "#",
    bgColor: "#00194d",
  },
  {
    id: 4,
    alt: "Banner Reserva Imovision",
    bg: "https://d2d7ho1ae66ldi.cloudfront.net/ArquivoCombos/282c5833-2143-11f0-aa7d-b1a1e9a25cc3/reservaimovision.jpg",
    href: "#",
    bgColor: "#001233",
  },
];

export default function HeroCarousel() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative overflow-hidden" style={{ height: "560px", backgroundColor: "transparent" }}>
      <div
        className="flex h-full transition-transform duration-700 ease-in-out"
        style={{ transform: `translateX(-${current * 100}%)`, width: `${slides.length * 100}%` }}
      >
        {slides.map((slide) => (
          <div key={slide.id} className="relative h-full" style={{ width: `${100 / slides.length}%`, flexShrink: 0 }}>
            <a href={slide.href} style={{ display: "block", width: "100%", height: "100%" }}>
              <div className="absolute inset-0" style={{ backgroundColor: slide.bgColor }}>
                <Image
                  src={slide.bg}
                  alt={slide.alt}
                  fill
                  priority
                  style={{ objectFit: "cover", objectPosition: "center" }}
                />
              </div>
              <div
                className="absolute inset-0"
                style={{ background: "linear-gradient(rgba(0,0,0,0) 0%, #111111 100%)" }}
              />
            </a>
          </div>
        ))}
      </div>

      {/* Dots */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className="rounded-full transition-all duration-300 border-none cursor-pointer"
            style={{
              width: i === current ? "24px" : "8px",
              height: "8px",
              backgroundColor: i === current ? "#4d9fff" : "rgba(255,255,255,0.4)",
            }}
          />
        ))}
      </div>
    </div>
  );
}
