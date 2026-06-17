"use client";

import Image from "next/image";
import Link from "next/link";
import { forwardRef } from "react";
import type { SearchResult } from "@/lib/search-catalog";

type SearchResultsPanelProps = {
  query: string;
  results: SearchResult[];
  topOffset: number;
};

function SearchResultCard({ item }: { item: SearchResult }) {
  const content = (
    <div className="relative flex w-[200px] shrink-0 flex-col gap-3 sm:w-[220px]">
      <div className="relative aspect-square overflow-hidden rounded-xl bg-white/[0.07]">
        <Image
          src={item.image}
          alt={item.name}
          fill
          sizes="220px"
          className="object-cover"
        />
        {item.badge ? (
          <div className="absolute right-2 top-2 rounded-md bg-[#48d9d3] px-2 py-0.5">
            <span className="text-[11px] font-bold text-[#082c2b]">{item.badge}</span>
          </div>
        ) : null}
      </div>
      <div className="flex flex-col gap-1 px-0.5">
        <span className="text-xs text-white/60">{item.category}</span>
        <span className="text-sm font-semibold text-white">{item.name}</span>
      </div>
    </div>
  );

  if (item.href) {
    return (
      <Link href={item.href} className="no-underline transition-opacity hover:opacity-85">
        {content}
      </Link>
    );
  }

  return content;
}

const SearchResultsPanel = forwardRef<HTMLDivElement, SearchResultsPanelProps>(
  function SearchResultsPanel({ query, results, topOffset }, ref) {
    if (!query.trim()) return null;

    return (
      <div
        ref={ref}
        className="fixed left-0 right-0 z-[9999] border-b border-white/10 bg-[#111111] shadow-lg"
        style={{ top: topOffset }}
      >
      <div className="mx-auto flex max-w-[1280px] flex-col gap-4 px-6 py-5">
        <div className="flex flex-wrap items-baseline gap-2">
          <h4 className="text-base font-bold text-white">Resultado da busca por:</h4>
          <span className="text-base text-white/70">{query}</span>
        </div>

        {results.length > 0 ? (
          <div className="overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <div className="flex min-w-min gap-4 px-0.5">
              {results.map((item) => (
                <SearchResultCard key={item.id} item={item} />
              ))}
            </div>
          </div>
        ) : (
          <p className="text-sm text-white/60">Nenhum produto ou plano encontrado para &quot;{query}&quot;.</p>
        )}
      </div>
      </div>
    );
  },
);

export default SearchResultsPanel;
