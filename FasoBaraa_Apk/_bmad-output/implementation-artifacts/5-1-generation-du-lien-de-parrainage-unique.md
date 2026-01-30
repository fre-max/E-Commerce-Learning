# Story 5.1: Génération du Lien de Parrainage Unique

Status: done

## Story

As a Candidat (Parrain),
I want générer et copier mon lien personnel de parrainage,
so that je puisse le partager sur WhatsApp, Email ou réseaux sociaux.

## Acceptance Criteria

1. **Given** que je suis connecté à mon compte.
2. **When** je navigue sur ma page Profil ou Parrainage.
3. **Then** je vois mon lien unique (ex: `fasobaraa.com/register?ref=USER_ID`).
4. **And** je peux le copier en un clic.

## Tasks / Subtasks

- [x] Créer une page ou section `ParrainageScreen`.
- [x] Générer le lien basé sur l'UID Firebase ou un slug unique.
- [x] Ajouter bouton de partage natif (Navigator Share) ou Copie presse-papier.
- [x] Créer hook `useReferralSystem`.
- [x] Intégrer lien dans Navbar et Dashboard.

## Dev Notes

- **Implementation**: Hook simple utilisant `uid` du `ProfileStore`.
- **UI**: Page dédiée accessible via Navbar (Icone Users).

### Project Structure Notes

- `app/Candidat/Parrainage/page.tsx`
- `lib/hooks/useReferralSystem.ts`

## Dev Agent Record

### Agent Model Used

Claude 4.5 Sonnet

### Completion Notes List

- Fonctionnalité de base opérationnelle.
- Le lien généré est `(origin)/(auth)/register?ref=UID`. La page register devra être vérifiée ultérieurement pour supporter ce paramètre (Story 5.3).
