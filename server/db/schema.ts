import {
  boolean,
  integer,
  pgTable,
  serial,
  text,
  timestamp,
} from "drizzle-orm/pg-core";

export const projectTable = pgTable("projects", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description").notNull(),
  url: text("url").notNull(),
  thumbnail: text("thumbnail"),
  created: timestamp().notNull(),
  changed: timestamp().notNull(),
});

export const projectHistoryTable = pgTable("project_history", {
  id: serial("id").primaryKey(),
  isInital: boolean("isInital").notNull(),
  hasChanges: boolean("hasChages").notNull(),
  isLoading: boolean("isLoading"),
  show_description: text("shortdescription").notNull(),
  description: text("description").notNull(),
  crawled_content: text("crawled_text"),
  created: timestamp().notNull(),
  project_id: integer("project_id").references(() => projectTable.id),
});

export type InsertProject = typeof projectTable.$inferInsert;
export type SelectProject = typeof projectTable.$inferSelect;

export type InsertProjectHistory = typeof projectHistoryTable.$inferInsert;
export type SelectProjectHistory = typeof projectHistoryTable.$inferSelect;
