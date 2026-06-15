# Rapport de tests — Ask&Deal (Equipe 13)

Derniere mise a jour : **2026-06-15** — Sprint 1

## Resume

| Type | Ecrits | Reussis | Note |
|------|--------|---------|------|
| Unitaires | 11 | 11 | Executes ici |
| Integration | inclus ci-dessus | — | Validation + hachage |
| End-to-end | 3 | a executer | Necessite la base branchee |

## Tests unitaires (Vitest)

Commande : `npm test`

### `tests/unit/validation.test.ts` (8 tests)
- Client valide accepte — R1-C1
- Mot de passe < 8 caracteres refuse — R1-C1
- Courriel invalide refuse — R1-C1
- Fournisseur sans categorie refuse — R2-C1
- Fournisseur complet accepte — R2-C1
- Profil : nom vide refuse — R6-C1
- Profil : telephone optionnel vide accepte — R6-C1
- Reinitialisation : mot de passe trop court refuse — R5-C3

### `tests/unit/password.test.ts` (3 tests)
- Le hash differe du mot de passe en clair — Securite
- Bon mot de passe verifie — R4-C1
- Mauvais mot de passe rejete — R4-C2

**Resultat : 11/11 reussis.**

## Tests end-to-end (Playwright)

Commande : `npm run test:e2e` (apres `npm run db:push` et `npm run db:seed`)

- Accueil : la vente inversee est presentee.
- R1 : inscription client -> ecran "Compte cree" avec lien de verification.
- R4 : connexion admin -> redirection vers le profil.

## A verifier manuellement lors de la demo (definition de fini)
- R3 : cliquer le lien de verification confirme le compte.
- R5 : le lien de reinitialisation permet de definir un nouveau mot de passe ; l'ancien ne fonctionne plus.
- R6 : changer le courriel pour une adresse deja utilisee est refuse.
- R38 : un non-admin ne peut pas acceder a la gestion des categories.
