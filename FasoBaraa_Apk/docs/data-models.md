# Modèles de Données - FasoBaraa

Ce document décrit les schémas de données utilisés dans Firestore et les types TypeScript correspondants.

## Utilisateurs et Profils

### Collection `users`
Chaque document est identifié par l'ID Firebase de l'utilisateur (`uid`).

#### Sous-collection `profil`
Contient les informations détaillées du candidat.
- **Champs** : Nom, prénom, email, téléphone, expériences, formations, compétences, etc.
- **Validation** : Schémas Zod (voir `Types/Type.ts`).

## Système de Jetons

### Sous-collection `tokenAccount`
Document `main` pour chaque utilisateur.
- **Interface** : `TokenAccount` (dans `Types/tokens.ts`)
- **Champs** :
  - `balance`: nombre de jetons restants.
  - `totalEarned`: jetons cumulés à vie.
  - `totalSpent`: jetons consommés à vie.
  - `lastUpdated`: Timestamp Firestore.

### Sous-collection `tokenTransactions`
Historique de tous les mouvements de jetons.
- **Interface** : `TokenTransaction`
- **Champs** :
  - `type`: `SPEND` | `EARN` | `SIGNUP_BONUS`
  - `amount`: nombre de jetons (positif ou négatif).
  - `balance`: solde après transaction.
  - `reason`: description de l'action.
  - `featureId`: fonctionnalité liée (optionnel).

## État de l'Application (Stores)

### Store `application-storage` (LocalStorage)
Persiste les préférences de l'utilisateur.
- `selectedCVtypeBuild`: Type de construction choisi.
- `lastUsedTemplate`: Dernier modèle utilisé.
- `emailTemplate`: Préférence de template email.

## Documents

### IndexedDB (Dexie)
Utilisé pour le cache local des documents PDF générés pour un accès instantané hors-ligne.
- **Store** : `ApplicationDocumentStore`
