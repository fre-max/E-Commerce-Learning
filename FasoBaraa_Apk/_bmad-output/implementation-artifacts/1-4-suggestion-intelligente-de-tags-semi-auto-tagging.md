# Story 1.4: Suggestion intelligente de Tags (Semi-Auto Tagging)

Status: done

## Story

As a Candidat,
I want que le système me suggère une catégorie pour mon document uploadé,
so that je gagne du temps sur le classement de mes pièces jointes.

## Acceptance Criteria

1. **Given** que j'uploade un fichier nommé "diplome_bac.pdf".
2. **When** l'importation est terminée (ou le fichier sélectionné).
3. **Then** le système analyse le nom du fichier et suggère la catégorie "Documents académiques".
4. **And** je peux confirmer la suggestion ou la modifier en un clic.

## Tasks / Subtasks

- [x] Créer la logique de suggestion (AC: 1, 3)
  - [x] Utilitaire `suggestCategory.ts`
  - [x] Analyse par mots-clés (diplome -> academique, cv -> professionnel, etc.)
- [x] Implémenter l'UI de suggestion (AC: 4)
  - [x] Badge "Catégorie suggérée" dans `UploadModal`
  - [x] Boutons "Confirmer" et "Modifier"
- [x] Intégrer la logique de sauvegarde (AC: 2)
  - [x] Mise à jour de `handleUpload` pour utiliser la catégorie suggérée
  - [x] Support du mode personnalisé

## Dev Notes

- **Logique** : Analyse locale par mots-clés (rapide, pas de coût API).
- **Extensibilité** : Structure prête pour une analyse AI via API si nécessaire.
- **UX** : Feedback immédiat après sélection du fichier.

### Project Structure Notes

- `lib/ai/suggestCategory.ts` : Contient la logique de classification.
- `UploadModal.tsx` : Gère l'état et l'affichage.

### References

- [suggestCategory.ts](file:///c:/Dev/MVP_FasoBaraa/FasoBaraa/lib/ai/suggestCategory.ts)
- [UploadModal.tsx](file:///c:/Dev/MVP_FasoBaraa/FasoBaraa/app/Candidat/Mes_Documents/_Documents/UploadModal.tsx)

## Dev Agent Record

### Agent Model Used

Claude 4.5 Sonnet

### Debug Log References

- Correction de l'import `CheckCircle` manquant.
- Correction du linter warning `bg-gradient-to-r`.

### Completion Notes List

- Implémentation réussie avec analyse locale performante.
- UI intuitive avec gradient et icônes.

### File List
- `lib/ai/suggestCategory.ts`
- `app/Candidat/Mes_Documents/_Documents/UploadModal.tsx`
