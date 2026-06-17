"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  formatBirthDate,
  formatCpf,
  formatPhone,
  getBirthDateError,
  isCompletePhone,
  isValidBirthDate,
  isValidCpf,
} from "@/lib/input-masks";
import {
  AUTH_INPUT_CLASS,
  AuthField,
  ChevronDownIcon,
  PrimaryButton,
} from "@/components/auth/auth-modal-ui";
import { BlurReveal } from "@/components/ui/blur-reveal";

const GENDER_OPTIONS = [
  { value: "", label: "Selecione o seu gênero" },
  { value: "feminino", label: "Feminino" },
  { value: "masculino", label: "Masculino" },
  { value: "nao_informar", label: "Prefiro não informar" },
  { value: "outro", label: "Outro" },
];

export default function CompleteRegistrationView() {
  const router = useRouter();
  const [cpf, setCpf] = useState("");
  const [phone, setPhone] = useState("");
  const [birthDate, setBirthDate] = useState("");
  const [gender, setGender] = useState("");

  const cpfError = useMemo(() => {
    if (cpf.length < 14) return null;
    return isValidCpf(cpf) ? null : "CPF inválido";
  }, [cpf]);

  const birthDateError = useMemo(() => getBirthDateError(birthDate), [birthDate]);

  const canSubmit =
    isValidCpf(cpf) &&
    isCompletePhone(phone) &&
    isValidBirthDate(birthDate) &&
    gender.length > 0;

  return (
    <div className="flex min-h-screen flex-col bg-[#141414] pt-[72px]">
      <div className="mx-auto flex w-full max-w-[700px] flex-1 flex-col px-4 pb-10 md:px-6 lg:pb-16">
        <BlurReveal immediate delay={0} duration={0.55} className="block w-full">
          <div className="pt-6 md:pt-8">
            <h1 className="text-xl font-bold text-white md:text-2xl">Complete seu cadastro</h1>
            <p className="mt-2 text-sm text-white/55 md:text-[15px]">
              Para finalizar seu cadastro, preencha os campos abaixo:
            </p>
          </div>
        </BlurReveal>

        <BlurReveal immediate delay={0.08} duration={0.55} className="mt-8 block w-full">
          <form
            className="flex w-full flex-col gap-4"
            onSubmit={(event) => {
              event.preventDefault();
              if (!canSubmit) return;
              router.push("/checkout/payment");
            }}
          >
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
                  cpfError && "border-red-400/70 focus:border-red-400/70 focus-visible:border-red-400/70"
                )}
              />
              {cpfError ? (
                <span className="mt-2 block text-xs text-red-400">{cpfError}</span>
              ) : null}
            </AuthField>

            <div className="flex flex-col gap-1">
              <AuthField label="Digite seu celular">
                <div className="flex gap-2">
                  <button
                    type="button"
                    className="flex h-[52px] shrink-0 cursor-pointer items-center gap-1 rounded-lg border border-[#4d9fff]/25 bg-[#1a1a1a] px-3 text-[13px] font-semibold text-[#4d9fff]"
                  >
                    BR +55
                    <ChevronDownIcon size={14} />
                  </button>
                  <input
                    type="tel"
                    name="telefone"
                    inputMode="numeric"
                    value={phone}
                    onChange={(event) => setPhone(formatPhone(event.target.value))}
                    placeholder="(__) _____-____"
                    autoComplete="tel"
                    className={cn(AUTH_INPUT_CLASS, "min-w-0 flex-1")}
                  />
                </div>
              </AuthField>
              <span className="pb-3 text-xs leading-snug text-white/55">
                Este número será usado na hora da compra para validar sua identidade
              </span>
            </div>

            <AuthField label="Data de Nascimento">
              <input
                type="text"
                name="dataNascimento"
                inputMode="numeric"
                value={birthDate}
                onChange={(event) => setBirthDate(formatBirthDate(event.target.value))}
                placeholder="DD/MM/AAAA"
                autoComplete="bday"
                className={cn(
                  AUTH_INPUT_CLASS,
                  birthDateError && "border-red-400/70 focus:border-red-400/70 focus-visible:border-red-400/70"
                )}
              />
              {birthDateError ? (
                <span className="mt-2 block text-xs text-red-400">{birthDateError}</span>
              ) : null}
            </AuthField>

            <AuthField label="Gênero">
              <div className="relative">
                <select
                  name="tipoGeneroID"
                  value={gender}
                  onChange={(event) => setGender(event.target.value)}
                  className={cn(
                    AUTH_INPUT_CLASS,
                    "cursor-pointer appearance-none pr-10",
                    !gender && "text-white/30"
                  )}
                >
                  {GENDER_OPTIONS.map((option) => (
                    <option key={option.value || "empty"} value={option.value} className="bg-[#232323] text-white">
                      {option.label}
                    </option>
                  ))}
                </select>
                <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#eeeeee]">
                  <ChevronDownIcon />
                </span>
              </div>
            </AuthField>

            <div className="pt-2">
              <PrimaryButton type="submit" disabled={!canSubmit}>
                Finalizar cadastro
              </PrimaryButton>
            </div>
          </form>
        </BlurReveal>
      </div>
    </div>
  );
}
