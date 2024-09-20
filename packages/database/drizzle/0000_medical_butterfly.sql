CREATE TABLE IF NOT EXISTS "cycling_events" (
	"event_id" integer NOT NULL,
	"elevation_gain" integer
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "events" (
	"id" serial PRIMARY KEY NOT NULL,
	"start_date" date,
	"end_date" date
);
--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "cycling_events" ADD CONSTRAINT "cycling_events_event_id_events_id_fk" FOREIGN KEY ("event_id") REFERENCES "public"."events"("id") ON DELETE no action ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
