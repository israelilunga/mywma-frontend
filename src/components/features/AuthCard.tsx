import { Lock, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { Eyebrow } from "../ui/Eyebrow";

interface Props {
  title: string;
  description: string;
  icon?: LucideIcon;
  children: ReactNode;
}

/** Carte blanche commune aux écrans de compte. */
export function AuthCard({ title, description, icon: Icon = Lock, children }: Props) {
  return (
    <div className="space-y-5 rounded-xl border border-line bg-white p-6 md:p-8">
      <span className="flex size-10 items-center justify-center rounded-md bg-brand-50 text-brand-700">
        <Icon className="size-4" aria-hidden />
      </span>
      <div className="space-y-2">
        <Eyebrow>Espace membre / MYWMA</Eyebrow>
        <h1 className="font-serif text-4xl">{title}</h1>
        <p className="text-sm text-muted">{description}</p>
      </div>
      {children}
    </div>
  );
}
