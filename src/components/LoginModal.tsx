"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import {
  AUTH_INPUT_CLASS,
  AuthField,
  AuthModalShell,
  EyeClosedIcon,
  EyeOpenIcon,
  GoogleIcon,
  PrimaryButton,
  SecondaryTextButton,
} from "@/components/auth/auth-modal-ui";

type LoginModalProps = {
  open: boolean;
  onClose: () => void;
  onOpenRegister?: () => void;
  onOpenForgotPassword?: () => void;
};

export default function LoginModal({ open, onClose, onOpenRegister, onOpenForgotPassword }: LoginModalProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const canSubmit = email.trim().length > 0 && password.trim().length > 0;

  useEffect(() => {
    if (!open) {
      setEmail("");
      setPassword("");
      setShowPassword(false);
    }
  }, [open]);

  return (
    <AuthModalShell open={open} onClose={onClose} title="Acesse sua conta">
      <form
        className="flex w-full flex-col"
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

          <AuthField label="Senha">
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                name="senha"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Senha"
                autoComplete="current-password"
                className={cn(AUTH_INPUT_CLASS, "pr-12")}
              />
              <button
                type="button"
                aria-label={showPassword ? "Ocultar senha" : "Mostrar senha"}
                onClick={() => setShowPassword((value) => !value)}
                className="absolute right-3 top-1/2 flex -translate-y-1/2 cursor-pointer items-center justify-center border-none bg-transparent p-0 text-[#eeeeee]"
              >
                {showPassword ? <EyeOpenIcon /> : <EyeClosedIcon />}
              </button>
            </div>
          </AuthField>
        </div>

        <div className="mt-6 flex flex-col gap-3">
          <PrimaryButton type="submit" disabled={!canSubmit}>
            Entrar
          </PrimaryButton>

          <SecondaryTextButton type="button" onClick={onOpenForgotPassword}>
            Esqueceu a senha?
          </SecondaryTextButton>
        </div>
      </form>

      <p className="text-center text-[15px] text-white/85">
        Ou entre utilizando suas redes sociais
      </p>

      <button
        type="button"
        className="flex h-[52px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl border-none bg-white text-[15px] font-semibold text-[#202020] transition-colors hover:bg-white/95"
      >
        <GoogleIcon />
        Google
      </button>

      <div className="flex flex-wrap items-center justify-center gap-1.5 text-[15px]">
        <span className="text-white/70">Não tem cadastro?</span>
        <button
          type="button"
          onClick={onOpenRegister}
          className="cursor-pointer border-none bg-transparent p-0 text-[15px] font-bold text-[#4d9fff] transition-colors hover:text-[#6eb0ff]"
        >
          Cadastre-se agora
        </button>
      </div>
    </AuthModalShell>
  );
}
