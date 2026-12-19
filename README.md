# MYWMA · Chapelle des Vainqueurs — frontend web

Next.js 15 (App Router) · TypeScript · Tailwind CSS v4 · lucide-react

## Lancer en local
```bash
cp .env.example .env.local
npm install
npm run dev            # http://localhost:3000
```
Avec `NEXT_PUBLIC_API_MOCK=true` (dev), l'API est simulée : mot de passe `erreur` = échec de connexion,
code `000000` = code expiré, code `111111` = code invalide, tout autre code à 6 chiffres = succès.

## Lancer avec Docker (partout)
```bash
cp .env.example .env   # renseigner API_URL
docker compose up --build
```
`API_URL` et `NEXT_PUBLIC_*` sont figées **au build** : après modification, relancer `docker compose up --build`.

## Variables d'environnement
| Variable | Portée | Rôle |
|---|---|---|
| `NEXT_PUBLIC_APP_URL` | publique | URL publique du site (métadonnées) |
| `NEXT_PUBLIC_API_MOCK` | publique, dev | Simule l'API (ignoré en production) |
| `API_URL` | build/serveur | Backend vers lequel `/api/*` est relayé |

## Structure
- `src/app/globals.css` : design tokens (couleurs, rayons, polices)
- `src/components/ui` : design system (Button, Input, OtpInput, Alert…)
- `src/components/features` : blocs métier et formulaires de compte
- `src/app/(site)` pages publiques · `src/app/(auth)` espace membre
- `src/lib/api.ts` : client API sécurisé · `src/middleware.ts` : CSP
- `SECURITY.md` : attaques couvertes et protections
# mywma-frontend
