/**
 * Variables d'environnement lues côté client.
 * ⚠️ Tout ce qui commence par NEXT_PUBLIC_ est visible par n'importe qui dans le navigateur :
 * n'y mettez JAMAIS de secret (clé API, token…).
 * Les références doivent rester littérales (process.env.NEXT_PUBLIC_X) pour être injectées au build.
 */
const isProd = process.env.NODE_ENV === "production";

export const env = {
  appUrl: process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000",
  /** API simulée pour le développement. Jamais active en production, quelle que soit la variable. */
  apiMock: !isProd && process.env.NEXT_PUBLIC_API_MOCK === "true",
} as const;
