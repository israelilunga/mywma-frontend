"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { cn } from "@/lib/cn";
import { NAV_LINKS } from "@/lib/nav";
import { Button } from "../ui/Button";
import { Container } from "../ui/Container";
import { Logo } from "./Logo";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white">
      <Container className="flex h-16 items-center justify-between">
        <Logo />
        <nav aria-label="Navigation principale" className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map(({ label, href }) => (
            <Link
              key={href}
              href={href}
              aria-current={isActive(href) ? "page" : undefined}
              className={cn("text-sm font-medium hover:text-brand-700", isActive(href) && "font-semibold text-brand-700")}
            >
              {label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Button href="/espace-membre" className="h-10">Se connecter</Button>
          <button
            type="button"
            className="flex size-10 items-center justify-center rounded-md border border-line lg:hidden"
            aria-expanded={open}
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </Container>
      {open && (
        <nav aria-label="Menu mobile" className="border-t border-line bg-white lg:hidden">
          <Container className="flex flex-col py-2">
            {NAV_LINKS.map(({ label, href }) => (
              <Link key={href} href={href} onClick={() => setOpen(false)} className="py-3 text-sm font-medium">
                {label}
              </Link>
            ))}
          </Container>
        </nav>
      )}
    </header>
  );
}
