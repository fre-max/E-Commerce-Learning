# Guide de Développement - FasoBaraa

Ce guide contient toutes les informations nécessaires pour configurer, exécuter et contribuer au projet FasoBaraa.

## Prérequis

- **Node.js** : Version 20 ou supérieure.
- **Gestionnaire de paquets** : `pnpm` (recommandé) ou `npm`.
- **Firebase** : Un projet Firebase avec Firestore, Auth et Admin SDK configurés.
- **Redis** : Instance Upstash Redis pour le rate limiting et le cache.

## Installation

1.  Clonez le dépôt.
2.  Installez les dépendances :
    ```bash
    pnpm install
    ```
3.  Configurez les variables d'environnement (`.env.local`) :
    ```env
    NEXT_PUBLIC_FIREBASE_API_KEY=...
    NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=...
    NEXT_PUBLIC_FIREBASE_PROJECT_ID=...
    JWT_SECRET_KEY=...
    Groq_API_Key=...
    UPSTASH_REDIS_REST_URL=...
    UPSTASH_REDIS_REST_TOKEN=...
    ```

## Commandes Communes

| Commande | Description |
| :--- | :--- |
| `pnpm dev` | Lance le serveur de développement avec Turbopack. |
| `pnpm build` | Génère le build de production. |
| `pnpm start` | Lance le serveur de production. |

## Règles de Codage

Suivez ces principes pour maintenir la cohérence du projet :

1.  **TypeScript Strict** : Évitez `any`. Utilisez les interfaces définies dans `Types/`.
2.  **Composants TSX** : Tous les nouveaux composants UI doivent être en `.tsx`.
3.  **Commentaires en Français** : Expliquez le "pourquoi" de la logique complexe.
4.  **Nommage Clair** : Utilisez des verbes d'action pour les fonctions (ex: `sauvegarderProfil`).
5.  **Simplicité** : Ne créez pas d'abstractions prématurées. Un composant = une responsabilité.

## Processus de Contribution

1.  Créez une branche descriptive (ex: `feature/nouveau-template-cv`).
2.  Faites vos changements.
3.  Vérifiez les erreurs TypeScript :
    ```bash
    pnpm tsc
    ```
4.  Soumettez une Pull Request.

## Stack Technologique Majeure
- **Framework** : Next.js 15 (App Router)
- **UI** : Shadcn UI + Tailwind CSS 4
- **State** : Zustand 5
- **Backend** : Firebase + Redis
