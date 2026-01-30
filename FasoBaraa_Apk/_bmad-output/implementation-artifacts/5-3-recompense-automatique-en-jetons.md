# Story 5.3: Récompense Automatique en Jetons

Status: done

## Story

As a Candidat (Parrain),
I want recevoir des jetons bonus automatiquement après une inscription validée,
so that je sois récompensé pour avoir ramené du trafic.

## Acceptance Criteria

1. **Given** qu'une inscription est marquée comme "Affiliation Valide" (Story 5.2).
2. **When** le quota de parrainages du parrain n'est pas encore atteint (Max 5).
3. **Then** le solde de jetons du parrain est crédité (+10 Token).
4. **And** le compteur de parrainage du parrain est incrémenté.
5. **And** le filleul reçoit aussi un bonus de bienvenue (+5 Token) (Optionnel mais bon pour la viralité).

## Implementation Details

- **Backend Transaction**: Dans `/api/Auth/Inscription`, utiliser une transaction Firestore pour :
    - Vérifier le quota du Parrain.
    - Mettre à jour `tokens` et `referralCount` du Parrain.
    - Mettre à jour `tokens` du Filleul.
- **Quota**: Constante `MAX_REFERRALS = 5`.
- **Amount**: Constante `REFERRAL_REWARD = 10`.

## Technical Constraints

- Firestore Transaction est requise pour éviter les race conditions sur le quota.

## Dev Agent Record

### Completion Notes

- Implémenté via `processReferralTransaction` dans `lib/Firebase/referralTransaction.ts`.
- Utilise `admin.firestore().runTransaction` pour garantir l'atomicité et la sécurité (Admin SDK).
