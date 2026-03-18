import { relations } from "drizzle-orm";
import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";
import { organizers } from "./organizers";

// Core Events Table
export const events = sqliteTable("events", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  organizerId: integer("organizer_id").references(() => organizers.id),
  name: text("name"),
  location: text("location"),
  start_date: integer("start_date", { mode: "timestamp" }),
  end_date: integer("end_date", { mode: "timestamp" }),
  lat: text("lat"),
  lng: text("lng"),
  description: text("description"),
  type: text("type", { enum: ["cycling", "golfing", "running"] }),
  // Real-time tracking fields
  status: text("status", { enum: ["draft", "published", "active", "completed", "cancelled"] }).$default(() => "draft"),
  updated_at: integer("updated_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
});

// Cycling Events Table
export const cyclingEvents = sqliteTable("cycling_events", {
  eventId: integer("event_id").references(() => events.id).primaryKey(),
  elevationGain: integer("elevation_gain"),
  distanceMeters: integer("distance_meters"),
});

// Golfing Events Table
export const golfingEvents = sqliteTable("golfing_events", {
  eventId: integer("event_id").references(() => events.id).primaryKey(),
  holes: integer("holes"),
  par: integer("par"),
});

// Running Events Table
export const runningEvents = sqliteTable("running_events", {
  eventId: integer("event_id").references(() => events.id).primaryKey(),
  distanceMeters: integer("distance_meters"),
  surfaceType: text("surface_type"),
});

// Real-time Event Updates Table (for live tracking)
export const eventUpdates = sqliteTable("event_updates", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  eventId: integer("event_id").references(() => events.id),
  updateType: text("update_type", { enum: ["participant_joined", "participant_progress", "event_status", "results"] }),
  participantId: text("participant_id"), // From Clerk
  data: text("data", { mode: "json" }), // JSON data for the update
  timestamp: integer("timestamp", { mode: "timestamp" }).$defaultFn(() => new Date()),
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
