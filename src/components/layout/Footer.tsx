import Link from "next/link";
import { FOOTER_LINKS } from "@/lib/nav";
import { Container } from "../ui/Container";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="mt-24 bg-night py-8 text-white">
      <Container className="space-y-4">
        <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
          <Logo inverted />
          <nav aria-label="Pied de page" className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
            {FOOTER_LINKS.map(({ label, href }) => (
              <Link key={href} href={href} className="hover:underline">{label}</Link>
            ))}
          </nav>
        </div>
        <p className="text-xs text-white/70">MYWMA · Chapelle des Vainqueurs</p>
      </Container>
    </footer>
  );
}
