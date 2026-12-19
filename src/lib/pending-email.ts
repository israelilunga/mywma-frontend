/**
 * Garde l'e-mail en cours de vérification le temps de l'onglet (sessionStorage),
 * pour ne pas le mettre dans l'URL (historique, logs, en-tête Referer).
 */
const KEY = "mywma:pending-email";

export const pendingEmail = {
  get(): string | null {
    try { return sessionStorage.getItem(KEY); } catch { return null; }
  },
  set(email: string) {
    try { sessionStorage.setItem(KEY, email); } catch { /* stockage indisponible : on continue */ }
  },
  clear() {
    try { sessionStorage.removeItem(KEY); } catch { /* idem */ }
  },
};
