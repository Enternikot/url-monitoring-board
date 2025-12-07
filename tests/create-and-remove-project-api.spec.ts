import { expect, test } from "@nuxt/test-utils/playwright";

test("creates a new project and than remove it", async ({ page }) => {
  // Schrit 1.) Projekt erstellen
  const response = await page.request.post("/api/v1/projects", {
    data: {
      name: "test",
      description: "test",
      url: "https://google.de/",
    },
  });

  // Sicherstellen, dass die Anfrage erfolgreich war
  expect(response.ok()).toBeTruthy();

  const json = await response.json();

  expect(Array.isArray(json)).toBe(true);

  // Schrit 2.) Projekt entfernen

  const id = json[0].id;
  const deleteResponse = await page.request.delete(`/api/v1/projects/${id}`);
  expect(deleteResponse.ok()).toBeTruthy();
  const deleteJson = await deleteResponse.json();
  expect(deleteJson).toHaveProperty("status", true);
});
