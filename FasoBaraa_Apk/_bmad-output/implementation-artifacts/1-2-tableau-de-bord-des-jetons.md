# Story 1.2: Tableau de Bord des Jetons

Status: done

<!-- Note: Cette story était déjà implémentée dans le codebase existant -->

## Story

As a Candidat,
I want voir mon solde de jetons sur mon dashboard,
so that je sache combien d'actions IA je peux encore effectuer.

## Acceptance Criteria

1. **Given** que j'ai un compte avec un solde de jetons.
2. **When** je navigue sur l'application.
3. **Then** une pastille ou un compteur de jetons est visible dans la navigation ou sur le profil.
4. **And** le solde diminue en temps réel après une action IA (Score Matching, Génération de lettre).

## Tasks / Subtasks

- [x] Vérifier l'intégration du TokenBalance dans la Navbar (AC: 1, 2, 3)
  - [x] Desktop: TokenBalance affiché dans la barre de navigation (ligne 158)
  - [x] Mobile: TokenBalance affiché dans le menu mobile (ligne 253)
- [x] Valider la synchronisation temps réel (AC: 4)
  - [x] useTokenStore avec middleware syncFirestore
  - [x] Animation de mise à jour du solde (motion.span avec key={balance})
- [x] Vérifier les fonctionnalités existantes
  - [x] Rafraîchissement manuel (onClick={refresh})
  - [x] Affichage des erreurs avec tooltip
  - [x] Lien vers la page d'achat de jetons

## Dev Notes

- **Composants existants** :
  - UI : `components/Tokens/TokenBalance.tsx`
  - Navbar : `components/Navbar.tsx`
  - State : `lib/zustand/Token/TokenStore.ts`
  - Hook : `hooks/useTokens.ts`
  - Pages : `app/Candidat/Tokens/History/page.tsx`, `app/Candidat/Tokens/Purchase/page.tsx`
- **Patterns** : Le TokenBalance utilise Framer Motion pour les animations et TanStack Query via le hook useTokens.
- **Synchronisation** : Le middleware syncFirestore assure la persistance automatique dans Firestore.

### Project Structure Notes

- Le composant TokenBalance est réutilisable avec props `showPurchaseButton` et `className`.
- L'affichage est responsive : visible sur desktop (lg:flex) et mobile avec adaptation du layout.

### References

- [TokenBalance Component](file:///c:/Dev/MVP_FasoBaraa/FasoBaraa/components/Tokens/TokenBalance.tsx)
- [Navbar Component](file:///c:/Dev/MVP_FasoBaraa/FasoBaraa/components/Navbar.tsx)
- [TokenStore](file:///c:/Dev/MVP_FasoBaraa/FasoBaraa/lib/zustand/Token/TokenStore.ts)
- [Architecture Doc](file:///c:/Dev/MVP_FasoBaraa/FasoBaraa/docs/architecture.md)

## Dev Agent Record

### Agent Model Used

Claude 4.5 Sonnet

### Debug Log References

N/A - Story déjà implémentée

### Completion Notes List

- Cette story était déjà complètement implémentée dans le codebase existant
- Tous les critères d'acceptation sont satisfaits
- Le système est prêt pour une utilisation en production

### File List
- `components/Tokens/TokenBalance.tsx`
- `components/Navbar.tsx`
- `lib/zustand/Token/TokenStore.ts`
- `hooks/useTokens.ts`
