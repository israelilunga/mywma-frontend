"use client";

import { Eye, EyeOff } from "lucide-react";
import { useId, useState, type InputHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

type Props = {
  label: string;
  error?: string;
  success?: string;
} & InputHTMLAttributes<HTMLInputElement>;

/** Champ de formulaire accessible : états neutre / erreur / succès, bascule pour mot de passe. */
export function Input({ label, error, success, type = "text", className, ...rest }: Props) {
  const id = useId();
  const [visible, setVisible] = useState(false);
  const isPassword = type === "password";
  const message = error ?? success;

  return (
    <div className="space-y-2">
      <label htmlFor={id} className="block text-sm font-semibold">{label}</label>
      <div className="relative">
        <input
          id={id}
          type={isPassword && visible ? "text" : type}
          aria-invalid={Boolean(error)}
          aria-describedby={message ? `${id}-msg` : undefined}
          className={cn(
            "h-12 w-full rounded-md border bg-surface px-4 text-sm placeholder:text-muted/70",
            error ? "border-brand-700" : success ? "border-success" : "border-line",
            isPassword && "pr-12",
            className,
          )}
          {...rest}
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setVisible((v) => !v)}
            aria-label={visible ? "Masquer le mot de passe" : "Afficher le mot de passe"}
            className="absolute inset-y-0 right-3 text-muted"
          >
            {visible ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
          </button>
        )}
      </div>
      {message && (
        <p id={`${id}-msg`} className={cn("text-xs", error ? "text-brand-700" : "text-success")}>{message}</p>
      )}
    </div>
  );
}
