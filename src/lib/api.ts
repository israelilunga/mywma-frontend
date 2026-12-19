import { env } from "./env";

/** Erreur normalisée : on n'expose jamais le détail brut du serveur à l'utilisateur. */
export class ApiError extends Error {
  constructor(readonly status: number, readonly code?: string) {
    super(code ?? `HTTP ${status}`);
  }
}

/**
 * Toutes les requêtes passent par /api (même origine) : Next.js les relaie vers API_URL.
 * Avantages : pas de CORS, l'URL du backend reste cachée, cookies de session en SameSite.
 */
const BASE = "/api";
const TIMEOUT_MS = 10_000;

async function request<T>(path: string, body: unknown): Promise<T> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const response = await fetch(`${BASE}${path}`, {
      method: "POST",
      credentials: "same-origin",
      cache: "no-store",
      redirect: "error",
      headers: {
        "Content-Type": "application/json",
        // En-tête personnalisé : un formulaire tiers (CSRF) ne peut pas l'envoyer sans preflight CORS.
        "X-Requested-With": "XMLHttpRequest",
      },
      body: JSON.stringify(body),
      signal: controller.signal,
    });
    if (!response.ok) {
      const data = await response.json().catch(() => ({}));
      throw new ApiError(response.status, typeof data?.code === "string" ? data.code : undefined);
    }
    return (response.status === 204 ? undefined : await response.json().catch(() => undefined)) as T;
  } catch (error) {
    throw error instanceof ApiError ? error : new ApiError(0, "network");
  } finally {
    clearTimeout(timer);
  }
}

/** Simulation (dev uniquement) : mot de passe « erreur », code 000000 = expiré, 111111 = invalide. */
async function mock<T>(path: string, body: Record<string, string>): Promise<T> {
  await new Promise((resolve) => setTimeout(resolve, 500));
  if (path === "/auth/login" && body.password === "erreur") throw new ApiError(401, "invalid_credentials");
  if (path === "/auth/verify-email" && body.code === "000000") throw new ApiError(410, "code_expired");
  if (path === "/auth/verify-email" && body.code === "111111") throw new ApiError(400, "code_invalid");
  if (path === "/auth/reset-password" && body.token === "expire") throw new ApiError(410, "token_expired");
  return undefined as T;
}

const post = <T = void>(path: string, body: Record<string, string>) =>
  env.apiMock ? mock<T>(path, body) : request<T>(path, body);

/** Contrat attendu du backend (à adapter à vos routes). Les sessions doivent être des cookies HttpOnly. */
export const authApi = {
  login: (email: string, password: string) => post("/auth/login", { email, password }),
  register: (name: string, email: string, password: string) => post("/auth/register", { name, email, password }),
  verifyEmail: (email: string, code: string) => post("/auth/verify-email", { email, code }),
  resendCode: (email: string) => post("/auth/resend-code", { email }),
  forgotPassword: (email: string) => post("/auth/forgot-password", { email }),
  resetPassword: (token: string, password: string) => post("/auth/reset-password", { token, password }),
};

/** Message affichable pour une erreur réseau/serveur (jamais de détail technique). */
export function networkMessage(error: unknown): string {
  if (error instanceof ApiError && error.status === 429) return "Trop de tentatives. Patientez quelques instants.";
  if (error instanceof ApiError && error.code === "network") return "Service momentanément indisponible. Réessayez.";
  return "Une erreur est survenue. Réessayez.";
}
