# Story 5.2: Système Anti-Fraude & Validation Inscription

Status: done

## Story

As a Système,
I want valider que l'inscription d'un filleul est légitime,
so that le système de jetons ne soit pas abusé par des bots ou des multi-comptes.

## Acceptance Criteria

1. **Given** qu'un nouvel utilisateur s'inscrit avec un code `ref`.
2. **When** le compte est créé.
3. **Then** le système vérifie que `ref` correspond à un utilisateur existant.
4. **And** le système vérifie que `ref` != `nouvel_utilisateur_id` (pas d'auto-parrainage).
5. **And** le champ `referredBy` est stocké dans le profil du nouvel utilisateur.

## Implementation Details

- **Frontend**: `signup-form.tsx` capture `searchParams.get('ref')` et l'envoie à l'API.
- **Backend**: `/api/Auth/Inscription` vérifie l'existence du parrain dans Firestore (`users` collection).
- **Security**: Empêcher un utilisateur de modifier son parrain après inscription.

## Dev Agent Record

### Completion Notes

- Implémenté via `useSearchParams` dans le formulaire d'inscription.
- Validation "Anti-self-referral" ajoutée dans `referralTransaction.ts`.
