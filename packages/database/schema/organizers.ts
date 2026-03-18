import { relations } from "drizzle-orm";
import { integer, sqliteTable, primaryKey, text } from "drizzle-orm/sqlite-core";
import { events } from "./events";
import { users } from "./users";

// Organizers Table
export const organizers = sqliteTable("organizers", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  name: text("name"),
  clerkOrgId: text("clerk_org_id").unique(), // Clerk organization ID
  createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
  updatedAt: integer("updated_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
});

// Organizer-User Junction Table
export const orgUsers = sqliteTable("org_users", {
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
