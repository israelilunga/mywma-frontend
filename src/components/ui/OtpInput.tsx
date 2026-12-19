"use client";

import { useRef, type ClipboardEvent, type KeyboardEvent } from "react";
import { cn } from "@/lib/cn";

const LENGTH = 6;

interface Props {
  value: string;
  onChange: (value: string) => void;
  label: string;
  invalid?: boolean;
  disabled?: boolean;
}

/** Saisie d'un code à 6 chiffres : navigation au clavier, collage et remplissage automatique (SMS/e-mail). */
export function OtpInput({ value, onChange, label, invalid, disabled }: Props) {
  const refs = useRef<Array<HTMLInputElement | null>>([]);
  const focusBox = (index: number) => refs.current[Math.min(Math.max(index, 0), LENGTH - 1)]?.focus();

  function handleInput(index: number, raw: string) {
    const digits = raw.replace(/\D/g, "");
    if (!digits) return;
    const start = Math.min(index, value.length);
    onChange((value.slice(0, start) + digits).slice(0, LENGTH));
    focusBox(start + digits.length);
  }

  function handleKeyDown(index: number, event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Backspace") {
      event.preventDefault();
      const target = value[index] ? index : index - 1;
      onChange(value.slice(0, Math.max(target, 0)));
      focusBox(target);
    } else if (event.key === "ArrowLeft") focusBox(index - 1);
    else if (event.key === "ArrowRight") focusBox(index + 1);
  }

  function handlePaste(event: ClipboardEvent<HTMLInputElement>) {
    event.preventDefault();
    const digits = event.clipboardData.getData("text").replace(/\D/g, "").slice(0, LENGTH);
    onChange(digits);
    focusBox(digits.length);
  }

  return (
    <div role="group" aria-label={label} className="grid grid-cols-6 gap-2">
      {Array.from({ length: LENGTH }, (_, index) => (
        <input
          key={index}
          ref={(node) => { refs.current[index] = node; }}
          value={value[index] ?? ""}
          onChange={(event) => handleInput(index, event.target.value)}
          onKeyDown={(event) => handleKeyDown(index, event)}
          onPaste={handlePaste}
          inputMode="numeric"
          autoComplete={index === 0 ? "one-time-code" : "off"}
          aria-label={`${label}, chiffre ${index + 1}`}
          aria-invalid={invalid}
          disabled={disabled}
          className={cn(
            "h-12 w-full rounded-md border bg-surface text-center text-lg font-semibold disabled:opacity-50",
            invalid ? "border-brand-700" : "border-line",
          )}
        />
      ))}
    </div>
  );
}
