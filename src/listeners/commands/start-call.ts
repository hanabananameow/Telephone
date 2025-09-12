import type { AllMiddlewareArgs, SlackCommandMiddlewareArgs } from '@slack/bolt';
import {randomWord} from "../../words.ts";

const startCallCallback = async ({ ack, respond, logger }: AllMiddlewareArgs & SlackCommandMiddlewareArgs) => {
	try {
		await ack();
		let word = randomWord()
		await respond("here is a random word from words.txt: " +word)
	} catch (error) {
		logger.error(error);
	}
};

export default startCallCallback;