# Story 1.5: Gestion et Classement des documents

Status: done

## Story

As a Candidat,
I want pouvoir renommer, supprimer ou changer la catégorie de mes documents,
so that ma bibliothèque reste organisée et propre.

## Acceptance Criteria

1. **Given** que j'ai un document existant dans ma bibliothèque.
2. **When** j'enclenche le menu d'actions (Renommer, Changer catégorie ou Supprimer).
3. **Then** l'action est répercutée immédiatement sur l'UI (Optimistic Update).
4. **And** en cas de suppression, le fichier est retiré du storage et de Firestore.
5. **And** en cas de renommage/déplacement, les métadonnées sont mises à jour.

## Tasks / Subtasks

- [x] Créer le composant `DocumentActionsMenu` (UI)
  - [x] Dropdown Menu avec options: Renommer, Déplacer, Supprimer
  - [x] Intégration dans `DocumentSpace` (Liste et Grille)
- [x] Implémenter le Renommage (Logic + UI)
  - [x] Modale de renommage (`RenameDocumentModal`)
  - [x] Action store `updateDocument`
- [x] Implémenter le Changement de Catégorie (Logic + UI)
  - [x] Modale de déplacement (`MoveDocumentModal`)
  - [x] Action store `updateDocument` améliorée pour gérer les compteurs

## Dev Notes

- **Architecture**: Utilisation de composants Shadcn (`DropdownMenu`, `Dialog`) pour une UX native.
- **Store**: Amélioration de `updateDocument` dans `useDocumentStore` pour gérer intelligemment les compteurs de catégories lors d'un déplacement.
- **UI**: Remplacement du simple bouton "Supprimer" par un menu "Plus d'actions" (3 points).

### Project Structure Notes

- `app/Candidat/Mes_Documents/_Documents/DocumentActionsMenu.tsx` (New)
- `app/Candidat/Mes_Documents/_Documents/RenameDocumentModal.tsx` (New)
- `app/Candidat/Mes_Documents/_Documents/MoveDocumentModal.tsx` (New)

### References

- [DocumentSpace.tsx](file:///c:/Dev/MVP_FasoBaraa/FasoBaraa/app/Candidat/Mes_Documents/_Documents/DocumentSpace.tsx)
- [useDocumentStore.ts](file:///c:/Dev/MVP_FasoBaraa/FasoBaraa/app/Candidat/Mes_Documents/_Documents/_Core/useDocumentStore.ts)

## Dev Agent Record

### Agent Model Used

Claude 4.5 Sonnet

### Debug Log References

- Correction de warnings Tailwind (`bg-gradient` -> `bg-linear`, `rounded-[2rem]` -> `rounded-4xl`).

### Completion Notes List

- Story complétée avec succès.
- Offre une gestion complète des documents (CRUD).
- Intégration fluide dans l'existant.

### File List
- `app/Candidat/Mes_Documents/_Documents/DocumentActionsMenu.tsx`
- `app/Candidat/Mes_Documents/_Documents/RenameDocumentModal.tsx`
- `app/Candidat/Mes_Documents/_Documents/MoveDocumentModal.tsx`
- `app/Candidat/Mes_Documents/_Documents/DocumentSpace.tsx`
- `app/Candidat/Mes_Documents/_Documents/_Core/useDocumentStore.ts`
