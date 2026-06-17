"use client";

import { Dialog as DialogPrimitive } from "@base-ui/react/dialog";
import { type ReactNode } from "react";
import { cn } from "@/lib/utils";

export const AUTH_MODAL_MAX_WIDTH = "max-w-[520px]";

export const AUTH_INPUT_CLASS =
  "auth-input h-[52px] w-full rounded-lg border border-[#4d9fff]/25 bg-[#1a1a1a] px-4 text-[15px] text-white outline-none ring-0 transition-colors placeholder:text-white/30 focus:border-[#4d9fff] focus:outline-none focus:ring-0 focus-visible:border-[#4d9fff] focus-visible:outline-none focus-visible:ring-0 select-text";

export const AUTH_MODAL_SHAPE =
  "rounded-tl-[20px] rounded-tr-none rounded-br-[20px] rounded-bl-none";

export function CloseIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width={24} height={24} fill="currentColor">
      <path d="M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" />
    </svg>
  );
}

export function BackIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width={24} height={24} fill="currentColor" className="rotate-180">
      <path d="M9.70498 6L8.29498 7.41L12.875 12L8.29498 16.59L9.70498 18L15.705 12L9.70498 6Z" />
    </svg>
  );
}

export function ChevronDownIcon({ size = 20 }: { size?: number }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width={size} height={size} fill="currentColor" className="rotate-90">
      <path d="M9.70498 6L8.29498 7.41L12.875 12L8.29498 16.59L9.70498 18L15.705 12L9.70498 6Z" />
    </svg>
  );
}

export function EyeClosedIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width={20} height={20} fill="currentColor">
      <path
        d="M10.94,6.08A6.93,6.93,0,0,1,12,6c3.18,0,6.17,2.29,7.91,6a15.23,15.23,0,0,1-.9,1.64,1,1,0,0,0-.16.55,1,1,0,0,0,1.86.5,15.77,15.77,0,0,0,1.21-2.3,1,1,0,0,0,0-.79C19.9,6.91,16.1,4,12,4a7.77,7.77,0,0,0-1.4.12,1,1,0,1,0,.34,2ZM3.71,2.29A1,1,0,0,0,2.29,3.71L5.39,6.8a14.62,14.62,0,0,0-3.31,4.8,1,1,0,0,0,0,.8C4.1,17.09,7.9,20,12,20a9.26,9.26,0,0,0,5.05-1.54l3.24,3.25a1,1,0,0,0,1.42,0,1,1,0,0,0,0-1.42Zm6.36,9.19,2.45,2.45A1.81,1.81,0,0,1,12,14a2,2,0,0,1-2-2A1.81,1.81,0,0,1,10.07,11.48ZM12,18c-3.18,0-6.17-2.29-7.9-6A12.09,12.09,0,0,1,6.8,8.21L8.57,10A4,4,0,0,0,14,15.43L15.59,17A7.24,7.24,0,0,1,12,18Z"
        fillOpacity={0.3922}
      />
    </svg>
  );
}

export function EyeOpenIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width={20} height={20} fill="currentColor">
      <path d="M12 6C7.31 6 3.07 8.61 1.09 12c1.98 3.39 6.22 6 10.91 6s8.93-2.61 10.91-6C21.93 8.61 17.69 6 12 6zm0 10a4 4 0 1 1 0-8 4 4 0 0 1 0 8z" />
    </svg>
  );
}

export function GoogleIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 25 24" width={20} height={20} fill="none">
      <path d="M22.3055 10.0415H21.5V10H12.5V14H18.1515C17.327 16.3285 15.1115 18 12.5 18C9.1865 18 6.5 15.3135 6.5 12C6.5 8.6865 9.1865 6 12.5 6C14.0295 6 15.421 6.577 16.4805 7.5195L19.309 4.691C17.523 3.0265 15.134 2 12.5 2C6.9775 2 2.5 6.4775 2.5 12C2.5 17.5225 6.9775 22 12.5 22C18.0225 22 22.5 17.5225 22.5 12C22.5 11.3295 22.431 10.675 22.3055 10.0415Z" fill="#FFC107" />
      <path d="M3.653 7.3455L6.9385 9.755C7.8275 7.554 9.9805 6 12.5 6C14.0295 6 15.421 6.577 16.4805 7.5195L19.309 4.691C17.523 3.0265 15.134 2 12.5 2C8.659 2 5.328 4.1685 3.653 7.3455Z" fill="#FF3D00" />
      <path d="M12.5 22C15.083 22 17.43 21.0115 19.2045 19.404L16.1095 16.785C15.0719 17.5745 13.8038 18.0014 12.5 18C9.899 18 7.6905 16.3415 6.8585 14.027L3.5975 16.5395C5.2525 19.778 8.6135 22 12.5 22Z" fill="#4CAF50" />
      <path d="M22.3055 10.0415H21.5V10H12.5V14H18.1515C17.7571 15.1082 17.0467 16.0766 16.108 16.7855L16.1095 16.785L19.2045 19.404C18.9855 19.603 22.5 17 22.5 12C22.5 11.3295 22.431 10.675 22.3055 10.0415Z" fill="#4285F4" />
    </svg>
  );
}

