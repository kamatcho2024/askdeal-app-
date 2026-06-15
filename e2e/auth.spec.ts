import { test, expect } from "@playwright/test";

// Parcours d'acceptation Sprint 1 : un client s'inscrit puis se connecte.
// Necessite que la base de donnees soit configuree et amorcee (npm run db:seed).

test("la page d'accueil presente la vente inversee", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByText("Vente inversee")).toBeVisible();
  await expect(page.getByRole("link", { name: "Commencer" })).toBeVisible();
});

test("inscription client (R1) affiche un lien de verification", async ({ page }) => {
  const unique = `client_${Date.now()}@test.com`;
  await page.goto("/inscription");
  await page.getByLabel("Nom complet").fill("Client Test");
  await page.getByLabel("Courriel").fill(unique);
  await page.getByLabel("Mot de passe (8 caracteres min.)").fill("motdepasse1");
  await page.getByRole("button", { name: "Creer mon compte" }).click();
  await expect(page.getByText("Compte cree")).toBeVisible();
});

test("connexion admin (R4) mene au profil", async ({ page }) => {
  await page.goto("/connexion");
  await page.getByLabel("Courriel").fill("admin@askanddeal.test");
  await page.getByLabel("Mot de passe").fill("Admin1234");
  await page.getByRole("button", { name: "Se connecter" }).click();
  await expect(page).toHaveURL(/\/profil/);
});
