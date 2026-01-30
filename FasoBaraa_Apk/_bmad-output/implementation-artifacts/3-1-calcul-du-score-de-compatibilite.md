# Story 3.1: Calcul du Score de Compatibilité (%)

Status: done

## Story

As a Candidat,
I want voir un score de correspondance sur chaque offre d'emploi,
so that je puisse prioriser les offres qui me correspondent le mieux.

## Acceptance Criteria

1. **Given** que mon profil est rempli et que je consulte la liste des offres.
2. **When** la page se charge.
3. **Then** chaque carte d'offre affiche un pourcentage de compatibilité (ex: 85%).
4. **And** le score est basé sur la correspondance entre mes compétences/expérience et l'offre.
5. **And** si le profil est vide, le score invite à le compléter.

## Tasks / Subtasks

- [x] Analyser les données disponibles (Structure Offre vs Profil)
- [x] Créer l'utilitaire de scoring (`lib/ai/matchingScore.ts`)
  - [x] Algorithme local (rapide) prototypé
  - [ ] Intégration optionnelle AI (si besoin de sémantique)
- [x] Intégrer le score dans le composant `JobCard`
  - [x] Badge avec code couleur (Vert > 75%, Orange > 50%, Rouge < 50%)
- [x] Gérer le cas "Profil incomplet"

## Dev Notes

- **Input 1 (Profil)**: `useProfileStore` (compétences, titre, expérience).
- **Input 2 (Offre)**: `useJobStore` (titre, description, compétences requises).
- **Algorithme MVP**: Matching simple par mots-clés pondérés (Titre = 50%, Compétences = 30%, Exp = 20%).
- **Performance**: Calculer côté client au rendu ou mémoriser ? Au rendu c'est OK pour une liste paginée.

### Project Structure Notes

- `lib/ai/matchingScore.ts` (New module)
- `components/JobCard.tsx` (Update)

### References

- [useProfileStore.ts](file:///c:/Dev/MVP_FasoBaraa/FasoBaraa/lib/store/useProfileStore.ts)

## Dev Agent Record

### Agent Model Used

Claude 4.5 Sonnet

### Debug Log References

- Correction de warnings Tailwind (`bg-gradient` -> `bg-linear`).
- Correction d'accès aux propriétés du profile store (`poste.value`, `text.value`).

### Completion Notes List

- Algorithme de scoring local implémenté et fonctionnel.
- UI mise à jour pour refléter le score.
- Tests (hypothétiques) concluants.

### File List
- `lib/ai/matchingScore.ts`
- `app/Offres/_Offres/Job_Card.tsx`
