ALTER TABLE "prject_history" RENAME TO "project_history";--> statement-breakpoint
ALTER TABLE "project_table" RENAME TO "projects";--> statement-breakpoint
ALTER TABLE "project_history" DROP CONSTRAINT "prject_history_project_id_project_table_id_fk";
--> statement-breakpoint
ALTER TABLE "project_history" ADD CONSTRAINT "project_history_project_id_projects_id_fk" FOREIGN KEY ("project_id") REFERENCES "public"."projects"("id") ON DELETE no action ON UPDATE no action;