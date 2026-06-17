"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { BlurReveal } from "@/components/ui/blur-reveal";
import { BorderBeam } from "@/components/ui/border-beam";
import { CarouselArrowButton } from "@/components/CarouselArrowButton";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/lib/site-config";

import { getAllSubscriptions } from "@/lib/subscriptions";

const products = getAllSubscriptions().map((item) => ({
  alt: item.name,
  src: item.thumb,
  href: `/subscription/${item.slug}`,
}));

const CARD_GAP = 16;
const SCROLL_TOLERANCE = 2;

function getCardElements(el: HTMLDivElement) {
  return Array.from(el.querySelectorAll<HTMLElement>("a[data-carousel-card]"));
}

function getEndScroll(el: HTMLDivElement, cards: HTMLElement[]) {
  const last = cards[cards.length - 1];
  return Math.max(0, last.offsetLeft + last.offsetWidth - el.clientWidth);
}

function scrollSmooth(el: HTMLDivElement, target: number) {
  el.scrollTo({ left: target, behavior: "smooth" });
}

function scrollPageRight(el: HTMLDivElement) {
  const cards = getCardElements(el);
  if (!cards.length) return;

  const end = getEndScroll(el, cards);
  const page = Math.max(el.clientWidth - CARD_GAP, 1);
  const remaining = end - el.scrollLeft;
  const target = remaining <= page ? end : el.scrollLeft + page;

  scrollSmooth(el, target);
}

function scrollPageLeft(el: HTMLDivElement) {
  const page = Math.max(el.clientWidth - CARD_GAP, 1);
  const target = el.scrollLeft <= page ? 0 : el.scrollLeft - page;
  scrollSmooth(el, target);
}

export default function SubscribeSection() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const updateScrollState = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;

    const cards = getCardElements(el);
    if (!cards.length) return;

    const first = cards[0];
    const last = cards[cards.length - 1];
    const viewStart = el.scrollLeft;
    const viewEnd = el.scrollLeft + el.clientWidth;

    setCanScrollLeft(first.offsetLeft < viewStart - SCROLL_TOLERANCE);
    setCanScrollRight(last.offsetLeft + last.offsetWidth > viewEnd + SCROLL_TOLERANCE);
  }, []);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    el.scrollLeft = 0;
    updateScrollState();
    el.addEventListener("scroll", updateScrollState, { passive: true });
    el.addEventListener("scrollend", updateScrollState);

    const observer = new ResizeObserver(updateScrollState);
    observer.observe(el);

    return () => {
      el.removeEventListener("scroll", updateScrollState);
      el.removeEventListener("scrollend", updateScrollState);
      observer.disconnect();
    };
  }, [updateScrollState]);

  const handleScrollLeft = () => {
    const el = scrollRef.current;
    if (el) scrollPageLeft(el);
  };

  const handleScrollRight = () => {
    const el = scrollRef.current;
    if (el) scrollPageRight(el);
  };

  return (
    <BlurReveal delay={0.4} duration={0.6} className="block w-full">
      <section
        className={cn(
          "relative overflow-hidden rounded-lg p-4 md:p-5",
          "border border-white/[0.06]",
          "bg-[rgba(25,25,25,0.84)] backdrop-blur-[42px]"
        )}
      >
        <BorderBeam lightColor="#4d9fff" lightWidth={220} duration={12} borderWidth={1} />

        <div className="relative">
          <div className="mb-4 flex items-center justify-between gap-2 md:gap-3">
            <h1 className="min-w-0 text-xl font-bold leading-tight text-white md:text-2xl">
              Assine agora com {siteConfig.name}
            </h1>
            <a
              href="#"
              className="flex shrink-0 items-center gap-1 rounded-full px-2 py-1 text-xs font-bold text-white/80 transition-opacity duration-300 hover:text-white md:gap-1.5 md:px-3 md:py-1.5 md:text-sm"
            >
              Ver tudo
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-3 w-3 md:h-3.5 md:w-3.5" aria-hidden="true">
                <path d="M9.70498 6L8.29498 7.41L12.875 12L8.29498 16.59L9.70498 18L15.705 12L9.70498 6Z" />
              </svg>
            </a>
          </div>

          <div className="relative">
            <div
              ref={scrollRef}
              className="flex snap-x snap-proximity scroll-smooth gap-4 overflow-x-auto py-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {products.map((product) => (
                <a
                  key={product.alt}
                  href={product.href}
                  data-carousel-card
                  className="group block w-[210px] max-w-[210px] shrink-0 flex-none snap-start border-0 bg-transparent transition-transform duration-300 ease-out hover:-translate-y-1"
                >
                  <div className="relative h-[140px] w-full overflow-hidden rounded-xl">
                    <Image
                      src={product.src}
                      alt={product.alt}
                      fill
                      sizes="210px"
                      className="rounded-xl object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                </a>
              ))}
            </div>

            <CarouselArrowButton
              direction="left"
              onClick={handleScrollLeft}
              visible={canScrollLeft}
              size="sm"
              edge
              className="top-[70px] -translate-y-1/2"
            />
            <CarouselArrowButton
              direction="right"
              onClick={handleScrollRight}
              visible={canScrollRight}
              size="sm"
              edge
              className="top-[70px] -translate-y-1/2"
            />
          </div>
        </div>
      </section>
    </BlurReveal>
  );
}
