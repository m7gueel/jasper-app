"use client";

import { Bookmark, Eye, Heart, MessageSquarePlus } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

const actions = [
  { id: "save", label: "Salvar", icon: Bookmark },
  { id: "like", label: "Curtir", icon: Heart },
  { id: "review", label: "Escrever sua crítica", icon: MessageSquarePlus },
  { id: "watched", label: "Marcar como visto", icon: Eye },
] as const;

export default function TitleActions() {
  const [active, setActive] = useState<Record<string, boolean>>({});

  return (
    <div className="flex flex-wrap items-start justify-center gap-8 lg:justify-start lg:gap-10">
      {actions.map(({ id, label, icon: Icon }) => {
        const isActive = active[id];

        return (
          <button
            key={id}
            type="button"
            onClick={() => setActive((prev) => ({ ...prev, [id]: !prev[id] }))}
            className="group flex w-[70px] flex-col items-center gap-3 text-white/80 transition-colors hover:text-white"
          >
            <span
              className={cn(
                "flex h-12 w-12 items-center justify-center rounded-full transition-all",
                isActive
                  ? "bg-[#4d9fff]/15 text-[#4d9fff]"
                  : "bg-white/[0.06] text-white/90 group-hover:bg-white/[0.1]"
              )}
            >
              <Icon className="h-[22px] w-[22px]" strokeWidth={1.75} />
            </span>
            <span className="max-w-[70px] text-center text-[11px] font-medium leading-tight text-white/55 group-hover:text-white/75">
              {label}
            </span>
          </button>
        );
      })}
    </div>
  );
}
