---
stepsCompleted: [1, 2, 3]
inputDocuments: 
  - "_bmad-output/planning-artifacts/prd.md"
  - "docs/architecture.md"
  - "_bmad-output/planning-artifacts/project-context.md"
---

# FasoBaraa - Epic Breakdown

## Overview

This document provides the complete epic and story breakdown for FasoBaraa, decomposing the requirements from the PRD, UX Design if it exists, and Architecture requirements into implementable stories.

## Requirements Inventory

### Functional Requirements

*   **FR1** : L'utilisateur peut obtenir un **score de compatibilité** (%) pour chaque offre d'emploi en fonction de son profil.
*   **FR2** : Le système peut analyser les données de "Mon Profil" pour identifier les forces et lacunes vis-à-vis d'une offre.
*   **FR3** : L'utilisateur peut lancer une "Recherche IA" qui priorise les offres selon leur pertinence.
*   **FR4** : L'utilisateur peut construire son CV et sa Lettre de Motivation via un système de "slots" modulaires.
*   **FR5** : L'IA peut générer ou reformuler le contenu des slots en fonction de l'offre d'emploi ciblée.
*   **FR6** : L'utilisateur peut prévisualiser les documents PDF générés en temps réel.
*   **FR7** : L'utilisateur peut **signer numériquement** ses documents via un canvas tactile (mobile) ou souris (desktop).
*   **FR8** : L'utilisateur peut importer des fichiers (PDF, Images) dans sa bibliothèque personnelle.
*   **FR9** : Le système peut suggérer une catégorie et un tag (ex: CNI, Diplôme) lors de l'import (Semi-Auto Tagging).
*   **FR10** : L'utilisateur peut classer, renommer et supprimer ses documents.
*   **FR11** : L'utilisateur peut rechercher un document par nom ou par tag dans sa bibliothèque.
*   **FR12** : L'utilisateur peut voir une **checklist de complétude** en temps réel pour une offre spécifique.
*   **FR13** : Le système peut sélectionner automatiquement les documents requis dans la bibliothèque ("Auto-fill").
*   **FR14** : L'utilisateur peut résoudre une erreur de pièce manquante directement depuis l'interface de postulation.
*   **FR15** : Le système peut fusionner le CV, la Lettre et les pièces jointes en un **PDF unique optimisé**.
*   **FR16** : L'utilisateur peut envoyer son dossier via Email ou WhatsApp.
*   **FR17** : L'utilisateur peut renseigner et modifier ses informations professionnelles et personnelles de base.
*   **FR18** : L'utilisateur peut consulter son solde de jetons (tokens) pour les actions IA.
*   **FR19** : L'utilisateur peut recevoir des notifications (in-app) pour les nouvelles offres matchées.
*   **FR20** : L'utilisateur peut générer et copier un **lien de parrainage unique**.
*   **FR21** : Le système crédite automatiquement des jetons au parrain après une inscription valide via son lien, dans la limite d'un **quota modifiable** (initialement fixé à 5 récompenses).
*   **FR22** : L'utilisateur peut consulter l'historique de ses parrainages et le nombre de récompenses restantes sur son quota.
*   **FR23** : L'administrateur peut modifier le quota de récompenses par utilisateur de manière globale ou individuelle.

### NonFunctional Requirements

*   **NFR1** : Navigation entre pages < 300ms. Chargement initial < 2s sur 3G.
*   **NFR2** : Génération et fusion de PDF complexes < 5 secondes.
*   **NFR3** : Utilisation de cache (Redis) pour minimiser les requêtes Firestore lourdes.
*   **NFR4** : Chiffrement des données personnelles au repos et en transit (HTTPS).
*   **NFR5** : Contrôles anti-fraude pour le système d'affiliation (IP, Device ID).
*   **NFR6** : Capacité à gérer 1000 inscriptions simultanées.
*   **NFR7** : Disponibilité cible de 99.9%.
*   **NFR8** : Respect des contrastes WCAG AA pour lecture en plein soleil.

### Additional Requirements

