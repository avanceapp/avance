import { relations } from "drizzle-orm";
import { integer, pgTable, serial, timestamp, varchar } from "drizzle-orm/pg-core";
import { organizers } from "./organizers";

// Core Events Table
export const events = pgTable("events", {
  id: serial("id").primaryKey(),
  organizerId: integer("organizer_id").references(() => organizers.id),
  name: varchar("name", { length: 255 }),
  location: varchar("location", { length: 255 }),
  start_date: timestamp("start_date"),
  end_date: timestamp("end_date"),
  lat: varchar("lat", { length: 255 }),
  lng: varchar("lng", { length: 255 }),
  description: varchar("description", { length: 255 }),
  type: varchar("type", { enum: ["cycling", "golfing", "running"] }),
});

// Cycling Events Table
export const cyclingEvents = pgTable("cycling_events", {
  eventId: integer("event_id").references(() => events.id).primaryKey(),
  elevationGain: integer("elevation_gain"),
  distanceMeters: integer("distance_meters"),
});

// Golfing Events Table
export const golfingEvents = pgTable("golfing_events", {
  eventId: integer("event_id").references(() => events.id).primaryKey(),
  holes: integer("holes"),
  par: integer("par"),
});

// Running Events Table
export const runningEvents = pgTable("running_events", {
  eventId: integer("event_id").references(() => events.id).primaryKey(),
  distanceMeters: integer("distance_meters"),
  surfaceType: varchar("surface_type", { length: 255 }),
});

export const eventsRelations = relations(events, ({ one }) => ({
  organizer: one(organizers, {
    fields: [events.organizerId],
    references: [organizers.id],
  }),
  cyclingEvent: one(cyclingEvents, {
    fields: [events.id],
    references: [cyclingEvents.eventId],
  }),
  golfingEvent: one(golfingEvents, {
    fields: [events.id],
    references: [golfingEvents.eventId],
  }),
  runningEvent: one(runningEvents, {
    fields: [events.id],
    references: [runningEvents.eventId],
  }),
}));
