import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/** « live » = pastille rouge « EN DIRECT » ; « soft » = étiquette de catégorie. */
export function Badge({ tone = "soft", children }: { tone?: "live" | "soft"; children: ReactNode }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wide",
        tone === "live" ? "bg-live text-white" : "bg-brand-50 text-brand-700",
      )}
    >
      {tone === "live" && <span className="size-1.5 rounded-full bg-white" aria-hidden />}
      {children}
    </span>
  );
}
