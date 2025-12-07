import { projectTable } from "./../../../db/schema";
import { db } from "~~/server/services/db";

export default defineEventHandler(async () => {
  const projects = await db.select().from(projectTable);

  return projects;
});