*   **Optimisation SEO** : Utilisation de **Next.js Metadata API** et **Server-Side Rendering (SSR)** pour les offres publiques.
*   **Mobile-First** : Design optimisé pour les terminaux mobiles récents et plus anciens (**Android WebView, Opera Mini**).
*   **Real-time Sync** : Utilisation des listeners **Firestore** pour la progression des dossiers, les notifications et le solde de jetons.
*   **Stack IA** : Intégration de **Groq (Llama 3.1)** via Vercel AI SDK pour la génération de documents.
*   **Génération PDF hybride** : **Puppeteer-core** (avec `@sparticuz/chromium`) pour les fusions complexes en environnement **Serverless (Vercel)** et **@react-pdf/renderer** pour les prévisualisations.
*   **Sécurité Hybride** : **Firebase Auth** pour les users et **JWT (Jose)** avec cookies HttpOnly pour sécuriser les routes API.
*   **Persistance Hybride** : Stockage Cloud + Cache local **IndexedDB** pour une rapidité accrue lors du "Dossier Build".
*   **Mises à jour Optimistes** : Application des changements d'abord au store **Zustand** pour une UX sans latence.

### FR Coverage Map

*   **FR1** (Score Matching) : Epic 3
*   **FR2** (Analyse Profil) : Epic 3
*   **FR3** (Recherche IA) : Epic 3
*   **FR4** (Documents Modulaires) : Epic 2
*   **FR5** (Génération IA slots) : Epic 2
*   **FR6** (Prévisualisation PDF) : Epic 2
*   **FR7** (Signature Numérique) : Epic 2
*   **FR8** (Import Documents) : Epic 1
*   **FR9** (Semi-Auto Tagging) : Epic 1
*   **FR10** (Gestion Documents) : Epic 1
*   **FR11** (Recherche Documents) : Epic 1
*   **FR12** (Checklist Complétude) : Epic 4
*   **FR13** (Auto-fill Dossier) : Epic 4
*   **FR14** (Résolution Erreur) : Epic 4
*   **FR15** (Fusion PDF) : Epic 4
*   **FR16** (Envoi Email/WA) : Epic 4
*   **FR17** (Gestion Profil) : Epic 1
*   **FR18** (Solde Jetons) : Epic 1
*   **FR19** (Notifications Offres) : Epic 3
*   **FR20** (Lien Parrainage) : Epic 5
*   **FR21** (Crédit Jetons) : Epic 5
*   **FR22** (Historique Parnainage) : Epic 5
*   **FR23** (Admin Quota) : Epic 5

## Epic List

### Epic 1 : Profil & Bibliothèque de Documents
Permettre au candidat de créer sa base de données personnelle pour ses futures candidatures (Profil & Documents organisés).
**FRs couverts :** FR8, FR9, FR10, FR11, FR17, FR18.

### Epic 2 : Création de Documents Modulaires & Signés
Rendre la création de CV et lettres dynamique, assistée par l'IA et prête pour la signature numérique.
**FRs couverts :** FR4, FR5, FR6, FR7.

### Epic 3 : Intelligence de Matching (L'Assistant IA)
Aider le candidat à identifier les offres les plus pertinentes grâce au scoring de compatibilité IA.
**FRs couverts :** FR1, FR2, FR3, FR19.

#### Epic 4 : Postulation Express (Dossier Build)
Automatiser le montage du dossier final, la fusion PDF et l'envoi aux recruteurs.
**FRs couverts :** FR12, FR13, FR14, FR15, FR16.

### Epic 5 : Système d'Affiliation & Croissance
Attirer du trafic organique via un système de parrainage récompensé par des jetons.
**FRs couverts :** FR20, FR21, FR22, FR23.

### Story 5.1 : Génération du Lien de Parrainage Unique
**As a** Candidat (Parrain),
**I want** générer et copier mon lien personnel de parrainage,
**So that** je puisse le partager sur WhatsApp, Email ou réseaux sociaux.

