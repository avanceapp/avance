import { relations } from "drizzle-orm";
import { integer, pgTable, serial, timestamp, varchar } from "drizzle-orm/pg-core";
import { orgUsers } from "./organizers";

// Users Table
export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: varchar("username", { length: 255 }).unique(),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Athletes Table
export const athletes = pgTable("athletes", {
  userId: integer("user_id").references(() => users.id).primaryKey(),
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
