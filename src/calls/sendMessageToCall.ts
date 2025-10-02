import { callsTable } from "../db/schema.ts";
import db from "../db";
import { eq } from "drizzle-orm";
import { WebClient } from "@slack/web-api"


export default async function sendMessageToCall(client: WebClient, code: string, message: string) {
	const query = await db
		.select()
		.from(callsTable)
		.where(eq(callsTable.code, code))

	const threads = query[0]!.threads!
	for (const [channel, thread] of Object.entries(threads)) {
		client.chat.postMessage({
			channel: channel,
			thread_ts: thread,
			markdown_text: message
		});
	}
}