**Acceptance Criteria:**
*   **Given** que je suis connecté à mon compte.
*   **When** je clique sur "Partager mon lien" dans mon profil.
*   **Then** le système génère un lien unique contenant mon identifiant utilisateur.
*   **And** le lien est automatiquement copié dans mon presse-papier.

### Story 5.2 : Système Anti-Fraude & Validation Inscription
**As a** Système,
**I want** valider que l'inscription d'un filleul est légitime,
**So that** le système de jetons ne soit pas abusé par des bots ou des multi-comptes.

**Acceptance Criteria:**
*   **Given** qu'un nouvel utilisateur s'inscrit via un lien d'affiliation.
*   **When** le compte est créé.
*   **Then** le système vérifie l'IP et le Device ID du nouvel utilisateur.
*   **And** si aucune fraude n'est détectée, l'inscription est marquée comme "Affiliation Valide".

### Story 5.3 : Récompense Automatique en Jetons
**As a** Candidat (Parrain),
**I want** recevoir des jetons bonus automatiquement après une inscription validée,
**So that** je sois récompensé pour avoir ramené du trafic.

**Acceptance Criteria:**
*   **Given** qu'une inscription est marquée comme "Affiliation Valide".
*   **When** le quota de parrainages du parrain n'est pas encore atteint.
*   **Then** le solde de jetons du parrain est crédité du montant bonus défini.
*   **And** le parrain reçoit une notification "Bonus Parrainage activé".

### Story 5.4 : Suivi des Parrainages & Quota (Max 5)
**As a** Candidat,
**I want** voir le nombre d'amis parrainés et mon quota restant,
**So that** je sache quand mon quota de récompenses sera épuisé.

**Acceptance Criteria:**
*   **Given** ma page de parrainage.
*   **When** je la consulte.
*   **Then** je vois une jauge indiquant le nombre de parrainages réussis (ex: 3/5).
*   **And** je vois l'historique des dates des parrainages validés.

### Story 5.5 : Console Admin pour Quotas Modifiables
**As a** Administrateur,
**I want** modifier le quota de parrainages autorisé pour un utilisateur spécifique,
**So that** je puisse récompenser davantage les utilisateurs très actifs.

**Acceptance Criteria:**
*   **Given** que je suis sur l'interface d'administration.
*   **When** je modifie la valeur "Reward Quota" pour un utilisateur.
*   **Then** le nouvel utilisateur peut immédiatement gagner des jetons pour ses futurs parrainages au-delà de la limite initiale.

---

## Epic 1 : Profil & Bibliothèque de Documents

L'objectif de cet Epic est de fournir au candidat un espace centralisé pour gérer son identité professionnelle et ses justificatifs.

### Story 1.1 : Configuration du Profil de Base
**As a** Candidat,
**I want** renseigner mes informations personnelles et professionnelles,
**So that** mon profil soit prêt pour être utilisé dans mes candidatures.

**Acceptance Criteria:**
*   **Given** que je suis sur la page "Mon Profil".
*   **When** je saisis mon nom, prénom et mon titre professionnel actuel.
*   **Then** les informations sont sauvegardées de manière persistante dans Firestore.
*   **And** elles sont immédiatement visibles dans l'interface sans rechargement (Zustand sync).

### Story 1.2 : Tableau de bord des Jetons
**As a** Candidat,
**I want** voir mon solde de jetons sur mon dashboard,
**So that** je sache combien d'actions IA je peux encore effectuer.

**Acceptance Criteria:**
*   **Given** que j'ai un compte avec un solde de jetons.
*   **When** je navigue sur l'application.
*   **Then** une pastille ou un compteur de jetons est visible dans la navigation ou sur le profil.
*   **And** le solde diminue en temps réel après une action IA (Score Matching, Génération de lettre).

### Story 1.3 : Importation de Documents dans "Mes documents"
**As a** Candidat,
**I want** uploader mes documents (PDF, Images) dans ma bibliothèque,
**So that** je puisse les réutiliser pour mes futurs dossiers de postulation.

