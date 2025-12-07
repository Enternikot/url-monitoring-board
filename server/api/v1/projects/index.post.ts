import { date } from "drizzle-orm/mysql-core";
import { projectHistoryTable, projectTable } from "~~/server/db/schema";
import { db } from "~~/server/services/db";

export default defineEventHandler(async (event) => {
  try {
    const body = await readBody(event);
    console.log(body);
    const entry = await db
      .insert(projectTable)
      .values({
        name: body.name,
        url: body.url,
        created: new Date(Date.now()),
        changed: new Date(Date.now()),
        description: body.description,
        thumbnail:
          "https://media.istockphoto.com/id/1222357475/vector/image-preview-icon-picture-placeholder-for-website-or-ui-ux-design-vector-illustration.jpg?s=170667a&w=0&k=20&c=IyNlM1yfvw2UAitPPF7hIBBsr4IZjZJUDS1C5YgmiwA=",
      })
      .returning();
    await db.insert(projectHistoryTable).values({
      isInital: true,
      hasChanges: false,
      isLoading: false,
      show_description: "Projekt angelegt - Starten Sie den Crawler",
      description:
        "Das Projekt wurde inizialisiert, es liegt noch kein Eregbis vor.",
      crawled_content:
        "Das Projekt wurde inizialisiert, es liegt noch kein Eregbis vor.",
      created: new Date(Date.now()),
      project_id: entry[0].id,
    });
    return entry;
  } catch (error) {
    console.log(error);
    return error;
  }
});
