# Story 1.1: Configuration du Profil de Base

Status: ready-for-dev

<!-- Note: Validation is optional. Run validate-create-story for quality check before dev-story. -->

## Story

As a Candidat,
I want renseigner mes informations personnelles et professionnelles,
so that mon profil soit prêt pour être utilisé dans mes candidatures.

## Acceptance Criteria

1. **Given** que je suis sur la page "Mon Profil".
2. **When** je saisis mon nom, prénom et mon titre professionnel actuel.
3. **Then** les informations sont sauvegardées de manière persistante dans Firestore.
4. **And** elles sont immédiatement visibles dans l'interface sans rechargement (Zustand sync).

## Tasks / Subtasks

- [ ] Vérifier et finaliser l'interface de saisie du profil (AC: 1, 2)
  - [x] Saisie du Nom et Prénom (déjà implémenté dans `Personal_Info.tsx`)
  - [x] Saisie de la Profession actuelle (déjà implémenté dans `Personal_Info.tsx`)
  - [ ] S'assurer que les champs sont obligatoires ou ont des placeholders clairs
- [ ] Valider la persistance Firestore (AC: 3)
  - [x] Connexion au store Zustand `UserchangePersoInfo`
  - [x] Appel à la mutation `useMutationProfile`
  - [x] Route API `/api/Sync/SaveStore` fonctionnelle
- [ ] Vérifier la synchronisation temps réel (AC: 4)
  - [x] Mise à jour du store Zustand immédiate
  - [x] Affichage dans le composant `Hero.tsx` sans rechargement

## Dev Notes

- **Composants touchés** :
  - UI : `app/Candidat/Mon_Profile/_profile/Modals/Personal_Info.tsx`
  - Affichage : `app/Candidat/Mon_Profile/_profile/Display/Hero.tsx`
  - State : `app/Candidat/Mon_Profile/_profile/_Core/useProfileStore.ts`
  - API : `app/api/Sync/SaveStore/route.ts`
- **Patterns** : Utilisation de TanStack Mutation pour la persistance et Zustand pour l'état local.
- **Contrainte** : Les données sont stockées sous `users/{userId}/stores/Profile`.

### Project Structure Notes

- Le projet suit une structure modulaire par domaine (`Candidat`, `Offres`).
- Les sous-dossiers préfixés par `_` (ex: `_profile`) contiennent des composants internes au domaine.

### References

- [Architecture Doc](file:///c:/Dev/MVP_FasoBaraa/FasoBaraa/docs/architecture.md)
- [PRD Doc](file:///c:/Dev/MVP_FasoBaraa/FasoBaraa/_bmad-output/planning-artifacts/prd.md)

## Dev Agent Record

### Agent Model Used

Antigravity (Gemini 2.0 Thinking)

### Debug Log References

### Completion Notes List

- L'implémentation de base est déjà présente. Cette story servira de point de validation technique pour s'assurer que le pipeline Zustand -> API -> Firestore est robuste avant de passer aux parties plus complexes.

### File List
- `app/Candidat/Mon_Profile/_profile/Modals/Personal_Info.tsx`
- `app/Candidat/Mon_Profile/_profile/Display/Hero.tsx`
- `app/Candidat/Mon_Profile/_profile/_Core/useProfileStore.ts`
- `app/api/Sync/SaveStore/route.ts`