**Acceptance Criteria:**
*   **Given** que je suis dans l'espace "Mes documents".
*   **When** je sélectionne un fichier PDF ou Image depuis mon appareil.
*   **Then** le fichier est uploadé sur Firebase Storage et lié à mon compte.
*   **And** il apparaît dans la liste "Tous les documents" avec sa date d'importation.

### Story 1.4 : Suggestion intelligente de Tags (Semi-Auto Tagging)
**As a** Candidat,
**I want** que le système me suggère une catégorie pour mon document uploadé,
**So that** je gagne du temps sur le classement de mes pièces jointes.

**Acceptance Criteria:**
*   **Given** que j'uploade un fichier nommé "diplome_bac.pdf".
*   **When** l'importation est terminée.
*   **Then** le système analyse le nom du fichier et suggère la catégorie "Documents académiques".
*   **And** je peux confirmer la suggestion ou la modifier en un clic.

### Story 1.5 : Gestion et Classement des documents
**As a** Candidat,
**I want** pouvoir renommer, supprimer ou changer la catégorie de mes documents,
**So that** ma bibliothèque reste organisée et propre.

**Acceptance Criteria:**
*   **Given** que j'ai un document existant dans ma bibliothèque.
*   **When** j'enclenche le menu d'actions (Renommer ou Supprimer).
*   **Then** l'action est répercutée immédiatement sur l'UI (Optimistic Update).
*   **And** en cas de suppression, le fichier est retiré du storage et de Firestore.

### Story 1.6 : Recherche et Filtrage dans la bibliothèque
**As a** Candidat,
**I want** rechercher mes documents par nom ou par tag,
**So that** je puisse retrouver rapidement une pièce spécifique pour un dossier.

**Acceptance Criteria:**
*   **Given** que j'ai plusieurs documents dans ma liste.
*   **When** je saisis un mot-clé dans la barre de recherche.
*   **Then** la liste se met à jour instantanément pour n'afficher que les documents dont le nom ou le tag contient le mot-clé.

---

## Epic 2 : Création de Documents Modulaires & Signés

Rendre la création de CV et lettres dynamique, assistée par l'IA et prête pour la signature numérique.

### Story 2.1 : Éditeur de CV par "Slots"
**As a** Candidat,
**I want** construire mon CV en manipulant des sections (slots) indépendantes,
**So that** je puisse personnaliser chaque partie sans tout réécrire.

**Acceptance Criteria:**
*   **Given** que je suis dans l'éditeur de CV.
*   **When** je clique sur une section (ex: Expériences).
*   **Then** je peux éditer le contenu de ce slot spécifique.
*   **And** le rendu du document se met à jour pour refléter ce changement.

### Story 2.2 : Génération IA de contenu pour Slots
**As a** Candidat,
**I want** que l'IA reformule le contenu d'un slot en fonction d'une offre,
**So that** mon document soit parfaitement aligné avec les attentes du recruteur.

**Acceptance Criteria:**
*   **Given** que j'ai sélectionné un slot et une offre d'emploi.
*   **When** je clique sur "Améliorer par IA".
*   **Then** le système génère une version optimisée du texte.
*   **And** je peux choisir d'utiliser la version IA ou garder l'originale.

### Story 2.3 : Module de Prévisualisation Temps Réel (React-PDF)
**As a** Candidat,
**I want** voir le rendu PDF final de mon document au fur et à mesure des modifications,
**So that** je sois sûr de la mise en page avant l'envoi.

**Acceptance Criteria:**
*   **Given** l'éditeur ouvert.
*   **When** je modifie un texte ou une photo.
*   **Then** le volet de prévisualisation PDF se rafraîchit en moins de 1 seconde.
*   **And** je peux zoomer ou naviguer dans le PDF prévisualisé.

### Story 2.4 : Signature Numérique Tactile/Souris
**As a** Candidat,
**I want** signer mon document professionnel directement depuis l'application,
**So that** mon CV/Lettre soit authentifié et prêt à l'envoi.

