# 📚 Documentation FasoBaraa

Bienvenue dans la documentation technique du projet **FasoBaraa**, la plateforme de gestion de carrière intelligente.

## Aperçu du Projet

FasoBaraa est une application Next.js 15 permettant aux candidats de gérer leur profil professionnel, de créer des CV et des lettres de motivation assistés par l'IA, et de postuler directement à des offres d'emploi.

### Informations Clés
- **Type de Projet** : Web Monolith (Next.js)
- **Langage Principal** : TypeScript
- **Architecture** : App Router, layered (UI -> Store -> API -> Database)

## Index de la Documentation

### 🏗️ Architecture & Structure
- [**Architecture Globale**](./architecture.md) : Vue d'ensemble de la stack technique et des principes de design.
- [**Analyse de l'Arborescence**](./source-tree-analysis.md) : Guide des dossiers et des composants critiques.

### 💻 Développement & API
- [**Guide de Développement**](./development-guide.md) : Setup, commandes et conventions de code.
- [**Contrats API**](./api-contracts.md) : Catalogue des endpoints et schémas de requêtes/réponses.

### 📊 Données
- [**Modèles de Données**](./data-models.md) : Schémas Firestore, types TypeScript et persistence Zustand.

## Prochaines Étapes
- Explorer le dossier `app/` pour comprendre le routage.
- Consulter `lib/zustand/` pour voir comment l'état est géré côté client.
- Voir `app/api/` pour les intégrations tierces (AI, Firebase, PDF).

---
*Documentation générée automatiquement le 9 janvier 2026.*
