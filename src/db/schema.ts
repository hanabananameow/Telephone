import {pgTable, text} from "drizzle-orm/pg-core";

export const callsTable = pgTable("calls", {
	id: text().primaryKey(),
	channels: text().array()
})