**Acceptance Criteria:**
*   **Given** que j'ai terminé l'édition de mon document.
*   **When** je clique sur "Signer mon document".
*   **Then** un canvas s'ouvre pour me permettre de dessiner ma signature.
*   **And** la signature est incrustée à l'endroit prévu dans le document final généré.

---

## Epic 3 : Intelligence de Matching (L'Assistant IA)

Aider le candidat à identifier les offres les plus pertinentes grâce au scoring de compatibilité IA.

### Story 3.1 : Calcul du Score de Compatibilité (%)
**As a** Candidat,
**I want** voir un score de correspondance sur chaque offre d'emploi,
**So that** je puisse prioriser les offres qui me correspondent le mieux.

**Acceptance Criteria:**
*   **Given** que mon profil est rempli et que je consulte une offre.
*   **When** le système compare mes compétences avec les exigences de l'offre.
*   **Then** un score de compatibilité (%) est affiché sur l'aperçu de l'offre.
*   **And** le calcul est mis en cache (Redis) pour éviter des appels IA redondants.

### Story 3.2 : Analyse des Forces & Lacunes
**As a** Candidat,
**I want** comprendre le détail de mon score de matching,
**So that** je puisse identifier mes points forts et les compétences qui me manquent.

**Acceptance Criteria:**
*   **Given** qu'une offre affiche un score de compatibilité.
*   **When** je clique sur le score ou un bouton "Voir l'analyse".
*   **Then** un panneau détaille les points de correspondance (ex: "Compétence X validée").
*   **And** il liste les lacunes éventuelles (ex: "Il vous manque l'expérience Y").

### Story 3.3 : Recherche IA Priorisée
**As a** Candidat,
**I want** trier ou filtrer les offres par "Pertinence IA",
**So that** les meilleures opportunités apparaissent en haut de ma liste.

**Acceptance Criteria:**
*   **Given** que je suis sur la liste des offres d'emploi.
*   **When** j'active le filtre "Priorité IA".
*   **Then** la liste est réorganisée selon les scores de matching décroissants.

### Story 3.4 : Alertes de Matching (Notifications)
**As a** Candidat,
**I want** être notifié lorsqu'une nouvelle offre à haut score est publiée,
**So that** je sois le premier informé des meilleures opportunités.

**Acceptance Criteria:**
*   **Given** qu'une nouvelle offre est publiée dans le système.
*   **When** le système détecte un score de matching > 80% avec mon profil.
*   **Then** une notification in-app apparaît sur mon compte.
*   **And** je peux cliquer pour ouvrir directement l'offre correspondante.

---

## Epic 4 : Postulation Express (Dossier Build)

Automatiser le montage du dossier final, la fusion PDF et l'envoi aux recruteurs.

### Story 4.1 : Checklist de Complétude Temps Réel
**As a** Candidat,
**I want** voir une checklist des pièces manquantes pour une offre spécifique,
**So that** je sache exactement ce qu'il me reste à faire pour postuler.

**Acceptance Criteria:**
*   **Given** que je suis sur le détail d'une offre d'emploi.
*   **When** je clique sur "Postuler".
*   **Then** une liste affiche les documents requis (CV, Lettre, Attestations).
*   **And** des indicateurs visuels (✅/❌) montrent ce qui est déjà prêt.

### Story 4.2 : Assistant Auto-fill Intelligent
**As a** Candidat,
**I want** que le système sélectionne automatiquement les documents requis dans ma bibliothèque,
**So that** je ne perde pas de temps à les chercher manuellement.

**Acceptance Criteria:**
*   **Given** que j'ai des documents taggués (ex: "CNI", "Diplôme") dans ma bibliothèque.
*   **When** j'ouvre le flux de postulation.
*   **Then** le système remplit par défaut les emplacements requis avec les documents correspondants les plus récents.

### Story 4.3 : Résolution d'Erreur Contextuelle
**As a** Candidat,
**I want** uploader un document manquant directement depuis l'interface de postulation,
**So that** je ne sois pas obligé d'abandonner mon flux pour aller dans "Mes documents".

