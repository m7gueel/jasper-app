"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { BorderBeam } from "@/components/ui/border-beam";
import { BlurReveal } from "@/components/ui/blur-reveal";
import {
  AUTH_INPUT_CLASS,
  AuthField,
} from "@/components/auth/auth-modal-ui";
import { useCart } from "@/contexts/cart-context";
import { useSavedCards } from "@/contexts/saved-cards-context";
import { CardBrandIcon } from "@/components/CardBrandIcon";
import {
  detectCardBrand,
  formatCardExpiry,
  formatCardNumber,
  formatCpf,
  isValidCardExpiry,
  isValidCardNumber,
  isValidCpf,
  isValidEmail,
} from "@/lib/input-masks";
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

function formatCardGroupsForPreview(cardNumber: string): string[] {
  const digits = cardNumber.replace(/\D/g, "").slice(0, 16);

  return [0, 1, 2, 3].map((index) => {
    const chunk = digits.slice(index * 4, index * 4 + 4);
    if (chunk.length === 0) return "****";
    return `${chunk}${"*".repeat(4 - chunk.length)}`;
  });
}

function formatExpiryForCardPreview(expiry: string): string {
  const digits = expiry.replace(/\D/g, "").slice(0, 4);
  if (digits.length === 0) return "00/00";

  const month = digits.slice(0, 2).padEnd(2, "0");
  const year = digits.slice(2, 4).padEnd(2, "0");
  return `${month}/${year}`;
}

function formatCvvForCardPreview(cvv: string): string {
  const digits = cvv.replace(/\D/g, "");
  if (digits.length === 0) return "***";
  return "*".repeat(Math.min(digits.length, 4)).padEnd(3, "*");
}

function CardPreview({
  cardNumber,
  cardName,
  expiry,
  cvv,
}: {
  cardNumber: string;
  cardName: string;
  expiry: string;
  cvv: string;
}) {
  const groups = formatCardGroupsForPreview(cardNumber);
  const displayExpiry = formatExpiryForCardPreview(expiry);
  const displayCvv = formatCvvForCardPreview(cvv);

  return (
    <div className="w-full max-w-[340px] shrink-0 self-start lg:sticky lg:top-[88px]">
      <div className="relative aspect-[1.586/1] overflow-hidden rounded-2xl border border-white/[0.08] bg-gradient-to-br from-[#1f3b66] via-[#2a4f86] to-[#4d9fff] p-5 shadow-[0_20px_50px_rgba(0,0,0,0.35)]">
        <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-white/10 blur-2xl" />
        <div className="relative flex h-full flex-col justify-between">
          <div className="flex flex-wrap gap-x-3 gap-y-1 font-mono text-sm font-semibold tracking-[0.14em] text-white sm:text-[15px]">
            {groups.map((group, index) => (
              <span key={`card-group-${index}`} className="transition-all duration-150">
                {group}
              </span>
            ))}
          </div>

          <div className="flex items-end gap-6">
            <div className="min-w-0">
              <span className="block text-[10px] uppercase tracking-wide text-white/55">Validade</span>
              <span className="mt-1 block font-mono text-sm font-semibold text-white transition-all duration-150">
                {displayExpiry}
              </span>
            </div>
            <div>
              <span className="block text-[10px] uppercase tracking-wide text-white/55">CVV</span>
              <span className="mt-1 block font-mono text-sm font-semibold text-white transition-all duration-150">
                {displayCvv}
              </span>
            </div>
          </div>

          <span className="truncate text-sm font-semibold uppercase tracking-wide text-white transition-all duration-150">
            {cardName.trim() || "Nome impresso no cartão"}
          </span>
        </div>
      </div>
    </div>
  );
}

function SaveCardCheckbox({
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
      className="flex cursor-pointer items-center gap-3 border-none bg-transparent p-0 text-left"
    >
      <span
        className={cn(
          "flex h-5 w-5 shrink-0 items-center justify-center rounded border transition-colors",
          checked ? "border-[#4d9fff] bg-[#4d9fff]" : "border-white/25 bg-transparent"
        )}
      >
        {checked ? (
          <svg viewBox="0 0 16 16" width={12} height={12} fill="currentColor" className="text-black">
            <path d="M5.86339 10.5836L3.08339 7.80361L2.13672 8.74361L5.86339 12.4703L13.8634 4.47027L12.9234 3.53027L5.86339 10.5836Z" />
          </svg>
        ) : null}
      </span>
      <span className="text-sm text-white/80">Salvar cartão para próxima compra</span>
    </button>
  );
}

