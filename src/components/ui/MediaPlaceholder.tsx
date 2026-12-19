import { ImageIcon } from "lucide-react";
import { cn } from "@/lib/cn";

/** Emplacement photo (remplacer par next/image quand les visuels sont disponibles). */
export function MediaPlaceholder({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center justify-center rounded-lg bg-brand-50", className)}>
      <span className="flex flex-col items-center gap-1 rounded-md bg-white/70 px-4 py-3 text-xs font-semibold text-brand-700">
        <ImageIcon className="size-4" aria-hidden /> Photo
      </span>
    </div>
  );
}
