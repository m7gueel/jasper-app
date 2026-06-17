"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Minus, Plus, Trash2 } from "lucide-react";
import { BorderBeam } from "@/components/ui/border-beam";
import { BlurReveal } from "@/components/ui/blur-reveal";
import { type CartItem, useCart } from "@/contexts/cart-context";
import { formatSubscriptionPrice } from "@/lib/subscriptions";
import { cn } from "@/lib/utils";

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

function CartEmptyState() {
  return (
    <div className="flex min-h-[280px] flex-col items-center justify-center rounded-xl border border-white/[0.06] bg-[#232323] px-6 py-14 text-center md:min-h-[360px]">
      <h2 className="text-lg font-bold text-white md:text-xl">Sua sacola está vazia</h2>
      <p className="mt-3 text-sm text-white/55">
        Adicione itens à sacola{" "}
        <Link
          href="/"
          className="font-semibold text-[#4d9fff] no-underline transition-colors hover:text-[#6eb0ff]"
        >
          clicando aqui
        </Link>
      </p>
    </div>
  );
}

function QuantityStepper({
  quantity,
  onDecrease,
  onIncrease,
}: {
  quantity: number;
  onDecrease: () => void;
  onIncrease: () => void;
}) {
  return (
    <div className="flex items-center gap-1 rounded-lg border border-white/[0.08] bg-[#1a1a1a] p-1">
      <button
        type="button"
        aria-label="Diminuir quantidade"
        onClick={onDecrease}
        className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-md border-none bg-transparent text-white/70 transition-colors hover:bg-white/[0.06] hover:text-white"
      >
        <Minus className="h-4 w-4" strokeWidth={2} />
      </button>
      <span className="min-w-[2rem] text-center text-sm font-semibold text-white">{quantity}</span>
      <button
        type="button"
        aria-label="Aumentar quantidade"
        onClick={onIncrease}
        className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-md border-none bg-transparent text-white/70 transition-colors hover:bg-white/[0.06] hover:text-white"
      >
        <Plus className="h-4 w-4" strokeWidth={2} />
      </button>
    </div>
  );
}