export function RuleIcon({ valid }: { valid: boolean }) {
  if (valid) {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" width={18} height={18} fill="currentColor" className="text-[#4d9fff]">
        <path d="M9 16.17 4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
      </svg>
    );
  }

  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width={18} height={18} fill="currentColor" className="text-white/45">
      <path d="M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" />
    </svg>
  );
}

export function AuthField({
  label,
  optional,
  children,
}: {
  label: string;
  optional?: boolean;
  children: ReactNode;
}) {
  return (
    <div className="w-full">
      <div className="mb-2 flex items-center gap-2">
        <span className="text-[13px] font-medium text-white/80">{label}</span>
        {optional ? <span className="text-[12px] text-white/45">opcional</span> : null}
      </div>
      {children}
    </div>
  );
}

export function PrimaryButton({
  disabled,
  children,
  onClick,
  type = "button",
}: {
  disabled?: boolean;
  children: ReactNode;
  onClick?: () => void;
  type?: "button" | "submit";
}) {
  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={cn(
        "flex h-[52px] w-full cursor-pointer items-center justify-center rounded-xl border-none text-[15px] font-bold transition-colors",
        disabled
          ? "cursor-not-allowed bg-[#2a2a2a] text-white/35"
          : "bg-[#4d9fff] text-black hover:bg-[#6eb0ff]"
      )}
    >
      {children}
    </button>
  );
}

export function SecondaryTextButton({
  children,
  onClick,
  type = "button",
}: {
  children: ReactNode;
  onClick?: () => void;
  type?: "button" | "submit";
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      className="flex h-11 w-full cursor-pointer items-center justify-center rounded-xl border-none bg-transparent text-[15px] font-semibold text-white/85 transition-colors hover:text-white"
    >
      {children}
    </button>
  );
}

type AuthModalShellProps = {
  open: boolean;
  onClose: () => void;
  title: string;
  onBack?: () => void;
  children: ReactNode;
};

