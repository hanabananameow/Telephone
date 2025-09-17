import fs from "fs";
import db from "./db";
import {callsTable} from "./db/schema.ts";

const data = fs.readFileSync('words.txt', 'utf-8')
const words = data.split("\n")
	.map(w => w.trim())
	.filter(Boolean);

export function randomWord() {
	return words[Math.floor(Math.random() * words.length)]!;
}
export function randomUntakenWord() {
	// @ts-ignore
	const words = (await db.select({
		id: callsTable.id
	}).from(callsTable)).map(x => x.id);
	let word = randomWord();
	while (words.includes(word)) {
		word = randomWord()
	}
	return word
}