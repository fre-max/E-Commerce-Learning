---
stepsCompleted: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]
inputDocuments: 
  - "_bmad-output/planning-artifacts/project-context.md"
  - "docs/analysis/brainstorming-session-2026-01-10.md"
  - "docs/api-contracts.md"
  - "docs/architecture.md"
  - "docs/data-models.md"
  - "docs/development-guide.md"
  - "docs/index.md"
  - "docs/project-scan-report.json"
  - "docs/source-tree-analysis.md"
workflowType: 'prd'
lastStep: 11
briefCount: 0
researchCount: 0
brainstormingCount: 1
projectDocsCount: 8
---

# Product Requirements Document - FasoBaraa

**Author:** Alfred
**Date:** 10 Janvier 2026

## Executive Summary

FasoBaraa est une plateforme de recrutement innovante conçue pour simplifier et optimiser le processus de candidature pour les chercheurs d'emploi. Le produit se concentre sur l'utilisation de l'IA pour générer des documents (CV et lettres de motivation) parfaitement adaptés aux offres d'emploi, tout en offrant un espace de gestion documentaire centralisé.

L'objectif principal du MVP est de permettre à l'utilisateur de construire un "dossier de candidature" complet de manière fluide :
1.  **Génération/Sélection de CV** assistée par IA.
2.  **Rédaction de lettres de motivation dynamiques** et personnalisées.
3.  **Gestion documentaire intelligente** ("Mes documents") permettant de classer et de réutiliser facilement ses pièces jointes (CNI, diplômes, etc.).
4.  **Postulation simplifiée** (via Email/WhatsApp) avec un système de "build de dossier" qui rassemble automatiquement les pièces nécessaires.

### What Makes This Special

Ce qui différencie FasoBaraa, c'est l'**automatisation du flux documentaire**. Contrairement aux plateformes classiques où l'utilisateur doit jongler avec ses fichiers locaux, FasoBaraa propose une intégration directe : chaque document créé ou importé peut être instantanément classé et réutilisé pour de futures candidatures. Le système "Auto-fill" du dossier de candidature, qui fait correspondre intelligemment les documents requis d'une offre avec la bibliothèque de l'utilisateur, réduit drastiquement le temps de postulation.

## Project Classification

**Technical Type:** Web Application (Next.js/Firebase)
**Domain:** RH / Recrutement (Human Resources Technology)
**Complexity:** Medium (Gestion de fichiers, intégration IA, synchronisation multi-stores)
**Project Context:** Brownfield - Extension et optimisation d'un système existant.

### Success Criteria

Pour FasoBaraa, le succès ne se mesure pas seulement par la technologie, mais par l'impact réel sur le quotidien des candidats.

### User Success

*   **Le Moment "Aha!"** : Lorsqu'un utilisateur voit son CV et sa lettre de motivation se transformer instantanément pour correspondre à une offre spécifique, avec ses documents officiels déjà prêts à être joints.
*   **Taux d'Utilisation du Dossier** : Fréquence à laquelle les utilisateurs utilisent le système de "Dossier de candidature" pour postuler plutôt que de simples méthodes manuelles.
*   **Satisfaction de Postulation** : Le sentiment de confiance du candidat lorsqu'il envoie un dossier complet et professionnel en moins de 2 minutes.

### Business Success

*   **Nombre d'Utilisateurs Actifs (KPI Maître)** : Croissance mensuelle de la base d'utilisateurs engagés qui créent ou importent des documents.
*   **Taux de Rétention** : Capacité à ramener un utilisateur sur la plateforme pour sa prochaine candidature.

### Technical Success

*   **Fiabilité de l'IA** : Précision et pertinence des textes générés par l'IA pour les lettres de motivation (minimalisation des corrections manuelles nécessaires).
*   **Sécurité et Confidentialité** : Stockage sécurisé des documents personnels (CNI, diplômes) avec une gestion robuste dans Firebase et IndexedDB.
*   **Performance du Flux** : Temps de chargement et de génération fluide (moins de 5 secondes pour une génération de lettre).

### Measurable Outcomes

*   Atteindre un seuil critique d'utilisateurs actifs pour valider le MVP.
*   Ratio de documents générés par l'IA vs documents importés manuellement.

## Product Scope

### MVP - Minimum Viable Product

*   **Mon CV** : Flux 100% IA/Modulaire (retrait des pré-configurés). Export PDF.
*   **Lettre de Motivation** : Génération dynamique et personnalisable.
*   **Mes Documents** : Espace de stockage classé (Identité, Académique, Pro, Autres). Intégration directe après création.
*   **Système d'Offres** : Consultation et cycle de postulation (Email/WhatsApp).
*   **Dossier de Candidature** : Montage automatique (Auto-fill) et fusion de PDF.
*   **Sections Temporaires** : Dashboard et "Mon email" mis en "En construction".

