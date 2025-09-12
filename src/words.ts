import fs from "fs";

const data = fs.readFileSync('words.txt', 'utf-8')
const words = data.split("\n")
	.map(w => w.trim())
	.filter(Boolean);

export default words;

export function randomWord() {
	return words[Math.floor(Math.random() * words.length)];
}