# TaskD – Frontend (Next.js 14, App Router)

## Démarrer

```bash
npm install
cp .env.example .env.local
npm run dev
```

## Configuration de l’API

`NEXT_PUBLIC_API_URL` doit contenir l’URL complète de l’API, préfixe `/api/v1` inclus
(`http://localhost:4000/api/v1` en local). Elle est figée au moment du build : sur
l’hébergement, elle doit être fournie comme variable de build.

## Intégration backend

- **Auth** : `POST /auth/login`, `POST /auth/register`, `POST /auth/logout`, `GET /auth/me`.
  Le backend pose lui-même le cookie `HttpOnly` `taskd_session` ; le frontend ne
  l’écrit jamais. Le middleware lit le JWT pour déduire le rôle.
  Correspondance des rôles : backend `CLIENT` → espace `delegueur`,
  backend `PROVIDER` → espace `collaborateur`.
- **Offres** : `GET /offers`, `POST /offers` (`title`, `city`, `budget`).
- **Tâches** : `GET /offers/:offerId/tasks`, `POST /offers/:offerId/tasks`.
- **Quiz** : `POST /tasks/:taskId/quiz`, `GET /tasks/:taskId/quiz`.
- **Fichiers** : `POST /uploads` (multipart `file`, réponse `{ data: { id, name, size, url } }`).
- **Candidatures** : `POST /applications` (`offerId`, `proposedRate` uniquement ;
  l’identité du postulant vient de la session), `GET /applications`.
- Le parcours « créer une offre → tâche → quiz » est branché sur ces routes et
  redirige vers le détail de l’offre créée.

## Reste en données de démonstration

- `features/quiz/api.ts#fetchQuiz` et `features/applicants/api.ts` utilisent encore
  `lib/mock-data.ts` (le backend ne fournit pas encore `GET /quizzes/:id` ni les
  profils complets des postulants).
- `PUT /profile/cv` n’existe pas côté backend : l’écran « Créer votre CV » n’est
  pas encore branché.
