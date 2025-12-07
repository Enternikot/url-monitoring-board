import { eq } from "drizzle-orm";
import { projectHistoryTable, projectTable } from "~~/server/db/schema";
import { createCrawling } from "~~/server/services/createCrawling";
import { createHistoryEntry } from "~~/server/services/createHistory";

import { db } from "~~/server/services/db";

export default defineEventHandler(async (event) => {
  const id = Number(getRouterParams(event).id);
  try {
    const project = await db
      .select()
      .from(projectTable)
      .where(eq(projectTable.id, id));

    const textResults = await createCrawling(project[0].url);
    const resNew = await db
      .insert(projectHistoryTable)
      .values({
        isInital: false,
        hasChanges: false,
        isLoading: true,
        show_description: "Neues Crawling gestartet",
        description: "missing",
        crawled_content: textResults,
        created: new Date(Date.now()),
        project_id: id,
      })
      .returning();

    createHistoryEntry(project[0].id, project[0].url, resNew[0]);

    return {
      status: true,
      crawling: resNew[0],
    };
  } catch (error) {
    console.log(error);
    return {
      status: false,
    };
  }
});
