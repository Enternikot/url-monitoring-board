CREATE TABLE "prject_history" (
	"id" serial PRIMARY KEY NOT NULL,
	"isInital" boolean NOT NULL,
	"hasChages" boolean NOT NULL,
	"isLoading" boolean,
	"shortdescription" text NOT NULL,
	"description" text NOT NULL,
	"crawled_text" text,
	"created" timestamp NOT NULL,
	"project_id" integer
);
--> statement-breakpoint
CREATE TABLE "project_table" (
	"id" serial PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"description" text NOT NULL,
	"url" text NOT NULL,
	"thumbnail" text,
	"created" timestamp NOT NULL,
	"changed" timestamp NOT NULL
);
--> statement-breakpoint
ALTER TABLE "prject_history" ADD CONSTRAINT "prject_history_project_id_project_table_id_fk" FOREIGN KEY ("project_id") REFERENCES "public"."project_table"("id") ON DELETE no action ON UPDATE no action;