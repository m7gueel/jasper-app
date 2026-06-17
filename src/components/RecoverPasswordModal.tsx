"use client";

import { useEffect, useState } from "react";
import {
  AUTH_INPUT_CLASS,
  AuthField,
  AuthModalShell,
  PrimaryButton,
  RecoverStepIndicator,
} from "@/components/auth/auth-modal-ui";

type RecoverPasswordModalProps = {
  open: boolean;
  onClose: () => void;
  onOpenForgotPassword?: () => void;
  onOpenLogin?: () => void;
};

export default function RecoverPasswordModal({
  open,
  onClose,
  onOpenForgotPassword,
  onOpenLogin,
}: RecoverPasswordModalProps) {
  const [email, setEmail] = useState("");
  const [token, setToken] = useState("");

  const canSubmit = email.trim().length > 0 && token.trim().length > 0;

  useEffect(() => {
    if (!open) {
      setEmail("");
      setToken("");
    }
  }, [open]);

  const handleBack = () => {
    if (onOpenForgotPassword) onOpenForgotPassword();
    else if (onOpenLogin) onOpenLogin();
    else onClose();
  };

  return (
    <AuthModalShell open={open} onClose={onClose} title="Recuperar senha" onBack={handleBack}>
      <RecoverStepIndicator step={1} />

      <p className="w-full whitespace-pre-line text-center text-[14px] leading-relaxed text-white/75">
        Um código será enviado para seu e-mail.{"\n"}
        Use esse código para alterar sua senha:
      </p>

      <form
        className="flex w-full shrink-0 flex-col"
        onSubmit={(event) => {
          event.preventDefault();
          if (!canSubmit) return;
          onClose();
        }}
      >
        <div className="flex flex-col gap-4">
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

          <AuthField label="Código de verificação">
            <input
              type="text"
              name="token"
              value={token}
              onChange={(event) => setToken(event.target.value)}
              placeholder="Código de verificação"
              autoComplete="one-time-code"
              className={AUTH_INPUT_CLASS}
            />
          </AuthField>
        </div>

        <button
          type="button"
          className="mb-3 mt-4 flex h-11 w-full cursor-pointer items-center justify-center rounded-xl border-none bg-transparent text-[15px] font-semibold text-white/85 transition-colors hover:text-white"
        >
          Reenviar código
        </button>

        <PrimaryButton type="submit" disabled={!canSubmit}>
          Continuar
        </PrimaryButton>
      </form>
    </AuthModalShell>
  );
}
