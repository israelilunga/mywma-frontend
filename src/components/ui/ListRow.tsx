import { ArrowRight, Download, type LucideIcon } from "lucide-react";
import Link from "next/link";

interface Props {
  icon: LucideIcon;
  title: string;
  meta: string;
  href: string;
  trailing?: "arrow" | "download";
}

/** Ligne cliquable : pastille d'icône, titre, méta, action à droite. */
export function ListRow({ icon: Icon, title, meta, href, trailing = "arrow" }: Props) {
  const Trailing = trailing === "download" ? Download : ArrowRight;
  return (
    <Link
      href={href}
      className="flex items-center gap-4 rounded-lg border border-line bg-white p-3 transition-shadow hover:shadow-sm"
    >
      <span className="flex size-10 shrink-0 items-center justify-center rounded-md bg-brand-50 text-brand-700">
        <Icon className="size-4" aria-hidden />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-sm font-semibold">{title}</span>
        <span className="block text-xs text-muted">{meta}</span>
      </span>
      <Trailing className="size-4 text-brand-700" aria-hidden />
    </Link>
  );
}
