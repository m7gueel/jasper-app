"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { BlurReveal } from "@/components/ui/blur-reveal";
import { BorderBeam } from "@/components/ui/border-beam";
import { CarouselArrowButton } from "@/components/CarouselArrowButton";
import type { TitleItem } from "@/lib/highlights";
import { cn } from "@/lib/utils";

const CARD_GAP = 16;
const SCROLL_TOLERANCE = 2;

function getCardElements(el: HTMLDivElement) {
  return Array.from(el.querySelectorAll<HTMLElement>("[data-highlight-card]"));
}

function scrollPageRight(el: HTMLDivElement) {
  const cards = getCardElements(el);
  if (!cards.length) return;

  const last = cards[cards.length - 1];
  const end = Math.max(0, last.offsetLeft + last.offsetWidth - el.clientWidth);
  const page = Math.max(el.clientWidth - CARD_GAP, 1);
  const remaining = end - el.scrollLeft;
  const target = remaining <= page ? end : el.scrollLeft + page;

  el.scrollTo({ left: target, behavior: "smooth" });
}

function scrollPageLeft(el: HTMLDivElement) {
  const page = Math.max(el.clientWidth - CARD_GAP, 1);
  const target = el.scrollLeft <= page ? 0 : el.scrollLeft - page;
  el.scrollTo({ left: target, behavior: "smooth" });
}

function StarIcon() {
  return (
    <svg viewBox="0 0 23 22" fill="none" xmlns="http://www.w3.org/2000/svg" width="16" height="16" aria-hidden="true">
      <path d="M11.75 1L14.84 7.26L21.75 8.27L16.75 13.14L17.93 20.02L11.75 16.77L5.57 20.02L6.75 13.14L1.75 8.27L8.66 7.26L11.75 1Z" stroke="#FFAC33" fill="#FFAC33" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function TitleCard({ item }: { item: TitleItem }) {
  const href = `/card/${item.slug}?type=${item.kind}&id=${item.id}`;

  return (
    <Link
      href={href}
      data-highlight-card
      className="group w-[130px] shrink-0 snap-start sm:w-[154px]"
    >
      <div className="relative h-[186px] w-full overflow-hidden rounded bg-white/5 transition-transform duration-300 group-hover:-translate-y-1 sm:h-[220px]">
        <Image
          src={item.src}
          alt={`Cartaz ${item.title}`}
          fill
          sizes="(max-width: 640px) 130px, 154px"
          className="rounded object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </div>
      <div className="mt-2 px-0.5">
        <p className="mb-1.5 line-clamp-2 text-xs font-semibold leading-tight text-white transition-colors group-hover:text-[#4d9fff]">
          {item.title}
        </p>
        <div className="flex items-center gap-1">
          <StarIcon />
          <span className="text-xs text-white/65">{item.rating}</span>
        </div>
      </div>
    </Link>
  );
}

function TitleRow({ titles, label }: { titles: TitleItem[]; label: string }) {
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
  }, [updateScrollState, titles]);

  return (
    <div>
      <div className="mb-3 flex items-center justify-between gap-2">
        <h3 className="min-w-0 text-sm font-bold text-white md:text-base">{label}</h3>
        <a
          href="#"
          className="flex shrink-0 items-center gap-1 rounded-full px-2 py-1 text-xs font-bold text-white/80 transition-opacity duration-300 hover:text-white md:gap-1.5 md:px-3 md:py-1.5 md:text-sm"
        >
          ver mais
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-3 w-3 md:h-3.5 md:w-3.5" aria-hidden="true">
            <path d="M9.70498 6L8.29498 7.41L12.875 12L8.29498 16.59L9.70498 18L15.705 12L9.70498 6Z" />
          </svg>
        </a>
      </div>

      <div className="relative">
        <div
          ref={scrollRef}
          className="flex snap-x snap-proximity scroll-smooth gap-4 overflow-x-auto py-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {titles.map((item) => (
            <TitleCard key={item.id} item={item} />
          ))}
        </div>

        <CarouselArrowButton
          direction="left"
          onClick={() => {
            const el = scrollRef.current;
            if (el) scrollPageLeft(el);
          }}
          visible={canScrollLeft}
          size="sm"
          edge
          className="top-[93px] -translate-y-1/2 sm:top-[110px]"
        />
        <CarouselArrowButton
          direction="right"
          onClick={() => {
            const el = scrollRef.current;
            if (el) scrollPageRight(el);
          }}
          visible={canScrollRight}
          size="sm"
          edge
          className="top-[93px] -translate-y-1/2 sm:top-[110px]"
        />
      </div>
    </div>
  );
}

type WeeklyHighlightsProps = {
  streamingTitles: TitleItem[];
  cinemaTitles: TitleItem[];
};

export default function WeeklyHighlights({ streamingTitles, cinemaTitles }: WeeklyHighlightsProps) {
  return (
    <BlurReveal delay={0.5} duration={0.6} className="block w-full">
      <section
        className={cn(
          "relative overflow-hidden rounded-lg p-4 md:p-5",
          "border border-white/[0.06]",
          "bg-[rgba(25,25,25,0.84)] backdrop-blur-[42px]"
        )}
      >
        <BorderBeam lightColor="#4d9fff" lightWidth={220} duration={12} borderWidth={1} />

        <div className="relative flex flex-col gap-8 md:gap-10">
          <h2 className="text-xl font-bold text-white md:text-2xl">Destaques da semana</h2>
          <TitleRow titles={streamingTitles} label="Em alta no Streaming" />
          <TitleRow titles={cinemaTitles} label="Em cartaz no Cinema" />
        </div>
      </section>
    </BlurReveal>
  );
}
