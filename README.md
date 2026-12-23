# TaskD – Frontend (Next.js 14, App Router)

## Démarrer
```bash
npm install
npm run dev
```

## Configuration de l’API

Copiez `.env.example` vers `.env.local` et configurez `NEXT_PUBLIC_API_URL` avec l’URL complète de l’API, préfixe `/api/v1` inclus. Cette variable doit être définie au moment du build et sur l’environnement d’hébergement.

Le frontend consomme `GET /offers`, qui doit renvoyer `{ "data": [{ "id": 1, "title": "...", "city": "...", "budget": 5000, "status": "OPEN" }] }`.

Les candidatures peuvent être envoyées par `POST /applications` avec `{ "offerId": 1, "applicantName": "...", "proposedRate": 5000 }`. Le frontend attend l’objet créé dans `data` de la réponse. Le backend actuel garde ces candidatures en mémoire : elles sont perdues au redémarrage.

La création d’offres (`POST /offers`) est limitée aux champs `title`, `city` et `budget`. Le frontend ne soumet pas encore le parcours complet offre/tâches/quiz, car le backend n’a pas de routes de tâches. Il n’existe pas non plus de route backend `/uploads`; l’ajout de pièces jointes échouera tant qu’un endpoint de stockage n’est pas livré.

## Limites d’intégration

- Les routes de connexion/inscription, création de tâches, quiz et profils détaillés doivent encore être fournies par le backend. Les candidatures n’ont pas encore de stockage persistant ni d’association sécurisée à un utilisateur connecté.
- Les contrôleurs offres et candidatures doivent attendre les méthodes asynchrones avant de placer les résultats dans `data`; sinon une promesse risque d’être sérialisée à la place du tableau ou de l’objet attendu.
- Les offres « Mes offres » ne sont pas filtrées par utilisateur et le backend ne fournit pas les compétences attendues pour filtrer les résultats.
- L’API doit autoriser l’origine du frontend en CORS avec les credentials si le navigateur contacte un domaine distinct.
- Les fichiers, authentification, création de tâches et quiz restent à intégrer quand leurs endpoints seront disponibles.

Pour les autres écrans, des données de démonstration subsistent dans `src/lib/mock-data.ts`.
