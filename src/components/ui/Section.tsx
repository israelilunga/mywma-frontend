import Link from "next/link";
import type { ReactNode } from "react";
import { Eyebrow } from "./Eyebrow";

interface Props {
  eyebrow: string;
  title: string;
  action?: { label: string; href: string };
  children: ReactNode;
}

export function Section({ eyebrow, title, action, children }: Props) {
  return (
    <section className="space-y-6">
      <header className="flex items-end justify-between gap-4">
        <div className="space-y-2">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h2 className="font-serif text-3xl md:text-4xl">{title}</h2>
        </div>
        {action && (
          <Link href={action.href} className="text-sm font-semibold text-brand-700 hover:underline">
            {action.label} →
          </Link>
        )}
      </header>
      {children}
    </section>
  );
}
