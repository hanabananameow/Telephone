import { jsonb, pgTable, text } from "drizzle-orm/pg-core";

type StringMap = Record<string, string>;

export const callsTable = pgTable("calls", {
	code: text().primaryKey(),
	threads: jsonb("data").$type<StringMap>().notNull()
})

export type InsertCall = typeof callsTable.$inferInsert
export type SelectCall = typeof callsTable.$inferSelect