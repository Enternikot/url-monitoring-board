import { eq } from "drizzle-orm";
import { projectHistoryTable, projectTable } from "~~/server/db/schema";
import { db } from "~~/server/services/db";

export default defineEventHandler(async (event) => {
  const id = Number(getRouterParams(event).id);
  const resHistory = await db
    .delete(projectHistoryTable)
    .where(eq(projectHistoryTable.project_id, id))
    .returning();
  const resProjekt = await db
    .delete(projectTable)
    .where(eq(projectTable.id, id))
    .returning();

  return {
    status: true,
  };
});
