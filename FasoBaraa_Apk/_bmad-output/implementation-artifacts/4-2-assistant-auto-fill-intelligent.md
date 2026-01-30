# Story 4.2: Assistant Auto-fill Intelligent

Status: done

## Story

As a Candidat,
I want que le système sélectionne automatiquement les documents requis dans ma bibliothèque,
so that je ne perde pas de temps à les chercher manuellement.

## Acceptance Criteria

1. **Given** que j'ai des documents taggués (ex: "CNI", "Diplôme") dans ma bibliothèque.
2. **When** j'arrive sur l'étape des pièces jointes.
3. **Then** le système propose ou remplit automatiquement les emplacements requis (CV, Lettre, Diplômes).
4. **And** les documents sont récupérés de la librairie locale (IndexedDB) ou du cloud.

## Tasks / Subtasks

- [x] Vérifier la logique de matching dans `documentMatching.ts`.
- [x] Enrichir la liste des mots-clés (`lib/utils/documentMatching.ts`).
- [x] Valider le flux UX dans `Step3.tsx` (bouton Auto-fill visible, feedback Toast).

## Dev Notes

- **Logic**: Utilsation de `findBestMatchingDocument` avec 3 niveaux de priorité (TemplateID > Exact Name > Keywords > Category).
- **Improvements**: Ajout variantes mots-clés (casier judiciaire, relevé de notes, etc.).

### Project Structure Notes

- `lib/utils/documentMatching.ts`
- `app/Offres/[Job]/Email/[Post_by_Email]/_Email/_Step3/Step3.tsx`

## Dev Agent Record

### Agent Model Used

Claude 4.5 Sonnet

### Completion Notes List

- Matching amélioré avec plus de synonymes.
- UX existante validée (Toast success/warning).
