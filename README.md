# Ask&Deal

Plateforme web de **vente inversee** : le client publie une demande d'achat, les fournisseurs qualifies soumettent des offres, et le client compare puis choisit la meilleure.

- **Equipe :** 13
- **Cours :** PROJ30713 - H2026
- **Stack :** Next.js 14 (App Router) + TypeScript, Prisma + PostgreSQL (Neon), NextAuth, Tailwind CSS
- **Tests :** Vitest (unitaires/integration) + Playwright (end-to-end)

---

## Mise en route (sans rien installer, dans le navigateur)

Tu n'as besoin d'aucune installation sur ton ordinateur. Suis ces etapes dans l'ordre.

### Etape 1 — Creer une base de donnees gratuite (Neon)

1. Va sur **https://neon.tech** et cree un compte gratuit (avec Google ou ton courriel).
2. Clique sur **Create project** (ou "Nouveau projet"). Donne-lui le nom `askanddeal`.
3. Une fois cree, Neon affiche une **Connection string** (chaine de connexion). Elle ressemble a :
   `postgresql://utilisateur:motdepasse@xxxx.neon.tech/askanddeal?sslmode=require`
4. **Copie cette chaine** — on en a besoin a l'etape 3.

### Etape 2 — Ouvrir le projet dans StackBlitz

1. Va sur **https://stackblitz.com**.
2. Importe ce dossier (glisser-deposer le dossier `ask-and-deal`, ou via un depot GitHub si tu l'as televerse).
3. StackBlitz installe les dependances et demarre tout seul.

### Etape 3 — Brancher la base de donnees

1. Dans StackBlitz, duplique le fichier `.env.example` et renomme la copie en `.env`.
2. Remplace la valeur de `DATABASE_URL` par **ta chaine Neon** copiee a l'etape 1.
3. Remplace `NEXTAUTH_SECRET` par n'importe quelle longue suite de caracteres (ex. `mon-secret-tres-long-12345`).

### Etape 4 — Creer les tables et les donnees de depart

Dans le **terminal de StackBlitz** (panneau en bas), copie-colle ces deux commandes, une a la fois :

```
npm run db:push
npm run db:seed
```

- `db:push` cree les tables dans ta base Neon.
- `db:seed` ajoute 8 categories de depart et un compte administrateur :
  - **Courriel :** `admin@askanddeal.test`
  - **Mot de passe :** `Admin1234`

### Etape 5 — Utiliser l'application

L'apercu s'ouvre automatiquement. Tu peux :
- creer un compte client ou fournisseur ;
- te connecter ;
- modifier ton profil ;
- te connecter en admin pour gerer les categories.

> **Note sur les courriels :** pour cette demo, les courriels (verification, reinitialisation) ne sont pas reellement envoyes. Le lien apparait directement a l'ecran (inscription) ou dans la **console du serveur** (reinitialisation).

---

## Lancer les tests

```
npm test          # tests unitaires et d'integration (Vitest)
npm run test:e2e  # tests end-to-end (Playwright)
```

---

## Solution de secours

Si StackBlitz a du mal avec la base de donnees, ouvre plutot le projet dans **GitHub Codespaces** (environnement complet dans le navigateur, gratuit). Les memes commandes fonctionnent.

---

## Documentation du projet

- `SPRINT_LOG.md` — journal de chaque sprint
- `PROJECT_PROGRESS.md` — avancement global
- `TEST_REPORT.md` — rapport de tests
- `TRACEABILITY.md` — lien recit -> criteres -> code -> tests
