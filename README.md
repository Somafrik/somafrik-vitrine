# Somafrik — Site vitrine

Site vitrine de **Somafrik**, la plateforme SaaS de gestion des établissements scolaires et universitaires (multi-pays, multi-établissements). Le site présente le produit, ses modules et redirige vers l'application.

- Application : https://preprod.somafrik.app
- Production visée : https://somafrik.app

## Stack

- [Next.js 14](https://nextjs.org/) (App Router) + TypeScript
- [Tailwind CSS](https://tailwindcss.com/)
- SEO natif (metadata, `sitemap.xml`, `robots.txt`, Open Graph généré dynamiquement)
- Formulaire de contact via une route API + [Resend](https://resend.com/) (optionnel)
- Analytics respectueux de la vie privée via [Plausible](https://plausible.io/) (optionnel)

## Démarrage

```bash
npm install
cp .env.example .env.local   # puis renseigner les variables
npm run dev
```

Le site est disponible sur http://localhost:3000.

## Scripts

| Commande        | Description                          |
| --------------- | ------------------------------------ |
| `npm run dev`   | Serveur de développement             |
| `npm run build` | Build de production                  |
| `npm run start` | Démarre le build de production       |
| `npm run lint`  | Analyse ESLint                       |

## Variables d'environnement

Voir `.env.example`. Les clés secrètes (`RESEND_API_KEY`, emails) restent **côté serveur** et ne doivent jamais être commitées. Les variables `NEXT_PUBLIC_*` sont exposées au client (URLs, domaine analytics).

Si le service email n'est pas configuré, le formulaire de contact renvoie tout de même un succès et journalise la réception côté serveur (sans données sensibles).

## Structure

```
src/
├── app/            # Pages (App Router), API, sitemap, robots, OG image
├── components/     # UI, layout et sections réutilisables
├── content/        # Contenu FR centralisé (site.ts)
└── lib/            # Helpers SEO et analytics
```

## Contenu

Le contenu textuel est centralisé dans `src/content/site.ts` : il suffit de modifier ce fichier pour mettre à jour l'essentiel du site (sans CMS pour cette première version).

## Branches recommandées

```
main        → production
develop     → intégration / préproduction
feature/*   → nouvelles fonctionnalités
fix/*       → corrections
```

## Déploiement

Compatible Vercel, Cloudflare Pages, Render. Définir les variables d'environnement dans la plateforme et connecter le domaine `somafrik.app` (HTTPS).

## À personnaliser

- Logo Somafrik (remplacer le composant `src/components/ui/Logo.tsx` / `public/favicon.svg`)
- Palette de couleurs dans `tailwind.config.ts` (valeurs provisoires)
- Informations légales `[à compléter]` dans les pages `mentions-legales` et associées
- Liens des réseaux sociaux et email de contact dans `src/content/site.ts`
