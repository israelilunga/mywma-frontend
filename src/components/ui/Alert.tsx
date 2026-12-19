import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

interface Props {
  tone?: "error" | "success";
  title: string;
  children?: ReactNode;
}

/** Bandeau d'information. « error » est annoncé immédiatement aux lecteurs d'écran. */
export function Alert({ tone = "error", title, children }: Props) {
  return (
    <div
      role={tone === "error" ? "alert" : "status"}
      className={cn(
        "rounded-md border p-4 text-sm",
        tone === "error" ? "border-brand-700/30 bg-brand-50 text-brand-700" : "border-success/30 bg-success/10 text-success",
      )}
    >
      <p className="font-semibold">{title}</p>
      {children && <p className="mt-1">{children}</p>}
    </div>
  );
}
