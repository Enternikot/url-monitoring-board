import { desc, eq } from "drizzle-orm";
import { projectHistoryTable, projectTable } from "~~/server/db/schema";
import { db } from "~~/server/services/db";

export default defineEventHandler(async (event) => {
  const id = Number(getRouterParams(event).id);

  const project = await db
    .select()
    .from(projectTable)
    .where(eq(projectTable.id, id));
  const history = await db
    .select()
    .from(projectHistoryTable)
    .where(eq(projectHistoryTable.project_id, id))
    .orderBy(desc(projectHistoryTable.id));
  return {
    project: project[0],
    history: history,
  };
});
