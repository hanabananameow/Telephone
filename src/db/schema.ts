import {pgTable, pgView, text} from "drizzle-orm/pg-core";

export const callsTable = pgTable("calls", {
	code: text().primaryKey(),
	threads: text().array()
})

export type InsertCall = typeof callsTable.$inferInsert
export type SelectCall = typeof callsTable.$inferSelect