### Growth Features (Post-MVP)

*   **Dashboard Complet** : Statistiques de candidatures et suivi des réponses recruteurs.
*   **Espace "Mon Email"** : Gestion directe des communications avec les recruteurs depuis la plateforme.
*   **Portfolio Public** : Lien unique (`/u/username`) pour présenter son profil en ligne de façon premium.

### Vision (Future)

## Innovation & Novel Patterns

FasoBaraa se distingue par une approche "AI-First" qui transforme la recherche d'emploi en une expérience assistée et optimisée.

### Detected Innovation Areas

*   **AI Research & Matching Score** : Utilisation de l'IA pour analyser le profil de l'utilisateur ("Mon Profil") et le comparer aux offres disponibles. Chaque offre reçoit un **score de compatibilité**, permettant au candidat de prioriser ses efforts là où il a le plus de chances de réussir.
*   **Modular Document Flow (CV & Lettres)** : Application du concept de **"Just-in-Time Tailoring"**. Les documents ne sont plus des fichiers statiques mais des composants modulaires (slots) qui s'adaptent dynamiquement à l'offre au moment de la postulation. Ce système est appliqué de manière équivalente aux CV et aux Lettres de Motivation.
*   **Auto-fill de Dossier Intelligent** : Transformation de la bibliothèque "Mes documents" en un "sac à dos" intelligent. Le système détecte les pièces requises par une offre (CNI, Diplômes) et les "pêche" automatiquement dans la bibliothèque de l'utilisateur.

### Validation Approach

*   **Précision du Scoring** : Test de l'algorithme d'IA sur des jeux de données (profils/offres) pour vérifier que les scores reflètent bien la réalité des compétences.
*   **Fluidité du "Build"** : Vérifier que la transition entre la génération de la lettre et le montage du dossier se fait sans rechargement de page lourd.

### Risk Mitigation

*   **Hallucination de l'IA** : S'assurer que les lettres générées restent factuelles par rapport au profil utilisateur.
*   **Erreur d'Auto-fill** : Permettre toujours une vérification manuelle finale par l'utilisateur avant l'envoi du dossier fusionné.

---

## Product Scope & Priorities

Le scope est piloté par la volonté d'offrir une expérience de postulation "sans friction" tout en maîtrisant la complexité technique pour le lancement.

