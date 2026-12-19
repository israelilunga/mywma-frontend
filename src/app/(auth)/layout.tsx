import type { Metadata } from "next";
import Link from "next/link";
import { Logo } from "@/components/layout/Logo";
import { Container } from "@/components/ui/Container";

// Pages de compte : jamais indexées par les moteurs de recherche.
export const metadata: Metadata = { robots: { index: false, follow: false } };

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col">
      <header className="border-b border-line bg-white">
        <Container className="flex h-16 items-center justify-between">
          <Logo />
          <p className="text-xs text-muted">
            <Link href="/" className="hover:underline">Accueil</Link> / Espace membre
          </p>
        </Container>
      </header>
      <main className="flex-1 py-8">
        <Container className="grid gap-6 lg:grid-cols-2">
          <aside className="hidden flex-col gap-6 rounded-xl bg-night p-10 text-white lg:flex">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-white/80">MYWMA / La foi au quotidien</p>
            <h2 className="font-serif text-5xl leading-tight">Bienvenue dans votre communauté.</h2>
            <p className="max-w-md text-white/85">Retrouvez votre espace membre et les ressources de la Chapelle des Vainqueurs.</p>
          </aside>
          <div className="mx-auto w-full max-w-xl lg:max-w-none">{children}</div>
        </Container>
      </main>
      <footer className="px-4 py-6 text-xs text-muted md:px-8">© MYWMA · Chapelle des Vainqueurs</footer>
    </div>
  );
}
