# Sécurité du frontend

| Attaque | Protection dans ce projet |
|---|---|
| **XSS** (script injecté) | React échappe tout le contenu ; aucun `dangerouslySetInnerHTML` ; CSP stricte avec nonce par requête (`src/middleware.ts`) ; `object-src 'none'` |
| **Clickjacking** | `frame-ancestors 'none'` + `X-Frame-Options: DENY` |
| **CSRF** | Requêtes `POST` JSON uniquement, en-tête `X-Requested-With` (impose un preflight CORS) ; cookies de session `HttpOnly` + `SameSite` à configurer côté backend |
| **Vol de session** | Aucun jeton dans `localStorage`/`sessionStorage` ; session par cookie `HttpOnly` (backend) |
| **Open redirect** | `safeRedirect()` n'accepte que des chemins internes (`?next=`) |
| **Fuite de jeton par l'URL** | Jeton de réinitialisation retiré de l'URL après lecture ; e-mail de vérification gardé en `sessionStorage` ; `Referrer-Policy: no-referrer` |
| **Énumération de comptes** | Messages identiques (« E-mail ou mot de passe incorrect », « Si un compte correspond… ») |
| **Force brute / spam** | Délai de 60 s sur « Renvoyer » ; boutons désactivés pendant l'envoi ; **limitation de débit à faire aussi côté backend (obligatoire)** |
| **MIME sniffing** | `X-Content-Type-Options: nosniff` |
| **Interception réseau** | HSTS + `upgrade-insecure-requests` ; mettre un reverse proxy HTTPS devant Docker |
| **Cache de pages sensibles** | `Cache-Control: no-store` sur les pages de compte |
| **Indexation des pages de compte** | `noindex` + `robots.txt` |
| **Fuite de secrets** | `NEXT_PUBLIC_*` = public ; aucun secret dans l'image ; `.env*` ignorés par Git et Docker |
| **Chaîne d'approvisionnement** | `npm ci --ignore-scripts` + `package-lock.json` ; lancer `npm audit` régulièrement |
| **Conteneur compromis** | Utilisateur non-root, système de fichiers en lecture seule, `cap_drop: ALL`, `no-new-privileges` |
| **Mode simulation oublié en prod** | `NEXT_PUBLIC_API_MOCK` est ignoré quand `NODE_ENV=production` |

## À faire côté backend (le frontend seul ne suffit pas)
Hachage des mots de passe (argon2/bcrypt), limitation de débit et verrouillage, code OTP à usage unique et expirant, jeton de réinitialisation à usage unique, cookies `Secure; HttpOnly; SameSite=Lax`, validation de toutes les entrées.
