import { date, pgTable, serial } from "drizzle-orm/pg-core";

export const events = pgTable('events', {
  id: serial('id').primaryKey(),
  start_date: date('start_date'),
  end_date: date('end_date'),
});
