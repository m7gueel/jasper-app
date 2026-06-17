"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { cn } from "@/lib/utils";
import { formatBirthDate, formatCpf, getBirthDateError, isValidBirthDate } from "@/lib/input-masks";
import {
  AUTH_INPUT_CLASS,
  AuthField,
  AuthModalShell,
  ChevronDownIcon,
  PasswordField,
  PrimaryButton,
  RegisterStepIndicator,
  RuleIcon,
} from "@/components/auth/auth-modal-ui";

type RegisterModalProps = {
  open: boolean;
  onClose: () => void;
  onOpenLogin?: () => void;
};

const GENDER_OPTIONS = [
  { value: "", label: "Selecione o seu gênero" },
  { value: "feminino", label: "Feminino" },
  { value: "masculino", label: "Masculino" },
  { value: "nao_informar", label: "Prefiro não informar" },
  { value: "outro", label: "Outro" },
];

function getPasswordRules(password: string) {
  return {
    minLength: password.length >= 8,
    uppercase: /[A-Z]/.test(password),
    lowercase: /[a-z]/.test(password),
    special: /[^A-Za-z0-9]/.test(password),
  };
}

export default function RegisterModal({ open, onClose, onOpenLogin }: RegisterModalProps) {
  const [step, setStep] = useState<1 | 2 | 3>(1);

  const [name, setName] = useState("");
  const [cpf, setCpf] = useState("");
  const [birthDate, setBirthDate] = useState("");
  const [gender, setGender] = useState("");

  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);

  const passwordRules = useMemo(() => getPasswordRules(password), [password]);
  const allPasswordRulesMet = Object.values(passwordRules).every(Boolean);
  const passwordsMatch = password.length > 0 && password === confirmPassword;

  const birthDateError = useMemo(() => getBirthDateError(birthDate), [birthDate]);

  const canAdvanceStep1 =
    name.trim().length > 0 && isValidBirthDate(birthDate) && gender.length > 0;
  const canAdvanceStep2 = email.trim().length > 0 && phone.trim().length > 0;
  const canSubmit =
    allPasswordRulesMet && passwordsMatch && acceptedTerms;

  useEffect(() => {
    if (!open) {
      setStep(1);
      setName("");
      setCpf("");
      setBirthDate("");
      setGender("");
      setEmail("");
      setPhone("");
      setPassword("");
      setConfirmPassword("");
      setShowPassword(false);
      setShowConfirmPassword(false);
      setAcceptedTerms(false);
    }
  }, [open]);

  const handleBack = () => {
    if (step === 1) {
      if (onOpenLogin) onOpenLogin();
      else onClose();
      return;
    }
    setStep((current) => (current === 3 ? 2 : 1));
  };

  const handleNext = () => {
    if (step === 1 && canAdvanceStep1) setStep(2);
    else if (step === 2 && canAdvanceStep2) setStep(3);
    else if (step === 3 && canSubmit) onClose();
  };

  return (
    <AuthModalShell open={open} onClose={onClose} title="Cadastre-se" onBack={handleBack}>
      <RegisterStepIndicator step={step} />

      <form
        className="flex w-full flex-col gap-4"
        onSubmit={(event) => {
          event.preventDefault();
          handleNext();
        }}
      >
        {step === 1 ? (
          <div className="flex flex-col gap-3.5">
            <AuthField label="Digite seu nome completo">
              <input
                type="text"
                name="nome"
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Nome Completo"
                autoComplete="name"
                className={AUTH_INPUT_CLASS}
              />
            </AuthField>

            <AuthField label="Digite seu CPF" optional>
              <input
                type="text"
                name="cpf"
                inputMode="numeric"
                value={cpf}
                onChange={(event) => setCpf(formatCpf(event.target.value))}
                placeholder="999.999.999-99"
                className={AUTH_INPUT_CLASS}
              />
            </AuthField>

            <AuthField label="Data de Nascimento">
              <input
                type="text"
                name="dataNascimento"
                inputMode="numeric"
                value={birthDate}
                onChange={(event) => setBirthDate(formatBirthDate(event.target.value))}
                placeholder="DD/MM/AAAA"
                className={cn(
                  AUTH_INPUT_CLASS,
                  birthDateError &&
                    "border-red-400/70 focus:border-red-400/70 focus-visible:border-red-400/70"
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
          </div>
        ) : null}

        {step === 2 ? (
          <div className="flex flex-col gap-3.5">
            <AuthField label="Digite seu e-mail">
              <input
                type="email"
                name="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="E-mail"
                autoComplete="email"
                className={AUTH_INPUT_CLASS}
              />
            </AuthField>

            <div className="flex flex-col gap-1">
              <AuthField label="Digite seu celular">
                <div className="flex gap-2">
                  <button
                    type="button"
                    className="flex h-[46px] shrink-0 cursor-pointer items-center gap-1 rounded-lg border border-[#4d9fff]/25 bg-[#1a1a1a] px-3 text-[13px] font-semibold text-[#4d9fff]"
                  >
                    BR +55
                    <ChevronDownIcon size={14} />
                  </button>
                  <input
                    type="tel"
                    name="telefone"
                    value={phone}
                    onChange={(event) => setPhone(event.target.value)}
                    placeholder="(__) _____-____"
                    autoComplete="tel"
                    className={cn(AUTH_INPUT_CLASS, "min-w-0 flex-1")}
                  />
                </div>
              </AuthField>
              <span className="pb-1 text-[12px] leading-snug text-white/55">
                Este número será usado na hora da compra para validar sua identidade
              </span>
            </div>
          </div>
        ) : null}

        {step === 3 ? (
          <div className="flex flex-col gap-3">
            <PasswordField
              label="Senha"
              name="senha"
              value={password}
              onChange={setPassword}
              placeholder="Informe sua senha"
              show={showPassword}
              onToggle={() => setShowPassword((value) => !value)}
            />

            <PasswordField
              label="Confirmar senha"
              name="confirmacaoSenha"
              value={confirmPassword}
              onChange={setConfirmPassword}
              placeholder="Confirme senha"
              show={showConfirmPassword}
              onToggle={() => setShowConfirmPassword((value) => !value)}
            />

            <div className="flex flex-col gap-2">
              {[
                { key: "minLength", label: "Possuir no mínimo de 8 caracteres", valid: passwordRules.minLength },
                { key: "uppercase", label: "Possuir ao menos uma letra maiúscula", valid: passwordRules.uppercase },
                { key: "lowercase", label: "Possuir ao menos uma letra minúscula", valid: passwordRules.lowercase },
                {
                  key: "special",
                  label: "Possuir ao menos um caractere especial (ex: @, #, $)",
                  valid: passwordRules.special,
                },
              ].map((rule) => (
                <div
                  key={rule.key}
                  className={cn(
                    "flex items-start gap-2 transition-opacity",
                    rule.valid ? "opacity-100" : "opacity-45"
                  )}
                >
                  <RuleIcon valid={rule.valid} />
                  <span className="text-[clamp(10px,2.5vw,12px)] leading-snug text-white/75">{rule.label}</span>
                </div>
              ))}
            </div>

            <label className="mt-1 flex cursor-pointer items-center gap-3">
              <button
                type="button"
                role="checkbox"
                aria-checked={acceptedTerms}
                onClick={() => setAcceptedTerms((value) => !value)}
                className={cn(
                  "flex h-5 w-5 shrink-0 cursor-pointer items-center justify-center rounded border transition-colors",
                  acceptedTerms
                    ? "border-[#4d9fff] bg-[#4d9fff] text-black"
                    : "border-white/25 bg-transparent text-transparent"
                )}
              >
                {acceptedTerms ? (
                  <svg viewBox="0 0 24 24" width={14} height={14} fill="currentColor">
                    <path d="M9 16.17 4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                  </svg>
                ) : null}
              </button>
              <span className="text-[13px] leading-snug text-white/70">
                Li e aceito os{" "}
                <Link
                  href="/terms?tipoTermo=termosDeServico"
                  className="font-semibold text-[#4d9fff] underline underline-offset-2 hover:text-[#6eb0ff]"
                >
                  Termos de uso
                </Link>{" "}
                e{" "}
                <Link
                  href="/terms?tipoTermo=politicaPrivacidade"
                  className="font-semibold text-[#4d9fff] underline underline-offset-2 hover:text-[#6eb0ff]"
                >
                  Termos de privacidade
                </Link>
              </span>
            </label>
          </div>
        ) : null}

        <PrimaryButton
          type="submit"
          disabled={
            step === 1 ? !canAdvanceStep1 : step === 2 ? !canAdvanceStep2 : !canSubmit
          }
        >
          {step === 3 ? "Cadastrar" : "Próximo"}
        </PrimaryButton>
      </form>
    </AuthModalShell>
  );
}
