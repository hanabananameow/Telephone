import type { AllMiddlewareArgs, SlackCommandMiddlewareArgs } from '@slack/bolt';
import { randomUntakenWord } from "../../words.ts";

const startCallCallback = async ({ ack, respond, logger, client }: AllMiddlewareArgs & SlackCommandMiddlewareArgs) => {
	try {
		await ack();
		await respond("Starting call...")
		let code = randomUntakenWord();
		logger.info(`Starting call, code ${code}, channel id `)

	} catch (error) {
		logger.error(error);
		await respond(`Whoops! Something went wrong, dm @sahana with this error: ${error.message}`);
	}
};

export default startCallCallback;