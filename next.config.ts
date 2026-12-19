import type { NextConfig } from "next";

/** URL du backend, lue au build (voir .env.example). Le navigateur ne la voit jamais : il appelle /api. */
const API_URL = process.env.API_URL ?? "http://localhost:8000";

const SECURITY_HEADERS = [
  // Force HTTPS pendant 2 ans (ignoré en http local).
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  // Empêche le navigateur de « deviner » un type de fichier (attaques MIME sniffing).
  { key: "X-Content-Type-Options", value: "nosniff" },
  // Anti-clickjacking (doublé par frame-ancestors dans la CSP pour les navigateurs modernes).
  { key: "X-Frame-Options", value: "DENY" },
  // N'envoie jamais l'URL d'origine à un site tiers (protège les jetons éventuellement présents dans l'URL).
  { key: "Referrer-Policy", value: "no-referrer" },
  // Désactive les API sensibles inutilisées.
  { key: "Permissions-Policy", value: "camera=(), microphone=(), payment=(), usb=(), geolocation=(self)" },
  // Isole le site des fenêtres/ressources d'autres origines (Spectre, tabnabbing).
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  { key: "Cross-Origin-Resource-Policy", value: "same-origin" },
];

const config: NextConfig = {
  output: "standalone", // image Docker minimale
  reactStrictMode: true,
  poweredByHeader: false, // ne révèle pas « X-Powered-By: Next.js »

  async rewrites() {
    return [{ source: "/api/:path*", destination: `${API_URL}/:path*` }];
  },

  async headers() {
    return [
      { source: "/:path*", headers: SECURITY_HEADERS },
      // Pages de compte : jamais mises en cache (navigateur, proxy, bouton « retour »).
      {
        source: "/(espace-membre|inscription|verification-email|reinitialisation|mot-de-passe-oublie)",
        headers: [{ key: "Cache-Control", value: "no-store" }],
      },
    ];
  },
};

export default config;