export default function NewCreditCardPageView() {
  const router = useRouter();
  const { items, totalQuantity, totalPrice } = useCart();
  const { addCard } = useSavedCards();

  const [cardNumber, setCardNumber] = useState("");
  const [cardName, setCardName] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [cpf, setCpf] = useState("");
  const [saveCard, setSaveCard] = useState(false);

  const isEmpty = items.length === 0;

  const cardNumberError = useMemo(() => {
    const digits = cardNumber.replace(/\D/g, "");
    if (digits.length < 13) return null;
    return isValidCardNumber(cardNumber) ? null : "Número de cartão inválido.";
  }, [cardNumber]);

  const cardBrand = useMemo(() => detectCardBrand(cardNumber), [cardNumber]);

  const cardNameError = useMemo(() => {
    if (cardName.trim().length === 0) return null;
    return cardName.trim().length >= 2 ? null : "O nome impresso no cartão é obrigatório";
  }, [cardName]);

  const expiryError = useMemo(() => {
    if (expiry.length < 5) return null;
    return isValidCardExpiry(expiry) ? null : "Validade inválida.";
  }, [expiry]);

  const cpfError = useMemo(() => {
    if (cpf.length < 14) return null;
    return isValidCpf(cpf) ? null : "CPF inválido";
  }, [cpf]);

  const canSubmit =
    isValidCardNumber(cardNumber) &&
    cardName.trim().length >= 2 &&
    isValidCardExpiry(expiry) &&
    cvv.replace(/\D/g, "").length >= 3 &&
    fullName.trim().length >= 2 &&
    isValidEmail(email) &&
    isValidCpf(cpf);

  function handleContinue() {
    if (!canSubmit) return;

    if (saveCard && cardBrand) {
      const digits = cardNumber.replace(/\D/g, "");
      addCard({
        brand: cardBrand,
        lastFour: digits.slice(-4),
        holderName: cardName.trim(),
        expiry,
      });
    }

    router.push("/checkout/payment");
  }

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
            <div className="flex items-center gap-2">
              <CreditCardIcon />
              <h1 className="text-xl font-bold text-white md:text-2xl">Novo cartão de crédito</h1>
            </div>
            <div className="flex items-center gap-2 rounded-full border border-[#4d9fff]/20 bg-[#4d9fff]/[0.08] px-3 py-1.5">
              <LockIcon />
              <span className="text-xs font-semibold text-[#4d9fff] md:text-sm">Compra Segura</span>
            </div>
          </div>
        </RevealBlock>

        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
            <RevealBlock delay={0.08} className="min-w-0 flex-1">
              <form
                className="flex flex-col gap-4"
                onSubmit={(event) => {
                  event.preventDefault();
                }}
              >
                <AuthField label="Número do cartão">
                  <div className="relative">
                    <input
                      type="text"
                      name="numero"
                      inputMode="numeric"
                      value={cardNumber}
                      onChange={(event) => setCardNumber(formatCardNumber(event.target.value))}
                      maxLength={19}
                      autoComplete="cc-number"
                      className={cn(
                        AUTH_INPUT_CLASS,
                        cardBrand && "pr-14",
                        cardNumberError &&
                          "border-red-400/70 focus:border-red-400/70 focus-visible:border-red-400/70"
                      )}
                    />
                    {cardBrand ? (
                      <CardBrandIcon
                        brand={cardBrand}
                        className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-white/45"
                      />
                    ) : null}
                  </div>
                  {cardNumberError ? (
                    <span className="mt-2 block text-xs text-red-400">{cardNumberError}</span>
                  ) : null}
                </AuthField>

                <AuthField label="Nome impresso no cartão">
                  <input
                    type="text"
                    name="nome"
                    value={cardName}
                    onChange={(event) => setCardName(event.target.value.toUpperCase())}
                    autoComplete="cc-name"
                    className={cn(
                      AUTH_INPUT_CLASS,
                      cardNameError &&
                        "border-red-400/70 focus:border-red-400/70 focus-visible:border-red-400/70"
                    )}
                  />
                  {cardNameError ? (
                    <span className="mt-2 block text-xs text-red-400">{cardNameError}</span>
                  ) : null}
                </AuthField>

                <div className="grid grid-cols-2 gap-4">
                  <AuthField label="Validade">
                    <input
                      type="text"
                      name="validade"
                      inputMode="numeric"
                      value={expiry}
                      onChange={(event) => setExpiry(formatCardExpiry(event.target.value))}
                      placeholder="MM/AA"
                      maxLength={5}
                      autoComplete="cc-exp"
                      className={cn(
                        AUTH_INPUT_CLASS,
                        expiryError &&
                          "border-red-400/70 focus:border-red-400/70 focus-visible:border-red-400/70"
                      )}
                    />
                    {expiryError ? (
                      <span className="mt-2 block text-xs text-red-400">{expiryError}</span>
                    ) : null}
                  </AuthField>

                  <AuthField label="CVV">
                    <input
                      type="text"
                      name="codigoVerificador"
                      inputMode="numeric"
                      value={cvv}
                      onChange={(event) =>
                        setCvv(event.target.value.replace(/\D/g, "").slice(0, 4))
                      }
                      maxLength={4}
                      autoComplete="cc-csc"
                      className={AUTH_INPUT_CLASS}
                    />
                  </AuthField>
                </div>

                <AuthField label="Nome completo">
                  <input
                    type="text"
                    name="nomeCompleto"
                    value={fullName}
                    onChange={(event) => setFullName(event.target.value)}
                    autoComplete="name"
                    className={AUTH_INPUT_CLASS}
                  />
                </AuthField>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <AuthField label="E-mail">
                    <input
                      type="email"
                      name="email"
                      value={email}
                      onChange={(event) => setEmail(event.target.value)}
                      autoComplete="email"
                      className={AUTH_INPUT_CLASS}
                    />
                  </AuthField>

                  <AuthField label="Digite seu CPF">
                    <input
                      type="text"
                      name="cpf"
                      inputMode="numeric"
                      value={cpf}
                      onChange={(event) => setCpf(formatCpf(event.target.value))}
                      placeholder="999.999.999-99"
                      autoComplete="off"
                      className={cn(
                        AUTH_INPUT_CLASS,
                        cpfError &&
                          "border-red-400/70 focus:border-red-400/70 focus-visible:border-red-400/70"
                      )}
                    />
                    {cpfError ? (
                      <span className="mt-2 block text-xs text-red-400">{cpfError}</span>
                    ) : null}
                  </AuthField>
                </div>
              </form>
            </RevealBlock>

            <CardPreview
              cardNumber={cardNumber}
              cardName={cardName}
              expiry={expiry}
              cvv={cvv}
            />
          </div>

          <RevealBlock delay={0.16} className="hidden lg:block">
            <aside className="sticky top-[88px] w-full">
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

                <div className="mt-5">
                  <SaveCardCheckbox checked={saveCard} onChange={setSaveCard} />
                </div>

                <div className="mt-6 space-y-3 border-t border-white/[0.06] pt-5">
                  <button
                    type="button"
                    disabled={!canSubmit}
                    onClick={handleContinue}
                    className={cn(
                      "flex h-[52px] w-full items-center justify-center rounded-xl border-none text-[15px] font-bold transition-colors",
                      canSubmit
                        ? "cursor-pointer bg-[#4d9fff] text-black hover:bg-[#6eb0ff]"
                        : "cursor-not-allowed bg-white/[0.08] text-white/30"
                    )}
                  >
                    Continuar para revisão
                  </button>
                  <button
                    type="button"
                    onClick={() => router.push("/checkout/payment")}
                    className="flex h-[52px] w-full cursor-pointer items-center justify-center rounded-xl border border-white/[0.12] bg-transparent text-[15px] font-semibold text-white transition-colors hover:border-white/[0.2] hover:bg-white/[0.04]"
                  >
                    Cancelar
                  </button>
                </div>
              </div>
            </aside>
          </RevealBlock>
        </div>

        <RevealBlock delay={0.24} className="mt-6 lg:hidden">
          <div className="relative overflow-hidden rounded-xl border border-white/[0.06] bg-[#232323] p-5">
            <h3 className="text-base font-bold text-white">Resumo</h3>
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
            <div className="mt-5">
              <SaveCardCheckbox checked={saveCard} onChange={setSaveCard} />
            </div>
            <div className="mt-6 space-y-3 border-t border-white/[0.06] pt-5">
              <button
                type="button"
                disabled={!canSubmit}
                onClick={handleContinue}
                className={cn(
                  "flex h-[52px] w-full items-center justify-center rounded-xl border-none text-[15px] font-bold transition-colors",
                  canSubmit
                    ? "cursor-pointer bg-[#4d9fff] text-black hover:bg-[#6eb0ff]"
                    : "cursor-not-allowed bg-white/[0.08] text-white/30"
                )}
              >
                Continuar para revisão
              </button>
              <button
                type="button"
                onClick={() => router.push("/checkout/payment")}
                className="flex h-[52px] w-full cursor-pointer items-center justify-center rounded-xl border border-white/[0.12] bg-transparent text-[15px] font-semibold text-white transition-colors hover:border-white/[0.2] hover:bg-white/[0.04]"
              >
                Cancelar
              </button>
            </div>
          </div>
        </RevealBlock>
      </div>
    </div>
  );
}
