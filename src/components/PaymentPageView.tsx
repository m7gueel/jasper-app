"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { CardBrandImage } from "@/components/CardBrandImage";
import { BorderBeam } from "@/components/ui/border-beam";
import { BlurReveal } from "@/components/ui/blur-reveal";
import { useCart } from "@/contexts/cart-context";
import { useSavedCards, type SavedCard } from "@/contexts/saved-cards-context";
import { formatSavedCardLabel } from "@/lib/card-brands";
import { formatSubscriptionPrice } from "@/lib/subscriptions";
import { cn } from "@/lib/utils";

type PaymentMethod = "pix" | `saved:${string}`;

function LockIcon() {
  return (
    <svg
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 20 20"
      fill="none"
      width={18}
      height={18}
      className="shrink-0 text-[#4d9fff]"
    >
      <path
        d="M15.0007 7.08333H14.1673V5.41667C14.1673 3.11667 12.3007 1.25 10.0007 1.25C7.70065 1.25 5.83398 3.11667 5.83398 5.41667V7.08333H5.00065C4.08398 7.08333 3.33398 7.83333 3.33398 8.75V17.0833C3.33398 18 4.08398 18.75 5.00065 18.75H15.0007C15.9173 18.75 16.6673 18 16.6673 17.0833V8.75C16.6673 7.83333 15.9173 7.08333 15.0007 7.08333ZM7.50065 5.41667C7.50065 4.03333 8.61732 2.91667 10.0007 2.91667C11.384 2.91667 12.5007 4.03333 12.5007 5.41667V7.08333H7.50065V5.41667ZM15.0007 17.0833H5.00065V8.75H15.0007V17.0833ZM10.0007 14.5833C10.9173 14.5833 11.6673 13.8333 11.6673 12.9167C11.6673 12 10.9173 11.25 10.0007 11.25C9.08398 11.25 8.33398 12 8.33398 12.9167C8.33398 13.8333 9.08398 14.5833 10.0007 14.5833Z"
        fill="currentColor"
      />
    </svg>
  );
}

function ChevronIcon() {
  return (
    <svg
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={24}
      height={24}
      fill="currentColor"
      className="shrink-0 text-white/80"
    >
      <path d="M9.70498 6L8.29498 7.41L12.875 12L8.29498 16.59L9.70498 18L15.705 12L9.70498 6Z" />
    </svg>
  );
}

function CreditCardIcon() {
  return (
    <svg
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={24}
      height={24}
      fill="currentColor"
      className="shrink-0 text-white"
    >
      <path d="M20 4H4C2.89 4 2.01 4.89 2.01 6L2 18C2 19.11 2.89 20 4 20H20C21.11 20 22 19.11 22 18V6C22 4.89 21.11 4 20 4ZM20 18H4V12H20V18ZM20 8H4V6H20V8Z" />
    </svg>
  );
}

function PixIcon() {
  return (
    <Image
      src="/pix.png"
      alt=""
      width={24}
      height={24}
      className="h-6 w-6 shrink-0 object-contain"
      aria-hidden
    />
  );
}

function RevealBlock({
  children,
  delay,
  className,
}: {
  children: React.ReactNode;
  delay: number;
  className?: string;
}) {
  return (
    <BlurReveal
      immediate
      delay={delay}
      duration={0.55}
      className={cn("block w-full min-w-0", className)}
    >
      {children}
    </BlurReveal>
  );
}

function SavedCardOption({
  card,
  selected,
  onSelect,
}: {
  card: SavedCard;
  selected: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className={cn(
        "flex w-full cursor-pointer items-center justify-between gap-4 rounded-xl border p-4 text-left transition-colors md:p-5",
        selected
          ? "border-[#4d9fff] bg-[#4d9fff]/[0.08]"
          : "border-white/[0.06] bg-[#232323] hover:border-white/[0.12]"
      )}
    >
      <div className="flex min-w-0 items-center gap-3">
        <CardBrandImage brand={card.brand} />
        <span className="truncate text-sm font-semibold text-white md:text-base">
          {formatSavedCardLabel(card.brand, card.lastFour)}
        </span>
      </div>
      <ChevronIcon />
    </button>
  );
}

