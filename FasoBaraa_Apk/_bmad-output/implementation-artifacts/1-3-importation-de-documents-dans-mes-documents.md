# Story 1.3: Importation de Documents dans "Mes Documents"

Status: done

<!-- Note: Cette story était déjà implémentée dans le codebase existant -->

## Story

As a Candidat,
I want uploader mes documents (PDF, Images) dans ma bibliothèque,
so that je puisse les réutiliser pour mes futurs dossiers de postulation.

## Acceptance Criteria

1. **Given** que je suis dans l'espace "Mes documents".
2. **When** je sélectionne un fichier PDF ou Image depuis mon appareil.
3. **Then** le fichier est uploadé sur Firebase Storage et lié à mon compte.
4. **And** il apparaît dans la liste "Tous les documents" avec sa date d'importation.

## Tasks / Subtasks

- [x] Vérifier l'interface d'upload (AC: 1, 2)
  - [x] UploadModal avec drag & drop (react-dropzone)
  - [x] Support PDF et Images
  - [x] Templates prédéfinis + mode personnalisé
- [x] Valider l'upload cloud (AC: 3)
  - [x] Route API `/api/Document` (POST)
  - [x] Upload vers Backblaze B2 (S3-compatible)
  - [x] Génération d'URL publique
- [x] Vérifier le stockage local (AC: 3)
  - [x] Cache dans IndexedDB via Dexie
  - [x] Fallback cloud si local indisponible
- [x] Valider l'affichage (AC: 4)
  - [x] DocumentSpace avec liste/grille
  - [x] Date d'importation affichée
  - [x] Actions: Télécharger, Prévisualiser, Supprimer

## Dev Notes

- **Composants existants** :
  - UI : `app/Candidat/Mes_Documents/_Documents/UploadModal.tsx`
  - Affichage : `app/Candidat/Mes_Documents/_Documents/DocumentSpace.tsx`
  - API : `app/api/Document/route.ts`
  - Store : `app/Candidat/Mes_Documents/_Documents/_Core/useDocumentStore.ts`
  - Cache : `lib/db.ts` (Dexie/IndexedDB)
- **Cloud Storage** : Backblaze B2 (compatible S3) au lieu de Firebase Storage
- **Patterns** : Hybrid storage (Cloud + IndexedDB), compression PDF optionnelle

### Project Structure Notes

- Le système utilise Backblaze B2 comme alternative économique à Firebase Storage
- Les documents sont organisés par userId: `uploads/{userId}/{uuid}-{filename}`
- IndexedDB sert de cache local pour accès rapide

### References

- [UploadModal Component](file:///c:/Dev/MVP_FasoBaraa/FasoBaraa/app/Candidat/Mes_Documents/_Documents/UploadModal.tsx)
- [DocumentSpace Component](file:///c:/Dev/MVP_FasoBaraa/FasoBaraa/app/Candidat/Mes_Documents/_Documents/DocumentSpace.tsx)
- [Document API Route](file:///c:/Dev/MVP_FasoBaraa/FasoBaraa/app/api/Document/route.ts)
- [Architecture Doc](file:///c:/Dev/MVP_FasoBaraa/FasoBaraa/docs/architecture.md)

## Dev Agent Record

### Agent Model Used

Claude 4.5 Sonnet

### Debug Log References

N/A - Story déjà implémentée

### Completion Notes List

- Cette story était déjà complètement implémentée
- Utilise Backblaze B2 au lieu de Firebase Storage (architecture optimisée)
- Système hybride Cloud + IndexedDB pour performance
- Compression PDF optionnelle avant upload

### File List
- `app/Candidat/Mes_Documents/_Documents/UploadModal.tsx`
- `app/Candidat/Mes_Documents/_Documents/DocumentSpace.tsx`
- `app/Candidat/Mes_Documents/_Documents/DocumentUploadCard.tsx`
- `app/api/Document/route.ts`
- `lib/db.ts`
