"use client";

import { useState } from "react";
import { JasperMarkIcon } from "@/components/icons/JasperMarkIcon";
import { cn } from "@/lib/utils";

export default function TitleReviewForm() {
  const [text, setText] = useState("");
  const [rating, setRating] = useState<number | null>(null);

  const canSubmit = text.trim().length > 0 && rating !== null;

  return (
    <div className="rounded-xl bg-[#232323] p-5 md:p-6">
      <h2 className="mb-4 text-sm font-bold text-white md:text-base">Fazer minha resenha</h2>
      <textarea
        name="comentario"
        placeholder="Escreva sua avaliação"
        value={text}
        onChange={(e) => setText(e.target.value)}
        className="min-h-[120px] w-full resize-none rounded-lg border border-white/[0.08] bg-[#1a1a1a] px-4 py-3 text-sm text-white placeholder:text-white/35 outline-none transition-colors focus:border-[#4d9fff]/40"
      />
      <div className="my-4 h-px bg-white/[0.06]" />
      <div className="flex flex-wrap items-center justify-end gap-6 md:gap-10">
        <div className="flex items-center gap-3">
          {[1, 2, 3, 4, 5].map((value) => (
            <button
              key={value}
              type="button"
              aria-label={`Nota ${value} de 5`}
              onClick={() => setRating(value)}
              className="transition-transform hover:scale-110"
            >
              <JasperMarkIcon
                size={18}
                className={cn(
                  "text-[#FFAC33]",
                  rating !== null && value <= rating ? "opacity-100" : "opacity-35"
                )}
              />
            </button>
          ))}
        </div>
        <button
          type="button"
          disabled={!canSubmit}
          className={cn(
            "rounded-lg px-6 py-2.5 text-sm font-semibold transition-all",
            canSubmit
              ? "bg-[#4d9fff] text-black hover:bg-[#6eb0ff]"
              : "cursor-not-allowed bg-white/10 text-white/35"
          )}
        >
          Enviar
        </button>
      </div>
    </div>
  );
}