function CartItemRow({
  item,
  onUpdateQuantity,
  onRemove,
}: {
  item: CartItem;
  onUpdateQuantity: (quantity: number) => void;
  onRemove: () => void;
}) {
  const lineTotal = item.price * item.quantity;

  return (
    <article className="flex gap-4 rounded-xl border border-white/[0.06] bg-[#232323] p-4 md:gap-5 md:p-5">
      <Link
        href={`/subscription/${item.subscriptionSlug}`}
        className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-white/[0.06] md:h-20 md:w-20"
      >
        <Image src={item.cover} alt={item.name} fill sizes="80px" className="object-cover" />
      </Link>

      <div className="flex min-w-0 flex-1 flex-col gap-3">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <Link
              href={`/subscription/${item.subscriptionSlug}`}
              className="block truncate text-sm font-bold text-white no-underline transition-colors hover:text-[#4d9fff] md:text-base"
            >
              {item.name}
            </Link>
            <span className="mt-0.5 block text-xs text-white/50 md:text-sm">{item.planName}</span>
          </div>

          <button
            type="button"
            aria-label={`Remover ${item.name} da sacola`}
            onClick={onRemove}
            className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg border-none bg-transparent text-white/40 transition-colors hover:bg-white/[0.06] hover:text-white/80"
          >
            <Trash2 className="h-4 w-4" strokeWidth={1.75} />
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <QuantityStepper
            quantity={item.quantity}
            onDecrease={() => onUpdateQuantity(item.quantity - 1)}
            onIncrease={() => onUpdateQuantity(item.quantity + 1)}
          />

          <div className="text-right">
            <span className="block text-base font-bold text-[#4d9fff] md:text-lg">
              {formatSubscriptionPrice(lineTotal)}
            </span>
            {item.quantity > 1 && (
              <span className="text-xs text-white/40">
                {formatSubscriptionPrice(item.price)} cada
              </span>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

function CheckIcon() {
  return (
    <svg
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 16 16"
      width={14}
      height={14}
      fill="currentColor"
      className="text-black"
    >
      <path d="M5.86339 10.5836L3.08339 7.80361L2.13672 8.74361L5.86339 12.4703L13.8634 4.47027L12.9234 3.53027L5.86339 10.5836Z" />
    </svg>
  );
}

function TermsCheckbox({
  checked,
  onChange,
}: {
  checked: boolean;
  onChange: (checked: boolean) => void;
}) {
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className="flex w-full cursor-pointer items-start gap-3 border-none bg-transparent p-0 text-left"
    >
      <span
        className={cn(
          "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded",
          checked ? "bg-[#4d9fff]" : "border border-white/25 bg-transparent"
        )}
      >
        {checked ? <CheckIcon /> : null}
      </span>
      <span className="text-sm leading-snug text-white/80">
        Eu li e concordo com os{" "}
        <Link
          href="/terms"
          onClick={(event) => event.stopPropagation()}
          className="font-semibold text-[#4d9fff] underline transition-colors hover:text-[#6eb0ff]"
        >
          Termos e Condições
        </Link>{" "}
        das assinaturas
      </span>
    </button>
  );
}

function CartSummary({
  totalQuantity,
  totalPrice,
  className,
}: {
  totalQuantity: number;
  totalPrice: number;
  className?: string;
}) {
  const router = useRouter();
  const [termsAccepted, setTermsAccepted] = useState(false);
  const isEmpty = totalQuantity === 0;
  const canCheckout = !isEmpty && termsAccepted;

  const handleCheckout = () => {
    if (!canCheckout) return;
    router.push("/checkout/complete-registration");
  };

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

        {!isEmpty && (
          <div className="mt-5">
            <TermsCheckbox checked={termsAccepted} onChange={setTermsAccepted} />
          </div>
        )}

        <div className="mt-6 border-t border-white/[0.06] pt-5">
          <button
            type="button"
            disabled={!canCheckout}
            onClick={handleCheckout}
            className={cn(
              "flex h-[52px] w-full items-center justify-center rounded-xl border-none text-[15px] font-bold transition-colors",
              canCheckout
                ? "cursor-pointer bg-[#4d9fff] text-black hover:bg-[#6eb0ff]"
                : "cursor-not-allowed bg-white/[0.08] text-white/30"
            )}
          >
            Continuar para pagamento
          </button>
        </div>
      </div>
    </aside>
  );
}

export default function CartPageView() {
  const { items, totalQuantity, totalPrice, updateQuantity, removeItem } = useCart();
  const isEmpty = items.length === 0;

  return (
    <div className="flex min-h-screen flex-col bg-[#141414] pt-[72px]">
      <div className="mx-auto flex w-full max-w-[1280px] flex-1 flex-col px-4 pb-10 md:px-6 lg:pb-16">
        <RevealBlock delay={0}>
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4 pt-6 md:mb-8 md:pt-8">
            <h1 className="text-xl font-bold text-white md:text-2xl">Minha Sacola</h1>
            <div className="flex items-center gap-2 rounded-full border border-[#4d9fff]/20 bg-[#4d9fff]/[0.08] px-3 py-1.5">
              <LockIcon />
              <span className="text-xs font-semibold text-[#4d9fff] md:text-sm">Compra Segura</span>
            </div>
          </div>
        </RevealBlock>

        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-8">
          <RevealBlock delay={0.08}>
            <section className="w-full">
              {isEmpty ? (
                <CartEmptyState />
              ) : (
                <div className="space-y-4">
                  {items.map((item) => (
                    <CartItemRow
                      key={item.key}
                      item={item}
                      onUpdateQuantity={(quantity) => updateQuantity(item.key, quantity)}
                      onRemove={() => removeItem(item.key)}
                    />
                  ))}
                </div>
              )}
            </section>
          </RevealBlock>

          <RevealBlock delay={0.16} className="hidden lg:block">
            <CartSummary
              totalQuantity={totalQuantity}
              totalPrice={totalPrice}
              className="sticky top-[88px]"
            />
          </RevealBlock>
        </div>

        {!isEmpty && (
          <RevealBlock delay={0.24} className="mt-6 lg:hidden">
            <CartSummary totalQuantity={totalQuantity} totalPrice={totalPrice} />
          </RevealBlock>
        )}
      </div>
    </div>
  );
}
