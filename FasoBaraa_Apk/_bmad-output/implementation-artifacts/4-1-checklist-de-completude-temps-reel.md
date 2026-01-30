# Story 4.1: Checklist de Complétude Temps Réel

Status: done

## Story

As a Candidat,
I want voir une checklist des pièces manquantes pour une offre spécifique,
so that je sache exactement ce qu'il me reste à faire pour postuler.

## Acceptance Criteria

1. **Given** que je suis sur le détail d'une offre d'emploi.
2. **When** je clique sur "Postuler" (ou bouton similaire).
3. **Then** une checklist des documents requis (CV, Lettre, Diplômes) s'affiche.
4. **And** des indicateurs (✅ Prêt / ❌ Manquant) montrent l'état de chaque pièce en temps réel.

## Tasks / Subtasks

- [x] Créer le composant `ApplicationChecklist.tsx`.
- [x] Intégrer le composant dans `ApplicationOnboardingPage`.
- [x] Connecter le state (`useBuildDos` + `useApplicationDocumentStore`) pour une mise à jour temps réel.

## Dev Notes

- **Implementation**: Ajout d'un bouton flottant "Ma Checklist" en bas à droite de l'écran de postulation.
- **UX**: Le bouton affiche une progression (ex: "3/5"). Au clic, une pop-up détaille les pièces manquantes avec des labels clairs.

### Project Structure Notes

- `app/Offres/[Job]/Email/[Post_by_Email]/_Email/ApplicationChecklist.tsx` (New)
- `app/Offres/[Job]/Email/[Post_by_Email]/page.tsx` (Updated)

## Dev Agent Record

### Agent Model Used

Claude 4.5 Sonnet

### Completion Notes List

- Fonctionnalité implémentée avec succès.
- Feedback visuel immédiat pour l'utilisateur.
- S'intègre sans perturber le flux existant (sticky button).

### File List
- `app/Offres/[Job]/Email/[Post_by_Email]/_Email/ApplicationChecklist.tsx`
- `app/Offres/[Job]/Email/[Post_by_Email]/page.tsx`
