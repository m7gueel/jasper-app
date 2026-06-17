"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { CarouselArrowButton } from "@/components/CarouselArrowButton";
import type { CastMember } from "@/lib/media-detail";

const SCROLL_TOLERANCE = 4;

function CastMemberCard({
  name,
  role,
  image,
}: {
  name: string;
  role: string;
  image: string | null;
}) {
  const initials = name
    .split(" ")
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();

  return (
    <div className="w-[88px] shrink-0 snap-start md:w-[96px]">
      <div className="relative mx-auto h-[112px] w-[88px] overflow-hidden rounded-md bg-white/10 md:h-[120px] md:w-[96px]">
        {image ? (
          <Image src={image} alt={name} fill sizes="96px" className="object-cover" />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-xs font-bold text-white/40">
            {initials}
          </div>
        )}
      </div>
      <p className="mt-2 line-clamp-2 text-xs font-semibold leading-tight text-white">{name}</p>
      <p className="mt-1 line-clamp-2 text-[11px] leading-tight text-white/45">{role}</p>
    </div>
  );
}

export default function CastCarousel({ cast }: { cast: CastMember[] }) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const updateScrollState = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;

    setCanScrollLeft(el.scrollLeft > SCROLL_TOLERANCE);
    setCanScrollRight(
      el.scrollLeft + el.clientWidth < el.scrollWidth - SCROLL_TOLERANCE
    );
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
  }, [updateScrollState, cast]);

  const scroll = (direction: "left" | "right") => {
    scrollRef.current?.scrollBy({
      left: direction === "right" ? 280 : -280,
      behavior: "smooth",
    });
  };

  if (cast.length === 0) {
    return <p className="text-sm text-white/45">Elenco indisponível.</p>;
  }

  return (
    <div className="relative min-h-[168px]">
      <div
        ref={scrollRef}
        className="flex gap-4 overflow-x-auto pb-1 pr-12 snap-x snap-mandatory [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {cast.map((member) => (
          <CastMemberCard
            key={`${member.name}-${member.role}`}
            name={member.name}
            role={member.role}
            image={member.image}
          />
        ))}
      </div>

      {canScrollLeft && (
        <>
          <div
            aria-hidden
            className="pointer-events-none absolute inset-y-0 left-0 w-12 bg-gradient-to-r from-[#232323] to-transparent"
          />
          <CarouselArrowButton
            direction="left"
            onClick={() => scroll("left")}
            ariaLabel="Ver elenco anterior"
            edge
            className="top-[42%] -translate-y-1/2"
          />
        </>
      )}

      {canScrollRight && (
        <>
          <div
            aria-hidden
            className="pointer-events-none absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-[#232323] to-transparent"
          />
          <CarouselArrowButton
            direction="right"
            onClick={() => scroll("right")}
            ariaLabel="Ver mais elenco"
            edge
            className="top-[42%] -translate-y-1/2"
          />
        </>
      )}
    </div>
  );
}
