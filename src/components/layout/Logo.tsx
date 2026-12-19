import { Cross } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/cn";

export function Logo({ inverted }: { inverted?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2.5" aria-label="MYWMA, accueil">
      <span className={cn("flex size-8 items-center justify-center rounded-md", inverted ? "bg-white text-brand-700" : "bg-brand-700 text-white")}>
        <Cross className="size-4" aria-hidden />
      </span>
      <span className={cn("text-lg font-bold", inverted && "text-white")}>MYWMA</span>
    </Link>
  );
}
