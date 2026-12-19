import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/** Petit surtitre en capitales espacées, utilisé au-dessus des titres. */
export function Eyebrow({ className, children }: { className?: string; children: ReactNode }) {
  return <p className={cn("text-[11px] font-bold uppercase tracking-[0.18em] text-brand-700", className)}>{children}</p>;
}
