# Architecture du Projet - FasoBaraa

## Vue d'Ensemble
FasoBaraa est une application Web moderne construite avec **Next.js 15** (App Router). Elle suit une architecture hybride combinant des composants serveur (RSC) et des composants client réactifs.

## Stack Technologique

| Couche | Technologie |
| :--- | :--- |
| **Frontend** | React 19, Next.js 15, TypeScript |
| **Styling** | Tailwind CSS 4, Framer Motion |
| **State Management** | Zustand (avec Persistence) |
| **Base de Données** | Firebase Firestore |
| **Cache & Flux** | Upstash Redis |
| **Authentification** | Firebase Auth + JWT (Jose) |
| **Intelligence Artificielle** | Groq (Llama 3.1) via Vercel AI SDK |
| **Génération PDF** | Puppeteer-core + @sparticuz/chromium (Serverless) & @react-pdf/renderer |

## Principes de Design

1.  **Simplicité avant tout** : Pas d'abstractions inutiles. Logique linéaire.
2.  **Optimistic Updates** : Les mises à jour sont d'abord appliquées au store global (Zustand) pour une UX fluide, puis synchronisées avec Firestore.
3.  **Hybrid Storage** : Les documents sont stockés dans le Cloud (S3/B2) et mis en cache localement via **IndexedDB** pour plus de rapidité.
4.  **Security-First** : Authentification hybride utilisant Firebase pour la gestion des utilisateurs et JWT (HttpOnly cookies) pour la sécurisation des routes API.

## Flux de Données

```mermaid
graph TD
    User([Utilisateur]) --> UI[Client UI - React/Zustand]
    UI --> API[API Routes - Next.js]
    API --> Auth[Auth - JWT/Firebase]
    API --> AI[AI - Groq]
    API --> PDF[PDF Gen - Puppeteer]
    API --> DB[(Firestore)]
    API --> Cache[(Redis)]
    UI -.-> Sync[Sync Store to Firestore]
```

## Modularité
L'application est divisée en domaines fonctionnels clairs :
- **Candidat** : Gestion du profil, CV et lettres.
- **Offres** : Listing et processus de postulation.
- **Tokens** : Monétisation et limites d'utilisation.
