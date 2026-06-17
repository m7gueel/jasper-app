"use client";

import { useState } from "react";
import Image from "next/image";
import { Play } from "lucide-react";

type Props = {
  title: string;
  youtubeId: string | null;
  backdrop: string | null;
  trailerQuery: string;
};

export default function TitleTrailer({ title, youtubeId, backdrop, trailerQuery }: Props) {
  const [playing, setPlaying] = useState(false);
  const fallbackUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(trailerQuery)}`;

  if (youtubeId && playing) {
    return (
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0`}
        title={`Trailer ${title}`}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        className="aspect-video w-full rounded-lg"
      />
    );
  }

  return (
    <div className="relative aspect-video overflow-hidden rounded-lg bg-black/50">
      {backdrop && (
        <Image src={backdrop} alt="" fill sizes="400px" className="object-cover opacity-50 blur-[1px]" />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-black/20" />
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
        {youtubeId ? (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            className="flex h-14 w-14 items-center justify-center rounded-full bg-[#4d9fff] text-black shadow-[0_8px_32px_rgba(77,159,255,0.45)] transition-transform hover:scale-105"
            aria-label={`Reproduzir trailer de ${title}`}
          >
            <Play className="h-6 w-6 fill-current pl-0.5" />
          </button>
        ) : (
          <a
            href={fallbackUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-14 w-14 items-center justify-center rounded-full bg-[#4d9fff] text-black shadow-[0_8px_32px_rgba(77,159,255,0.45)] transition-transform hover:scale-105"
            aria-label={`Ver trailer de ${title} no YouTube`}
          >
            <Play className="h-6 w-6 fill-current pl-0.5" />
          </a>
        )}
        <span className="text-xs text-white/70">
          {youtubeId ? "Assistir trailer" : "Buscar trailer no YouTube"}
        </span>
      </div>
    </div>
  );
}
