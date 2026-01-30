# Analyse de l'Arborescence Source - FasoBaraa

Ce document décrit la structure des dossiers du projet FasoBaraa et le rôle de chaque composant majeur.

## Structure Globale

```
faso_bara/
├── app/                # Application Next.js (App Router)
│   ├── api/            # Routes API (Backend)
│   ├── Auth/           # Pages et logique d'authentification
│   ├── Candidat/       # Espace personnel du candidat (Profil, CV, Lettres)
│   ├── Offres/         # Système de gestion des offres d'emploi
│   └── layout.tsx      # Layout principal de l'application
├── components/         # Composants React réutilisables
│   ├── ui/             # Composants de base Shadcn UI
│   ├── CV/             # Composants spécifiques à la création de CV
│   └── Navbar/         # En-tête de navigation
├── lib/                # Bibliothèques, utilitaires et configuration
│   ├── Firebase/       # Configuration et services Firestore/Admin
│   ├── jose/           # Gestion des JWT avec Jose
│   ├── zustand/        # Stores de gestion d'état global
│   └── ratelimit/      # Logique de limitation de débit (Redis)
├── public/             # Assets statiques (Images, Lottie)
├── Types/              # Définitions TypeScript globales
├── Template Store/     # Modèles de CV et Lettres de Motivation
├── docs/               # Documentation du projet (Générée)
├── next.config.ts      # Configuration Next.js
├── package.json        # Dépendances et scripts
└── tsconfig.json       # Configuration TypeScript
```

## Dossiers Critiques

### 📂 `app/api/`
Contient toute la logique serveur. Les routes sont organisées par domaine :
- `Auth/` : Connexion, inscription et session.
- `tokens/` : Gestion du solde et des transactions de jetons.
- `ai/` : Génération de texte via Groq.
- `pdf/` : Génération et fusion de documents PDF via Puppeteer.

### 📂 `lib/zustand/`
Gestion de l'état global avec persistence :
- `ApplicationStore.ts` : État de la postulation en cours.
- `CV/` : État de la construction du CV.
- `Token/` : État du solde de jetons synchronisé.

### 📂 `lib/Firebase/`
Point central pour l'accès aux données :
- `Firebase.config.ts` : Configuration client Firebase.
- `fire-admin.ts` : Initialisation de Firebase Admin pour les routes API.
- `tokenFirestore.ts` : Services CRUD pour les jetons avec support Redis.

### 📂 `Template Store/`
Contient l'intelligence visuelle de l'application :
- `Cv_Template/` : Différents designs de CV (Modern, Classic, etc.).
- `Lettre_Template/` : Modèles de lettres de motivation.