function PaymentMethodOption({
  selected,
  onSelect,
  icon,
  label,
}: {
  selected: boolean;
  onSelect: () => void;
  icon: React.ReactNode;
  label: string;
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className={cn(
        "flex w-full cursor-pointer items-center justify-between gap-4 rounded-xl border p-4 text-left transition-colors md:p-5",
        selected
          ? "border-[#4d9fff] bg-[#4d9fff]/[0.08]"
          : "border-white/[0.06] bg-[#232323] hover:border-white/[0.12]"
      )}
    >
      <div className="flex min-w-0 items-center gap-3">
        {icon}
        <span className="text-sm font-semibold text-white md:text-base">{label}</span>
      </div>
      <ChevronIcon />
    </button>
  );
}

function PaymentSummary({
  totalQuantity,
  totalPrice,
  canContinue,
  className,
}: {
  totalQuantity: number;
  totalPrice: number;
  canContinue: boolean;
  className?: string;
}) {
  return (
    <aside className={cn("w-full", className)}>
      <div className="relative overflow-hidden rounded-xl border border-white/[0.06] bg-[#232323] p-5 md:p-6">
        <BorderBeam lightColor="#4d9fff" lightWidth={180} duration={14} borderWidth={1} />

        <h3 className="text-base font-bold text-white md:text-lg">Resumo</h3>

        <div className="mt-5 space-y-4">
          <div className="flex items-center justify-between gap-4">
            <span className="text-sm text-white/55">Qtd. Produto(s)</span>
            <span className="text-sm font-semibold text-white">{totalQuantity}</span>
          </div>
          <div className="flex items-center justify-between gap-4">
            <span className="text-sm text-white/55">Valor Total</span>
            <span className="text-lg font-bold text-[#4d9fff]">
              {formatSubscriptionPrice(totalPrice)}
            </span>
          </div>
        </div>

        <div className="mt-6 border-t border-white/[0.06] pt-5">
          <button
            type="button"
            disabled={!canContinue}
            className={cn(
              "flex h-[52px] w-full items-center justify-center rounded-xl border-none text-[15px] font-bold transition-colors",
              canContinue
                ? "cursor-pointer bg-[#4d9fff] text-black hover:bg-[#6eb0ff]"
                : "cursor-not-allowed bg-white/[0.08] text-white/30"
            )}
          >
            Continuar para revisão
          </button>
        </div>
      </div>
    </aside>
  );
}

export default function PaymentPageView() {
  const router = useRouter();
  const { items, totalQuantity, totalPrice } = useCart();
  const { cards: savedCards } = useSavedCards();
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethod | null>(null);

  const isEmpty = items.length === 0;
  const canContinue = !isEmpty && selectedMethod !== null;

  useEffect(() => {
    if (isEmpty) {
      router.replace("/cart");
    }
  }, [isEmpty, router]);

  if (isEmpty) {
    return null;
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#141414] pt-[72px]">
      <div className="mx-auto flex w-full max-w-[1280px] flex-1 flex-col px-4 pb-10 md:px-6 lg:pb-16">
        <RevealBlock delay={0}>
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4 pt-6 md:mb-8 md:pt-8">
            <h1 className="text-xl font-bold text-white md:text-2xl">Forma de pagamento</h1>
            <div className="flex items-center gap-2 rounded-full border border-[#4d9fff]/20 bg-[#4d9fff]/[0.08] px-3 py-1.5">
              <LockIcon />
              <span className="text-xs font-semibold text-[#4d9fff] md:text-sm">Compra Segura</span>
            </div>
          </div>
        </RevealBlock>

        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-8">
          <RevealBlock delay={0.08}>
            <section className="w-full space-y-4">
              {savedCards.map((card) => (
                <SavedCardOption
                  key={card.id}
                  card={card}
                  selected={selectedMethod === `saved:${card.id}`}
                  onSelect={() => setSelectedMethod(`saved:${card.id}`)}
                />
              ))}
              <PaymentMethodOption
                selected={false}
                onSelect={() => router.push("/checkout/card")}
                icon={<CreditCardIcon />}
                label="Novo cartão de crédito"
              />
              <PaymentMethodOption
                selected={selectedMethod === "pix"}
                onSelect={() => setSelectedMethod("pix")}
                icon={<PixIcon />}
                label="Pix"
              />
            </section>
          </RevealBlock>

          <RevealBlock delay={0.16} className="hidden lg:block">
            <PaymentSummary
              totalQuantity={totalQuantity}
              totalPrice={totalPrice}
              canContinue={canContinue}
              className="sticky top-[88px]"
            />
          </RevealBlock>
        </div>

        <RevealBlock delay={0.24} className="mt-6 lg:hidden">
          <PaymentSummary
            totalQuantity={totalQuantity}
            totalPrice={totalPrice}
            canContinue={canContinue}
          />
        </RevealBlock>
      </div>
    </div>
  );
}
