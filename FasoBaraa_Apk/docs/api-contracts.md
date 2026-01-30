# Contrats API - FasoBaraa

Ce document répertorie les points de terminaison (endpoints) de l'API et leurs contrats de données.

## Authentification (`/api/Auth`)

### `POST /api/Auth/Connexion`
Authentifie un utilisateur via un ID Token Firebase et génère un cookie JWT Jose.
- **Entrée** : `{ "idToken": string }`
- **Sortie** : `{ "success": boolean }`
- **Cookie** : Définit un cookie `Auth` (HttpOnly, Secure, 6h).

### `POST /api/Auth/Deconnection`
Supprime le cookie d'authentification.

## Système de Jetons (`/api/tokens`)

### `GET /api/tokens/balance`
Récupère le solde actuel de l'utilisateur.
- **Sécurité** : Requiert le cookie `Auth`.
- **Cache** : Utilise Upstash Redis (TTL 5 min).
- **Sortie** : 
  ```json
  {
    "balance": number,
    "totalEarned": number,
    "totalSpent": number,
    "lastUpdated": "ISO Date"
  }
  ```

### `POST /api/tokens/consume`
Débite des jetons pour une fonctionnalité.
- **Entrée** : `{ "amount": number, "reason": string, "featureId": string }`

## Intelligence Artificielle (`/api/ai`)

### `POST /api/ai/generate-text`
Génère du contenu textuel via Groq (Llama 3.1).
- **Entrée** : 
  ```json
  {
    "request_type": "Bio_Generation" | "Skill_Suggestion" | "Experience_Reformulation" | "Template_Scoring",
    "profession": string,
    "currentBio": string,
    ...
  }
  ```
- **Sortie** : Flux de texte (Streaming) ou JSON (pour le scoring).

## Génération PDF (`/api/pdf`)

### `POST /api/pdf/creation`
Génère un PDF à partir d'un contenu HTML.
- **Moteur** : Puppeteer (Headless).
- **Entrée** : `{ "cv": string }`
- **Sortie** : Fichier PDF (Binary).

## Synchronisation (`/api/Sync`)

Routes utilisées pour synchroniser l'état Zustand avec Firestore pour assurer la persistance multi-dispositifs.
- `POST /api/Sync/SaveToFirestore`
- `GET /api/Sync/FromFirestore`
