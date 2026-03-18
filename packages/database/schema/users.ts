import { relations } from "drizzle-orm";
import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";
import { orgUsers } from "./organizers";

// Users Table
export const users = sqliteTable("users", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  username: text("username").unique(),
  clerkUserId: text("clerk_user_id").unique(), // Clerk user ID
  email: text("email"),
  firstName: text("first_name"),
  lastName: text("last_name"),
  createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
  updatedAt: integer("updated_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
});

// Athletes/Participants Table (people who join events)
export const athletes = sqliteTable("athletes", {
  userId: integer("user_id").references(() => users.id).primaryKey(),
  eventId: integer("event_id"), // References events.id but not enforced for flexibility
  registrationTime: integer("registration_time", { mode: "timestamp" }).$defaultFn(() => new Date()),
  status: text("status", { enum: ["registered", "checked_in", "started", "finished", "dnf"] }).$default(() => "registered"),
  // Real-time tracking fields
  currentPosition: text("current_position"), // JSON: {lat, lng, timestamp}
  progress: integer("progress"), // Percentage completion
  lastUpdate: integer("last_update", { mode: "timestamp" }),
});

// Relationships
export const usersRelations = relations(users, ({ one }) => ({
  orgUsers: one(orgUsers, {
    fields: [users.id],
    references: [orgUsers.userId],
  }),
  athlete: one(athletes, {
    fields: [users.id],
    references: [athletes.userId],
  }),
}));
