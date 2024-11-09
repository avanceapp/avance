import { relations } from "drizzle-orm";
import { integer, pgTable, primaryKey, serial, timestamp, varchar } from "drizzle-orm/pg-core";
import { events } from "./events";
import { users } from "./users";

// Organizers Table
export const organizers = pgTable("organizers", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 255 }),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Organizer-User Junction Table
export const orgUsers = pgTable("org_users", {
  userId: integer("user_id").references(() => users.id),
  orgId: integer("org_id").references(() => organizers.id),
}, (table) => ({
  pk: primaryKey({ columns: [table.userId, table.orgId] }),
}));


export const organizersRelations = relations(organizers, ({ one }) => ({
  users: one(orgUsers, {
    fields: [organizers.id],
    references: [orgUsers.orgId],
  }),
  events: one(events, {
    fields: [organizers.id],
    references: [events.organizerId],
  }),
}));
