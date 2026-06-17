"use client";

import { useEffect, useState } from "react";
import {
  AUTH_INPUT_CLASS,
  AuthField,
  AuthModalShell,
  PrimaryButton,
} from "@/components/auth/auth-modal-ui";

type ForgotPasswordModalProps = {
  open: boolean;
  onClose: () => void;
  onOpenLogin?: () => void;
  onOpenRecoverCode?: () => void;
};

export default function ForgotPasswordModal({
  open,
  onClose,
  onOpenLogin,
  onOpenRecoverCode,
}: ForgotPasswordModalProps) {
  const [email, setEmail] = useState("");

  const canSubmit = email.trim().length > 0;

  useEffect(() => {
    if (!open) setEmail("");
  }, [open]);

  const handleBack = () => {
    if (onOpenLogin) onOpenLogin();
    else onClose();
  };

  return (
    <AuthModalShell open={open} onClose={onClose} title="Esqueci minha senha" onBack={handleBack}>
      <p className="w-full whitespace-pre-line text-center text-[14px] leading-relaxed text-white/75">
        Enviaremos um código de verificação para o e-mail cadastrado.{"\n"}
        Por favor, preencha o campo abaixo para prosseguir:
      </p>

      <form
        className="flex w-full flex-col"
        onSubmit={(event) => {
          event.preventDefault();
          if (!canSubmit) return;
          onClose();
        }}
      >
        <AuthField label="E-mail">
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

        <div className="mt-6 flex flex-col gap-3">
          <PrimaryButton type="submit" disabled={!canSubmit}>
            Continuar
          </PrimaryButton>

          <button
            type="button"
            onClick={onOpenRecoverCode}
            className="flex h-11 w-full cursor-pointer items-center justify-center rounded-xl border-none bg-transparent text-[15px] font-semibold text-[#4d9fff] transition-colors hover:text-[#6eb0ff]"
          >
            Já tenho o código
          </button>
        </div>
      </form>
    </AuthModalShell>
  );
}
