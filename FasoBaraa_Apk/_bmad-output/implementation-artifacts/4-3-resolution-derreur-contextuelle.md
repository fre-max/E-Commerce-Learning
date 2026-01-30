# Story 4.3: Résolution d'erreur contextuelle

Status: in-progress

## Story

As a Candidat,
I want que le système m'explique clairement pourquoi je ne peux pas soumettre ma candidature et me propose une solution immédiate,
so that je ne sois pas bloqué par une erreur technique ou un oubli.

## Acceptance Criteria

1. **Given** que je clique sur "Envoyer" ou "Suivant".
2. **When** une condition bloquante est détectée (ex: Document manquant, Format invalide).
3. **Then** une modale ou alerte s'affiche expliquant l'erreur précise.
4. **And** un bouton d'action directe est proposé (ex: "Uploader maintenant", "Convertir en PDF", "Remplir ce champ").

## Tasks / Subtasks

- [ ] Analyser la validation dans `ApplicationNavigation` et `Step4`.
- [ ] Créer un composant `BlockingIssuesModal` ou utiliser `ApplicationChecklist` avec un mode "Erreur".
- [ ] Implémenter la logique de validation avant transition d'étape.
- [ ] Ajouter des "Quick Fix Actions" (Actions de réparation rapide).

## Dev Notes

- **Current Behavior**: Probablement juste un blocage passif (bouton désactivé) ou un toast générique.
- **Goal**: Rendre l'erreur "actionnable".

### Project Structure Notes

- `app/Offres/[Job]/Email/[Post_by_Email]/_Email/ApplicationNavigation.tsx` (Validation triggers)
- `app/Offres/[Job]/Email/[Post_by_Email]/_Email/_Step4/Step4.tsx` (Final submission)