export function AuthModalShell({ open, onClose, title, onBack, children }: AuthModalShellProps) {
  return (
    <DialogPrimitive.Root
      open={open}
      onOpenChange={(nextOpen) => {
        if (!nextOpen) onClose();
      }}
    >
      <DialogPrimitive.Portal>
        <DialogPrimitive.Backdrop
          className={cn(
            "fixed inset-0 z-[10001] bg-black/70 backdrop-blur-[2px]",
            "transition-opacity duration-300 ease-out data-starting-style:opacity-0 data-ending-style:opacity-0"
          )}
        />

        <DialogPrimitive.Popup
          className={cn(
            "fixed inset-0 z-[10002] outline-none pointer-events-none",
            "data-starting-style:[&_.auth-modal-panel]:scale-[0.96] data-starting-style:[&_.auth-modal-panel]:opacity-0",
            "data-ending-style:[&_.auth-modal-panel]:scale-[0.96] data-ending-style:[&_.auth-modal-panel]:opacity-0"
          )}
        >
          <div className="pointer-events-none flex h-full items-center justify-center p-4">
            <div
              className={cn(
                "auth-modal-panel pointer-events-auto relative h-fit w-full max-w-[520px] shrink-0 overflow-x-hidden text-white",
                "max-h-[calc(100vh-32px)] overflow-y-auto bg-[#141414] shadow-[0_24px_80px_rgba(0,0,0,0.55)] transition duration-300 ease-out",
                AUTH_MODAL_SHAPE
              )}
            >
              <div className="flex flex-col px-8 pb-8 pt-8">
              <div className="mb-6 grid w-full grid-cols-[24px_1fr_24px] items-center">
                {onBack ? (
                  <button
                    type="button"
                    aria-label="Voltar"
                    onClick={onBack}
                    className="flex h-6 w-6 cursor-pointer items-center justify-center border-none bg-transparent p-0 text-[#eeeeee] transition-opacity hover:opacity-80"
                  >
                    <BackIcon />
                  </button>
                ) : (
                  <div className="w-6" />
                )}
                <DialogPrimitive.Title className="text-center text-xl font-bold leading-tight text-white">
                  {title}
                </DialogPrimitive.Title>
                <div className="w-6" />
              </div>

              <DialogPrimitive.Close
                aria-label="Fechar"
                className="absolute right-4 top-4 flex h-7 w-7 cursor-pointer items-center justify-center rounded-md border-none bg-white/10 p-0 text-[#eeeeee] transition-opacity hover:bg-white/15"
              >
                <CloseIcon />
              </DialogPrimitive.Close>

              <div className="flex w-full flex-col gap-6 [&>*]:shrink-0">{children}</div>
              </div>
            </div>
          </div>
        </DialogPrimitive.Popup>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}

export function AuthModalStepFooter({ children }: { children: ReactNode }) {
  return (
    <div className="mt-12 flex w-full shrink-0 flex-col items-center">
      <div className="h-px w-[30%] shrink-0 bg-white/[0.17]" />
      <div className="mt-3 w-full">{children}</div>
    </div>
  );
}

type AuthStep = { id: number; label: string };

function AuthStepIndicator({ step, steps }: { step: number; steps: readonly AuthStep[] }) {
  const gridCols = steps.length === 2 ? "grid-cols-2" : "grid-cols-3";

  return (
    <div className={cn("grid w-full", gridCols)}>
      {steps.map((item, index) => {
        const isActive = item.id === step;
        const isCompleted = item.id < step;

        return (
          <div key={item.id} className="flex flex-col items-center gap-1.5 text-center">
            <div className="relative flex h-2 w-full items-center justify-center">
              {index > 0 ? (
                <div className="absolute left-0 right-1/2 top-1/2 h-0.5 -translate-y-1/2 overflow-hidden bg-white/20">
                  <div
                    className="absolute inset-0 origin-left bg-[#4d9fff] transition-transform duration-500 ease-out"
                    style={{ transform: step > index ? "scaleX(1)" : "scaleX(0)" }}
                  />
                </div>
              ) : null}
              {index < steps.length - 1 ? (
                <div className="absolute left-1/2 right-0 top-1/2 h-0.5 -translate-y-1/2 overflow-hidden bg-white/20">
                  <div
                    className="absolute inset-0 origin-left bg-[#4d9fff] transition-transform duration-500 ease-out"
                    style={{ transform: step > item.id ? "scaleX(1)" : "scaleX(0)" }}
                  />
                </div>
              ) : null}
              <div
                className={cn(
                  "relative z-10 h-2 w-2 shrink-0 rounded-full transition-colors duration-300",
                  isActive || isCompleted ? "bg-[#4d9fff]" : "bg-white/20"
                )}
              />
            </div>
            <span
              className={cn(
                "whitespace-pre-line text-[clamp(10px,2.5vw,12px)] leading-snug",
                isActive ? "font-semibold text-white" : "text-white/50"
              )}
            >
              {item.label}
            </span>
          </div>
        );
      })}
    </div>
  );
}

export function RecoverStepIndicator({ step }: { step: 1 | 2 }) {
  return (
    <AuthStepIndicator
      step={step}
      steps={[
        { id: 1, label: "Código de\nverificação" },
        { id: 2, label: "Alterar a\nSenha" },
      ]}
    />
  );
}

export function RegisterStepIndicator({ step }: { step: 1 | 2 | 3 }) {
  return (
    <AuthStepIndicator
      step={step}
      steps={[
        { id: 1, label: "Informações\npessoais" },
        { id: 2, label: "Contato" },
        { id: 3, label: "Segurança" },
      ]}
    />
  );
}

export function PasswordField({
  label,
  name,
  value,
  onChange,
  placeholder,
  show,
  onToggle,
}: {
  label: string;
  name: string;
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  show: boolean;
  onToggle: () => void;
}) {
  return (
    <AuthField label={label}>
      <div className="relative">
        <input
          type={show ? "text" : "password"}
          name={name}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          autoComplete="new-password"
          className={cn(AUTH_INPUT_CLASS, "pr-12")}
        />
        <button
          type="button"
          aria-label={show ? "Ocultar senha" : "Mostrar senha"}
          onClick={onToggle}
          className="absolute right-3 top-1/2 flex -translate-y-1/2 cursor-pointer items-center justify-center border-none bg-transparent p-0 text-[#eeeeee]"
        >
          {show ? <EyeOpenIcon /> : <EyeClosedIcon />}
        </button>
      </div>
    </AuthField>
  );
}
