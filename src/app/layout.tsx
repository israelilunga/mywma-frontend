import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { headers } from "next/headers";
import { env } from "@/lib/env";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" });

export const metadata: Metadata = {
  metadataBase: new URL(env.appUrl),
  title: { default: "MYWMA · Chapelle des Vainqueurs", template: "%s · MYWMA" },
  description: "Suivez les cultes, retrouvez les prédications et vivez la foi avec votre communauté.",
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  // Lire les en-têtes force le rendu dynamique : Next.js applique alors le nonce CSP de chaque requête.
  await headers();
  return (
    <html lang="fr" className={`${inter.variable} ${playfair.variable}`}>
      <body className="bg-surface font-sans text-ink antialiased">{children}</body>
    </html>
  );
}