### Must-Have (Cœur du MVP)
*   **AI Matching & Scoring** : Analyse du profil vs offre et affichage du score de compatibilité.
*   **Modular Document Build** : Système de "slots" pour CV et Lettres de Motivation (Just-in-Time Tailoring).
*   **Signature Numérique** : Intégration d'un canvas de signature tactile (déjà amorcé dans le code) pour finaliser les documents.
*   **Gestionnaire "Mes documents"** : Bibliothèque centrale avec **Semi-Auto Tagging** (suggestion IA de catégorie lors de l'import).
*   **Flux de Postulation** : Envoi de dossier fusionné via Email ou WhatsApp.

### Should-Have (Polissage Prioritaire)
*   **Système d'Affiliation (Growth)** : Génération d'un lien unique de parrainage et récompense en jetons pour chaque nouvelle inscription réussie.
*   **Dashboard "QuickCheck"** : Une vue simplifiée montrant si l'utilisateur est "Prêt à postuler" pour ses offres favorites.
*   **Résolution d'Erreurs Assistée** : Bouton direct pour ajouter une pièce manquante sans quitter le dossier.
*   **Recherche de Documents** : Filtre et recherche textuelle dans la bibliothèque.

### Nice-to-Have (Post-MVP)
*   **Portfolio Public** : Page de profil publique (`/u/username`) pour le personal branding.
*   **Analytics Recruteur** : Savoir si le mail a été ouvert.
*   **Coach IA Conversationnel** : Assistance vocale ou chat pour la préparation d'entretien.

---

## Functional Requirements

Cette section définit le "Contrat de Capacités" de FasoBaraa. Tout ce qui n'est pas listé ici ne sera pas implémenté dans le cadre de ce contrat.

### 1. IA & Intelligence de Matching
*   **FR1** : L'utilisateur peut obtenir un **score de compatibilité** (%) pour chaque offre d'emploi en fonction de son profil.
*   **FR2** : Le système peut analyser les données de "Mon Profil" pour identifier les forces et lacunes vis-à-vis d'une offre.
*   **FR3** : L'utilisateur peut lancer une "Recherche IA" qui priorise les offres selon leur pertinence.

### 2. Création de Documents Modulaires (CV & Lettres)
*   **FR4** : L'utilisateur peut construire son CV et sa Lettre de Motivation via un système de "slots" modulaires.
*   **FR5** : L'IA peut générer ou reformuler le contenu des slots en fonction de l'offre d'emploi ciblée.
*   **FR6** : L'utilisateur peut prévisualiser les documents PDF générés en temps réel.
*   **FR7** : L'utilisateur peut **signer numériquement** ses documents via un canvas tactile (mobile) ou souris (desktop).

### 3. Bibliothèque de Documents ("Mes documents")
*   **FR8** : L'utilisateur peut importer des fichiers (PDF, Images) dans sa bibliothèque personnelle.
*   **FR9** : Le système peut suggérer une catégorie et un tag (ex: CNI, Diplôme) lors de l'import (Semi-Auto Tagging).
*   **FR10** : L'utilisateur peut classer, renommer et supprimer ses documents.
*   **FR11** : L'utilisateur peut rechercher un document par nom ou par tag dans sa bibliothèque.

### 4. Montage de Dossier & Postulation
*   **FR12** : L'utilisateur peut voir une **checklist de complétude** en temps réel pour une offre spécifique.
*   **FR13** : Le système peut sélectionner automatiquement les documents requis dans la bibliothèque ("Auto-fill").
*   **FR14** : L'utilisateur peut résoudre une erreur de pièce manquante directement depuis l'interface de postulation.
*   **FR15** : Le système peut fusionner le CV, la Lettre et les pièces jointes en un **PDF unique optimisé**.
*   **FR16** : L'utilisateur peut envoyer son dossier via Email ou WhatsApp.

### 5. Profil & Compte Utilisateur
*   **FR17** : L'utilisateur peut renseigner et modifier ses informations professionnelles et personnelles de base.
*   **FR18** : L'utilisateur peut consulter son solde de jetons (tokens) pour les actions IA.
*   **FR19** : L'utilisateur peut recevoir des notifications (in-app) pour les nouvelles offres matchées.

---

### 6. Système d'Affiliation & Croissance
*   **FR20** : L'utilisateur peut générer et copier un **lien de parrainage unique**.
*   **FR21** : Le système crédite automatiquement des jetons au parrain après une inscription valide via son lien, dans la limite d'un **quota modifiable** (initialement fixé à 5 récompenses).
*   **FR22** : L'utilisateur peut consulter l'historique de ses parrainages et le nombre de récompenses restantes sur son quota.
*   **FR23** : L'administrateur peut modifier le quota de récompenses par utilisateur de manière globale ou individuelle.

---

## Non-Functional Requirements

Ces exigences garantissent la qualité, la fiabilité et la performance de FasoBaraa.

### 1. Performance
*   **Temps de Réponse** : Navigation entre pages < 300ms. Chargement initial de l'application < 2s sur une connexion 3G stable.
*   **Génération de Documents** : La génération et la fusion de PDF complexes ne doivent pas excéder 5 secondes.
*   **Optimisation Mobile** : Utilisation de techniques de mise en cache (Redis) pour minimiser les requêtes lourdes vers Firestore.

### 2. Sécurité & Protection des Données
*   **Chiffrement** : Toutes les données personnelles et documents sont chiffrés en transit (HTTPS) et au repos (Firebase Storage/Firestore rules).
*   **Anti-Fraude (Affiliation)** : Mise en place de contrôles de cohérence (ID de l'appareil, IP, délai d'inscription) pour prévenir l'abus du système de parrainage.
*   **Confidentialité** : Les documents ne sont accessibles qu'à l'utilisateur propriétaire et aux serveurs de traitement (fusion PDF).

### 3. Scalabilité & Disponibilité
*   **Charge Utilisateur** : Capacité à supporter au moins 1000 inscriptions simultanées lors de campagnes marketing sans dégradation de performance.
*   **Disponibilité (SLA)** : Cible de disponibilité de 99.9%. Les maintenances doivent être planifiées et annoncées via une bannière in-app.

### 4. Accessibilité & Utilisabilité
*   **Lisibilité** : Respect des contrastes WCAG AA pour une utilisation lisible en plein soleil (Burkina Faso).
*   **Facilité d'Usage** : Les formulaires doivent être complétables avec un minimum de saisie textuelle (choix multiples, radio buttons, auto-fill).

---

## Web App Specific Requirements

FasoBaraa est conçu comme une application web moderne et réactive, équilibrant performance technique et accessibilité large.

### Technical Architecture Considerations

*   **Architecture SPA (Next.js)** : L'application utilise le framework Next.js pour offrir une navigation fluide sans rechargement de page. 
*   **Optimisation SEO** : 
    *   Utilisation de la **Metadata API** de Next.js pour chaque offre d'emploi.
    *   **Server-Side Rendering (SSR)** pour les pages publiques (Liste des offres, Détails offre) afin de maximiser l'indexation par Google et la visibilité sur les réseaux sociaux.
*   **Compatibilité Navigateur** : Support étendu incluant les versions antérieures d'Android WebView et les navigateurs mobiles courants en Afrique de l'Ouest (Opera Mini, anciens Chrome/Safari).

### Real-Time & Sync Strategy

*   **Firebase Real-time Sync** : Utilisation des listeners de Firestore pour mettre à jour instantanément :
    *   La barre de progression du dossier de candidature.
    *   Le statut "Prêt" des documents lors de l'auto-tagging.
    *   Le solde de jetons après une génération IA.
*   **Notifications In-App** : Système d'alerte immédiate pour les nouvelles offres correspondant au score de compatibilité de l'utilisateur.

### Performance & User Experience (Web)

*   **Cibles de Performance** : 
    *   FCP (First Contentful Paint) < 1.5s sur connexion 3G.
    *   Génération de documents < 5s.
*   **Responsive Design** : Approche **Mobile-First** stricte, optimisée pour Moussa (utilisation nomade) tout en restant confortable en version Desktop pour Fatoumata.

### Accessibility (A11y)

*   **Niveau AA (Cible)** : Contraste de texte élevé pour une lecture en plein soleil (Burkina Faso).
*   **Saisie Simplifiée** : Optimisation des formulaires pour les claviers mobiles (types d'input appropriés, auto-complétion).

---

## User Journeys

### Journey 1: Moussa - Postulation en un éclair

Moussa est un jeune diplômé en marketing à Ouagadougou. Il navigue sur FasoBaraa depuis son téléphone et tombe sur une offre de "Social Media Manager" qui expire ce soir. Il n'a pas accès à son ordinateur ni à ses dossiers PDF.

Il se connecte à son compte, sélectionne l'offre et choisit "Postuler par Email". En quelques clics :
1.  Il lance l'IA pour générer une lettre de motivation adaptée à l'offre.
2.  Il utilise la fonction "Auto-fill" qui détecte que son CV et sa Carte d'Identité sont déjà présents dans sa bibliothèque "Mes documents".
3.  Le système fusionne automatiquement la lettre, le CV et la CNI en un seul dossier professionnel.

En moins de 5 minutes, sans avoir ouvert un seul dossier local, Moussa a envoyé une candidature complète et percutante avant la fermeture de l'offre. Il ressent un immense soulagement de ne pas avoir raté cette opportunité par manque de temps technique.

### Journey 2: Fatoumata - Anticipation et Sérénité

Fatoumata entame une recherche active de poste en comptabilité. Elle sait que de nombreuses entreprises demandent systématiquement les mêmes pièces : diplôme de licence, certificat de travail et pièce d'identité.

Elle décide de consacrer sa première matinée sur FasoBaraa à "muscler" son profil. Elle se rend dans la section **"Mes documents"** et importe méthodiquement ses scans. Elle les classe proprement : son diplôme dans "Académique", sa CNI dans "Identité". 

Le lendemain, lorsqu'elle trouve l'offre de ses rêves, elle n'a plus aucune friction. Ses "armes" sont déjà prêtes et classées. Elle se concentre uniquement sur la personnalisation de son message de motivation, sachant que la logistique documentaire est déjà gérée.

---

### Journey Requirements Summary

Ces parcours, approfondis par un Focus Group, révèlent des besoins critiques :

*   **Génération IA contextualisée & persistante** : La lettre doit s'appuyer sur l'offre et être **sauvegardée automatiquement** dans "Mes documents" avec un nommage explicite (ex: `Lettre_Poste_Entreprise_Date.pdf`).
*   **Indexation & Tagging Intelligent** : Le système doit proposer un "tagage" lors de l'import (ex: marquer un fichier comme "CNI" ou "Diplôme") pour garantir la fiabilité de l'**Auto-fill**.
*   **Fusion PDF robuste** : Assembler plusieurs pièces en un fichier unique, léger et professionnel.
*   **Gestion de Bibliothèque Avancée & Polissage UX** :
    *   **Auto-tagging à l'import** : Suggestion automatique de catégorie/tag basée sur le nom du fichier (ex: "CV" -> Catégorie 'Pro').
    *   **Checklist de complétude** : Indicateur visuel en temps réel sur la page de l'offre montrant quels documents du dossier sont prêts ou manquants.
    *   **Résolution d'erreur assistée** : En cas de pièce manquante, proposer un bouton direct permettant de taguer ou d'importer le document sans quitter le flux de postulation.
    *   **Recherche & Filtres** : Pour naviguer rapidement dans une bibliothèque volumineuse.
    *   **Réutilisation de contenu** : Possibilité de consulter/copier le contenu des anciennes lettres générées.
*   **Persistance Multimédia** : Accès transparent aux documents depuis mobile (Moussa) ou desktop via le cloud.
