# Tracabilite — Ask&Deal (Equipe 13)

Lien entre chaque recit, ses criteres d'acceptation, le code qui l'implemente, les tests, et l'etat.

Derniere mise a jour : **2026-06-15** — Sprint 1

| Recit | Critere | Code | Test | Etat |
|-------|---------|------|------|------|
| R1 Creer un compte client | C1 courriel + mdp >=8 | `api/register`, `lib/validation` | unit validation | Developpe |
| R1 | C2 courriel de confirmation | `api/register`, `lib/mailer` | demo manuelle | Developpe |
| R1 | C3 courriel deja utilise | `api/register` | demo manuelle | Developpe |
| R1 | C4 acces espace client | `lib/auth`, `NavBar` | E2E | Developpe |
| R2 Creer un compte fournisseur | C1 entreprise + categorie | `api/register`, `validation` | unit validation | Developpe |
| R2 | C2 echec si champ manquant | `validation` | unit validation | Developpe |
| R2 | C3 courriel de confirmation | `api/register`, `mailer` | demo manuelle | Developpe |
| R2 | C4 role distinct du client | `schema.prisma` (enum Role), `auth` | demo manuelle | Developpe |
| R3 Verifier le courriel | C1 lien envoye | `api/register`, `mailer` | demo manuelle | Developpe |
| R3 | C3 lien invalide apres 24h | `api/verify-email` | demo manuelle | Developpe |
| R3 | C4 nouveau lien possible | `api/register` (re-genere) | demo manuelle | Developpe |
| R4 Se connecter | C1 connexion valide | `lib/auth`, `connexion` | unit + E2E | Developpe |
| R4 | C2 erreur si incorrect | `lib/auth`, `connexion` | unit password | Developpe |
| R4 | C3 session active | `lib/auth` (JWT) | demo manuelle | Developpe |
| R4 | C4 bouton de deconnexion | `NavBar` | demo manuelle | Developpe |
| R5 Reinitialiser le mdp | C1 lien si compte existe | `api/password-reset` | demo manuelle | Developpe |
| R5 | C2 lien expire 24h | `api/password-reset` | demo manuelle | Developpe |
| R5 | C3 nouveau mdp >=8 | `api/password-reset`, `validation` | unit validation | Developpe |
| R5 | C4 ancien mdp invalide | `api/password-reset` (rehash) | demo manuelle | Developpe |
| R6 Modifier le profil | C1 modifier nom/courriel/tel | `api/profile`, `profil` | demo manuelle | Developpe |
| R6 | C2 visible immediatement | `profil` | demo manuelle | Developpe |
| R6 | C3 confirmation si courriel change | `api/profile`, `mailer` | demo manuelle | Developpe |
| R6 | C4 courriel deja utilise refuse | `api/profile` | demo manuelle | Developpe |
| R38 Gerer les categories | C1 creer/renommer/desactiver | `api/categories`, `api/categories/[id]`, `admin/categories` | demo manuelle | Developpe |
| R38 | C2 seules categories actives proposees | `api/categories?activeOnly=1` | demo manuelle | Developpe |
| R38 | C3 desactiver mais pas supprimer | `api/categories/[id]` (PATCH active) | demo manuelle | Developpe |
| R38 | C4 changements visibles immediatement | `admin/categories` (rechargement) | demo manuelle | Developpe |

**Legende des etats :** A faire · En cours · Developpe · Fini (apres demo validee par le PO).
