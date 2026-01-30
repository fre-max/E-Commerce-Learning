# Story 3.3: Recherche IA Priorisée

Status: done

## Story

As a Candidat,
I want trier les offres par "Pertinence IA",
so that je vois directement les offres qui me correspondent le mieux en haut de la liste.

## Acceptance Criteria

1. **Given** que je suis sur la page des offres.
2. **When** je sélectionne "Pertinence (IA)" dans les options de tri.
3. **Then** la liste est réordonnée pour afficher les scores de compatibilité les plus élevés en premier.
4. **And** les offres avec le même score gardent leur ordre chronologique (ou par défaut).

## Tasks / Subtasks

- [x] Ajouter une option de tri (Dropdown) dans `app/Offres/page.tsx`.
- [x] Modifier la logique de `allJobs` dans `app/Offres/page.tsx`.
  - [x] Calculer le score pour chaque job lors de la construction de la liste.
  - [x] Trier la liste en fonction de l'option choisie.

## Dev Notes

- **Implementation**: Utilisation de `calculateMatchingScore` dans le `useMemo` de `page.tsx` pour pré-calculer le score et trier le tableau combiné.
- **UI**: Ajout d'un composant `Select` de Shadcn UI en haut de la liste des offres.

### Project Structure Notes

- `app/Offres/page.tsx` (Updated)

## Dev Agent Record

### Agent Model Used

Claude 4.5 Sonnet

### Completion Notes List

- Tri fonctionnel.
- Bascule fluide entre "Date" et "Pertinence".

### File List
- `app/Offres/page.tsx`
