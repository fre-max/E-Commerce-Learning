stepsCompleted: [1, 2]
inputDocuments: ["docs/index.md", "docs/architecture.md", "docs/api-contracts.md", "docs/data-models.md"]
session_topic: "Amélioration des fonctionnalités existantes et exploration de nouvelles opportunités pour le confort et l'utilité des utilisateurs (candidats)."
session_goals: "Générer une liste d'idées concrètes et établir un plan d'action pour les prochaines étapes."
selected_approach: 'ai-recommended'
techniques_used: ['SCAMPER Method', 'What If Scenarios', 'Reverse Brainstorming']
ideas_generated: []
context_file: 'docs/index.md'

# Brainstorming Session Results

**Facilitator:** Alfred
**Date:** 2026-01-10

## Session Overview

**Topic:** Analyse de la pertinence et peaufinage des fonctionnalités existantes de FasoBaraa.
**Goals:** Identifier les améliorations de précision, de fluidité et d'utilité pour les outils actuels (CV, Tokens, Postulation) et établir un plan de "polissage" technique et UX.

### Context Guidance

Ce brainstorming s'appuie sur la documentation récente du projet **FasoBaraa**. Les axes majeurs identifiés sont :
- Optimisation de la génération de CV et des templates.
- Amélioration du système de jetons et de la monétisation.
- Finalisation du tableau de bord (actuellement en construction).
- Expansion des méthodes de postulation (WhatsApp, Email).

## Technique Selection

**Approach:** Focus sur le Raffinement (Pivoté)
**Analysis Context:** Maximiser la valeur des outils déjà en place.

**Recommended Techniques:**

- **SCAMPER Method (Optimisation):** Pour ajuster, simplifier ou améliorer chaque module existant.
### 2. Five Whys (Analyse de la Pertinence : CV Modulaire/Verrouillé)

**La Question Centrale :** "Pourquoi avons-nous besoin d'un CV avec des champs verrouillés et modulables ?"

- **Pourquoi ? (Niveau 1) :** Pour permettre au candidat de personnaliser son CV sans refaire tout le travail à chaque fois.
- **Pourquoi est-ce important ? (Niveau 2) :** Parce qu'un CV "générique" est souvent rejeté.
- **Pourquoi le verrouillage ? (Niveau 3) :** Pour sécuriser les informations "socles" et ne se concentrer que sur l'adaptation à l'offre.
- **Pourquoi est-ce un "Game Changer" ? (Niveau 4) :** C'est du **"Just-in-Time Tailoring"**. L'utilisateur adapte son CV *au moment précis* où il postule, directement dans le flux de candidature.
- **Conclusion de Pertinence :** Le besoin est réel. C'est l'étape où le candidat passe de "J'ai un CV" à "J'ai LE CV pour ce poste".

---

### 3. Reverse Brainstorming (Polissage de l'Onboarding)

**Points de Friction Identifiés :** Redondance, manque de visuel, charge cognitive élevée.
**Flipping :** Pré-remplissage, Live Preview, zones en surbrillance.

## Synthèse et Évaluation

| **Lettre Modulaire (Verrouillée)** | Très Élevé (Gain de temps) | Élevée | 1 |
| **Portfolio Web Public** | Élevé (Trafic + Image) | Moyenne | 2 |
| **CV Modulaire (Just-in-Time)** | Très Élevé (Conversion) | Élevée | 1 |
| **UX Polish (Preview & Highlight)** | Élevé (Confort) | Élevée | 1 |

## Plan d'Action (Roadmap)

### Étape 1 : Consolidation du Système Modulaire (CV & Lettres)
1.  **Recherche** : Analyser le code déjà écrit pour le "CV Modulaire" et identifier l'état d'avancement.
2.  **Harmonisation** : Appliquer la même logique (Store, Locking, UI) aux **Lettres de Motivation**.
3.  **Backend** : S'assurer que les structures de données supportent le verrouillage des sections dans Firebase.

### Étape 2 : Flux d'Onboarding Unifié
1.  Intégrer les sections modulables des CV *et* des Lettres dans le tunnel de postulation rapide.
1.  **Live Preview** : Implémenter un mode "Highlight" dans les templates de CV existants qui met en évidence les zones en cours d'édition pendant la postulation.
2.  **Indicateurs** : Ajouter des micro-animations ou des badges pour guider l'utilisateur vers ce qu'il doit impérativement adapter (ex: "L'offre demande la compétence X, voulez-vous l'ajouter ici ?").

### Étape 3 : Expansion Portfolio (Long terme)
1.  **Public Routes** : Créer des routes dynamiques `/u/[username]` pour la consultation publique.
2.  **Analytique** : Mettre en place un suivi simple des vues pour le tableau de bord candidat.

---
**Rapport finalisé le 10/01/2026 par Alfred (Antigravity).**

**AI Rationale:** Ce trio permet de passer d'une logique de "quantité" à une logique de "qualité et pertinence".

## Technique Execution Results

### 1. SCAMPER Method (Amélioration de l'Existant)

**S - Substituer (Substituer le CV PDF par un Portfolio Web)**

- **L'idée :** Créer un espace "Portfolio" ou "Page Profil" publique pour chaque candidat. Au lieu d'envoyer un simple PDF, l'utilisateur partage un lien unique (`fasobara.com/u/nom-utilisateur`).
- **Points Forts :**
    - **Design Premium** : Une page web moderne et réactive qui surpasse visuellement un PDF statique.
    - **SEO & Trafic** : Attire les recruteurs sur la plateforme FasoBaraa.
    - **Mise à jour directe** : Les modifications du candidat sont visibles instantanément via le lien, sans avoir à renvoyer un fichier.
- **Pistes de développement :** Intégration d'un bouton de contact direct ou de téléchargement du CV au format PDF depuis la page.

---

**C - Combiner**

**Élément suivant :** Comment pourrions-nous **Combiner** ce portfolio web ou les fonctionnalités actuelles avec d'autres systèmes pour créer plus de valeur ?
*   Exemple : Combiner le profil avec l'IA pour générer un "Pitch Vidéo" ou un résumé audio ?
*   Exemple : Combiner le système de jetons avec la visibilité du profil (ex: dépenser des jetons pour être mis en avant auprès des recruteurs) ?
