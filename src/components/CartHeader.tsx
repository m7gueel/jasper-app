"use client";

import SiteLogo from "@/components/SiteLogo";
import { useRouter } from "next/navigation";

function BackIcon() {
  return (
    <svg
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={20}
      height={20}
      fill="currentColor"
      className="shrink-0 rotate-180 text-[#eeeeee]"
    >
      <path d="M9.70498 6L8.29498 7.41L12.875 12L8.29498 16.59L9.70498 18L15.705 12L9.70498 6Z" />
    </svg>
  );
}

export default function CartHeader() {
  const router = useRouter();

  return (
    <nav className="fixed top-0 right-0 left-0 z-[10000] flex flex-col gap-2 bg-[#007bff] py-4">
      <div className="relative mx-auto flex w-full max-w-[1280px] items-center justify-between px-4 md:px-6">
        <button
          type="button"
          onClick={() => router.back()}
          className="flex cursor-pointer items-center gap-1.5 border-none bg-transparent p-0 text-sm font-semibold text-[#eeeeee] transition-opacity hover:opacity-80"
        >
          <BackIcon />
          Voltar
        </button>

        <SiteLogo size="sm" className="absolute left-1/2 -translate-x-1/2 md:text-[26px]" />

        <div className="w-[82px] shrink-0" aria-hidden="true" />
      </div>
    </nav>
  );
}
