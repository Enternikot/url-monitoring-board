import { projectHistoryTable } from "./../db/schema";
import OpenAI from "openai";
import { db } from "./db";
import { eq } from "drizzle-orm";
export const analyseResults = async (
  newCrwalingContent: string,
  oldCrwalingContent: string,
  newEntryID: number
) => {
  const client = new OpenAI({
    apiKey: process.env.OPENAI_TOKEN,
  });
  const response = await client.responses.create({
    model: "gpt-5.1",
    input: [
      {
        role: "developer",
        content: `Hey Ai, hier sind zwei Eingaben an Inhalte: (Dieser hier ist der neuere) ${newCrwalingContent} und
        (Die hier ist der ältere) ${oldCrwalingContent}. Untersuche beide Inhalte und schaue genau nach was sich verändert hat. 
        Sei nicht allzu streng. Wenn ein Punkt oder ein Zeichen sich geändert ist das noch okey, dass könenn abweichungen im 
         Crawling sein. Daher ignorire diese kleinstanpassungen wie ein Punkt mehr oder ein leeschrit zu wenig. 
         Gebe am Ende es als JSON Object zurück, das wie folgt aussieht
         {
          changesIncluded: (Falls ja mit einem true ansonsten mit einem false),
          change: Was genau sich verändert hat als ein html-string. Beschreibe die veränderung zum Inhalt zuvor. Verwende nur folgende html elemente: p, ul/li, und strong um Inhalte wichtig hervorzuheben.
        }`,
      },
    ],
    text: {
      format: {
        type: "json_object",
      },
    },
  });

  const aiObj = JSON.parse(response.output_text);
  await db
    .update(projectHistoryTable)
    .set({
      isLoading: false,
      hasChanges: aiObj.changesIncluded,
      description: aiObj.change,
    })
    .where(eq(projectHistoryTable.id, newEntryID))
    .returning();
};
