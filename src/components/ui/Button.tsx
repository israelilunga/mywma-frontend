import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "soft" | "outline" | "light";

const VARIANTS: Record<Variant, string> = {
  primary: "bg-brand-700 text-white hover:bg-brand-600",
  soft: "bg-brand-50 text-brand-700 hover:bg-brand-50/70",
  outline: "border border-line bg-white text-brand-700 hover:bg-surface",
  light: "bg-white text-brand-700 hover:bg-brand-50",
};

type Props = {
  variant?: Variant;
  href?: string;
  fullWidth?: boolean;
  className?: string;
  children: ReactNode;
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children">;

export function Button({ variant = "primary", href, fullWidth, className, children, ...rest }: Props) {
  const classes = cn(
    "inline-flex h-11 items-center justify-center gap-2 rounded-md px-5 text-sm font-semibold transition-colors disabled:opacity-50",
    VARIANTS[variant],
    fullWidth && "w-full",
    className,
  );
  if (href) return <Link href={href} className={classes}>{children}</Link>;
  return <button className={classes} {...rest}>{children}</button>;
}
