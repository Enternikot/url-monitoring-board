import { expect, test } from "@nuxt/test-utils/playwright";

test("page loads successfully and shows title 'Projektübersicht'", async ({
  page,
  goto,
}) => {
  // Seite aufrufen und auf Hydration warten
  await goto("/", { waitUntil: "hydration" });

  // Body sichtbar
  await expect(page.locator("body")).toBeVisible();

  // Überschrift über ID #pageTitle holen
  const pageTitle = page.locator("#pageTitle");

  // Sicherstellen, dass das Element existiert und sichtbar ist
  await expect(pageTitle).toBeVisible();

  // Textinhalt exakt prüfen
  await expect(pageTitle).toHaveText("Projektübersicht");
});
