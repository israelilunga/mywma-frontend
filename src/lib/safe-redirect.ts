/**
 * Empêche les « open redirects » : seules les destinations internes sont acceptées.
 * Refuse //evil.com, /\evil.com, https://evil.com, javascript:…
 */
export function safeRedirect(target: string | null | undefined, fallback = "/"): string {
  if (!target || !target.startsWith("/") || target.startsWith("//") || target.includes("\\")) return fallback;
  try {
    const url = new URL(target, "http://localhost");
    return url.origin === "http://localhost" ? url.pathname + url.search + url.hash : fallback;
  } catch {
    return fallback;
  }
}
