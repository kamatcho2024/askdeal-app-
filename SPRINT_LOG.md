# Journal des sprints — Ask&Deal (Equipe 13)

---

## Sprint 1 — Fondations : comptes, authentification, categories

- **Date :** 2026-06-15
- **Objectif du sprint :** Mettre en place les comptes (client, fournisseur), l'authentification et la structure des categories.
- **Taille :** 16 points
- **Etat :** Developpe — en attente de validation par le Product Owner (demo)

### Recits livres

| # | Recit | Points | Etat |
|---|-------|--------|------|
| R1 | Creer un compte client | 3 | Developpe |
| R2 | Creer un compte fournisseur | 3 | Developpe |
| R3 | Verifier son adresse courriel | 2 | Developpe |
| R4 | Se connecter a son compte | 2 | Developpe |
| R5 | Reinitialiser son mot de passe | 1 | Developpe |
| R6 | Modifier les informations du profil | 2 | Developpe |
| R38 | Gerer les categories de produits (admin) | 3 | Developpe |

### Definition de pret (rappel)
Format de recit respecte, au moins 3 criteres d'acceptation, taille estimee, dependances notees, recit approuve par le PO. Tous les recits du Sprint 1 respectent cette definition.

### Definition de fini (rappel)
Criteres d'acceptation satisfaits, code revise, tests sans erreur bloquante, fonctionnalite demontree au PO, documentation a jour. Etat actuel : tests unitaires verts ; **demo a faire par toi** (le Product Owner) une fois la base de donnees branchee.

### Ce qui a ete developpe
- Squelette Next.js 14 + TypeScript + Tailwind.
- Schema Prisma : `User`, `SupplierProfile`, `Category`, jetons de verification et de reinitialisation.
- Authentification NextAuth avec 3 roles : CLIENT, FOURNISSEUR, ADMIN.
- Inscription client et fournisseur (avec categories de service).
- Connexion, deconnexion, gestion de session.
- Verification de courriel par jeton (expiration 24h).
- Reinitialisation de mot de passe par jeton.
- Modification de profil avec refus du courriel deja utilise.
- Ecran admin de gestion des categories (creer, renommer, desactiver).

### Fichiers crees
- Configuration : `package.json`, `tsconfig.json`, `next.config.mjs`, `tailwind.config.ts`, `.env.example`, `prisma/schema.prisma`, `prisma/seed.ts`
- Logique : `src/lib/{prisma,auth,validation,mailer}.ts`
- API : `src/app/api/{auth,register,verify-email,password-reset,profile,categories}`
- Pages : `inscription`, `connexion`, `mot-de-passe-oublie`, `reinitialiser`, `verifier-courriel`, `profil`, `admin/categories`
- Tests : `tests/unit/`, `e2e/auth.spec.ts`

### Tests realises
- 11 tests unitaires verts (validation des formulaires + hachage de mot de passe).
- 3 scenarios end-to-end ecrits (accueil, inscription client, connexion admin) — a executer chez toi.

### Resultats
- Tests unitaires : **11/11 reussis**.
- Tests E2E : a executer apres branchement de la base.

### Problemes rencontres
- Le pilote PostgreSQL standard ne fonctionne pas dans le navigateur (pas de TCP brut). Resolu en utilisant le pilote serverless de Neon (WebSocket) avec l'adaptateur Prisma.

### Prochaines etapes recommandees
1. Tu branches la base Neon et tu fais la demo du Sprint 1 (definition de fini).
2. On demarre le **Sprint 2** : publication et gestion des demandes d'achat (client) — recits R10 a R14, R11 (photos), R12 (expiration).
