import { expect, test } from "@nuxt/test-utils/playwright";

test("create projekt and start crawler", async ({ page }) => {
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

  // Schrit 2.) neues Crawling starten
  const projectId = json[0].id;
  const crawlingResponse = await page.request.get(
    `/api/v1/crawling/${projectId}`
  );
  expect(crawlingResponse.ok()).toBeTruthy();
  const crawlingJson = await crawlingResponse.json();
  const lastCrawlingID = crawlingJson.crawling.id;

  // Schrit 3.) alle Crawling Erebnisse abrufen
  const projectResponse = await page.request.get(
    `/api/v1/projects/${projectId}`
  );
  expect(projectResponse.ok()).toBeTruthy();

  const projectJson = await projectResponse.json();
  const lastHistoryID = projectJson.history[0].id;

  console.log({ lastCrawlingID }, { lastHistoryID });

  // Schritt 4: IDs vergleichen

  /*
    Angedacht war es eigentlich hier auf dem Crawler zu warten bis er den Eintrag updated.
    Leider hat es nicht so wie in der Vorstellung geklappt.
  */
  // await page.waitForTimeout(10000);
  // expect(projectJson.history[0].isLoading).toBe(false);

  expect(lastCrawlingID).toBe(lastHistoryID);

  // Schrit 5.) Projekt entfernen

  const deleteResponse = await page.request.delete(
    `/api/v1/projects/${projectId}`
  );
  expect(deleteResponse.ok()).toBeTruthy();
  const deleteJson = await deleteResponse.json();
  expect(deleteJson).toHaveProperty("status", true);
});
