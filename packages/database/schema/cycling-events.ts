import { integer, pgTable } from "drizzle-orm/pg-core";
import { events } from "./events";

export const cyclingEvents = pgTable('cycling_events', {
  event_id: integer('event_id').references(() => events.id).notNull(),
  elevation_gain: integer('elevation_gain'),
});
