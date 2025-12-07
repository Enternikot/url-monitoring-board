import { projectHistoryTable } from "./../db/schema";
import { analyseResults } from "./analyseCrawlingHistory";
import { desc, eq } from "drizzle-orm";
import { db } from "./db";
import type { SelectProjectHistory } from "./../db/schema";

export const createHistoryEntry = async (
  id: number,
  url: string,
  newEntry: SelectProjectHistory
) => {
  const resOld = await db
    .select()
    .from(projectHistoryTable)
    .orderBy(desc(projectHistoryTable.id))
    .where(eq(projectHistoryTable.project_id, id));

  if (newEntry.crawled_content && resOld[0].crawled_content) {
    analyseResults(
      newEntry.crawled_content,
      newEntry.crawled_content,
      newEntry.id
    );
  } else {
    console.log("Error: Daten nicht gefunden");
  }
};
