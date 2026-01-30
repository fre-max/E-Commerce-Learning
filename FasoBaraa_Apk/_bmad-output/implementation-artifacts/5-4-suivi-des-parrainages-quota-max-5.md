# Story 5.4: Suivi des Parrainages (Dashboard)

Status: done

## Story

As a Candidat (Parrain),
I want voir combien d'amis j'ai parrainés et combien de jetons j'ai gagnés,
so that je sois motivé à continuer et que je suive mon quota.

## Acceptance Criteria

1. **Given** que je suis sur la page "Parrainage" ou le Dashboard.
2. **When** la page se charge.
3. **Then** je vois :
    - Nombre de filleuls inscrits validés (ex: 3).
    - Nombre de jetons gagnés grâce au parrainage (ex: 30 Jetons).
    - Quota restant (ex: 2/5 restants).
    - Une jauge visuelle (Optionnel pour MVP, un texte suffit).

## Implementation Details

- **Frontend**: `ParrainagePage.tsx` connecté à `useTokenStore`.
- **Data Source**: `TokenStore.ts` récupère `referralCount` depuis l'API `/api/tokens/balance`.
- **Backend**: Update `route.ts` pour renvoyer `referralCount`.
- **Type**: Update `TokenAccount` et `TokenState` pour inclure `referralCount`.

## Dev Agent Record

### Completion Notes

- `Types/tokens.ts` mis à jour.
- `TokenStore.ts` mis à jour pour fetcher et stocker `referralCount`.
- `/api/tokens/balance` mis à jour pour renvoyer le champ.
- `ParrainagePage` mis à jour avec les vraies données.
