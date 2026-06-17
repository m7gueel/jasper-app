"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { CarouselArrowButton } from "@/components/CarouselArrowButton";
import type { TitleItem } from "@/lib/highlights";

function StarIcon() {
  return (
    <svg viewBox="0 0 23 22" fill="none" xmlns="http://www.w3.org/2000/svg" width="14" height="14" aria-hidden="true">
      <path
        d="M11.75 1L14.84 7.26L21.75 8.27L16.75 13.14L17.93 20.02L11.75 16.77L5.57 20.02L6.75 13.14L1.75 8.27L8.66 7.26L11.75 1Z"
        stroke="#FFAC33"
        fill="#FFAC33"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function RecCard({ item }: { item: TitleItem }) {
  const href = `/card/${item.slug}?type=${item.kind}&id=${item.id}`;

  return (
    <Link href={href} className="group w-[130px] shrink-0 snap-start sm:w-[154px]">
      <div className="relative h-[186px] w-full overflow-hidden rounded-md bg-white/5 transition-transform duration-300 group-hover:-translate-y-1 sm:h-[220px]">
        <Image
          src={item.src}
          alt={`Cartaz ${item.title}`}
          fill
          sizes="154px"
          className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </div>
      <p className="mt-2 line-clamp-2 text-xs font-semibold leading-tight text-white transition-colors group-hover:text-[#4d9fff]">
        {item.title}
      </p>
      <div className="mt-1 flex items-center gap-1">
        <StarIcon />
        <span className="text-[11px] font-medium text-white/70">{item.rating}</span>
      </div>
    </Link>
  );
}

export default function TitleRecommendations({ items }: { items: TitleItem[] }) {
  const scrollRef = useRef<HTMLDivElement>(null);

  if (items.length === 0) return null;

  const scroll = (direction: "left" | "right") => {
    scrollRef.current?.scrollBy({
      left: direction === "right" ? 320 : -320,
      behavior: "smooth",
    });
  };

  return (
    <section className="rounded-xl bg-[#232323] p-5 md:p-6">
      <h2 className="mb-4 text-sm font-bold text-white md:text-base">Outras recomendações</h2>
      <div className="relative">
        <div
          ref={scrollRef}
          className="flex gap-4 overflow-x-auto pb-1 snap-x snap-mandatory [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {items.map((item) => (
            <RecCard key={`${item.kind}-${item.id}`} item={item} />
          ))}
        </div>
        <CarouselArrowButton
          direction="right"
          onClick={() => scroll("right")}
          ariaLabel="Próximos títulos"
          edge
          className="top-[42%] -translate-y-1/2"
        />
      </div>
    </section>
  );
}