**Acceptance Criteria:**
*   **Given** qu'un document est marqué manquant dans ma checklist.
*   **When** je clique sur "Ajouter ce document".
*   **Then** un bouton d'upload dédié s'ouvre.
*   **And** une fois le fichier ajouté, la checklist se met à jour instantanément.

### Story 4.4 : Moteur de Fusion PDF (Serverless)
**As a** Candidat,
**I want** générer un dossier de candidature unique fusionnant tous mes documents,
**So that** mon envoi soit propre et professionnel pour le recruteur.

**Acceptance Criteria:**
*   **Given** que tous les documents requis sont valides.
*   **When** je clique sur "Générer mon dossier".
*   **Then** une fonction Cloud (Vercel) utilise Puppeteer-core pour fusionner le CV, la Lettre et les pièces jointes en un seul PDF.
*   **And** le fichier final est disponible en prévisualisation.

### Story 4.5 : Envoi Multi-canal (Email / WhatsApp)
**As a** Candidat,
**I want** envoyer mon dossier final via l'email du recruteur ou son WhatsApp,
**So that** je puisse postuler selon le canal le plus efficace pour l'entreprise.

**Acceptance Criteria:**
*   **Given** que mon dossier PDF final est généré.
*   **When** je sélectionne le canal d'envoi.
*   **Then** le système pré-remplit le message et joint le PDF.
*   **And** une confirmation d'envoi est enregistrée dans mon historique.

---

## Epic 7 : Stabilisation du Module Documents (Tech Debt)
Cet Epic vise à résoudre les incohérences de types et d'état dans les modules critiques de génération (CV et Lettre), identifiées lors de l'analyse technique (Build Errors).

### Story 7.1 : Unification du Store CV (Zustand)
**As a** Développeur,
**I want** corriger les types et les exports du `CVBuildStore` et `CVPréConfigStore`,
**So that** l'application ne crashe pas lors de la compilation et que l'auto-complétion fonctionne.

**Acceptance Criteria:**
*   **Given** les stores de construction de CV.
*   **When** le build est lancé.
*   **Then** tous les types (`Etude_Info`, `Formation_Info`) sont correctement exportés.
*   **And** les propriétés `PreConfigTab` et `PreConfigField` sont accessibles.

### Story 7.2 : Typage Strict du State Application (Lettre & Email)
**As a** Développeur,
**I want** ajouter les propriétés manquantes (`selectedTemplate`, `PreConfigUse`) au type `ApplicationState` et `General_Lettre_Info`,
**So that** les composants `Header`, `Drawer` et `Lettre_Content` manipulent des objets valides.

**Acceptance Criteria:**
*   **Given** le module Lettre de Motivation.
*   **When** je navigue dans le carrousel de templates.
*   **Then** `setSelectedTemplate` est reconnu par TypeScript.
*   **And** `PreConfigUse` est correctement défini dans `General_Lettre_Info` ou supprimé si obsolète.

---

## Epic 8 : Fiabilisation des Composants Core (Tech Debt)
Cet Epic se concentre sur la correction des composants utilitaires transverses utilisés dans toute l'application.

### Story 8.1 : Correction du Composant FileUpload
**As a** Développeur,
**I want** corriger les erreurs de typage et de variables non définies (`accept`) dans `file-upload.tsx`,
**So that** l'upload de fichiers soit robuste et type-safe.

**Acceptance Criteria:**
*   **Given** le composant `FileUpload`.
*   **When** il est utilisé dans un formulaire.
*   **Then** la prop `accept` est correctement passée.
*   **And** les types de fichiers (Array vs Single) sont cohérents.

### Story 8.2 : Nettoyage des Utils et Imports Morts
**As a** Développeur,
**I want** supprimer les références aux modules inexistants (`@/lib/zustand/Store`) et corriger les utilitaires PDF,
**So that** le projet soit propre et maintenable.

**Acceptance Criteria:**
*   **Given** le dossier `lib/utils`.
*   **When** je lance `tsc`.
*   **Then** aucune erreur d'import relatif invalide n'est levée.
*   **And** les conversions de types dans `pdfCompression.ts` sont valides.
