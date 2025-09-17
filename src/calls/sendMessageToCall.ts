import {callsTable} from "../db/schema.ts";


export default function sendMessageToCall(client: any, code: string) {
	const query = db
		.select()
		.from(callsTable)
		.where(eq(callsTable.id, code))
}