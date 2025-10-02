import type { AllMiddlewareArgs, SlackCommandMiddlewareArgs } from '@slack/bolt';
import { randomUntakenWord } from "../../words.ts";

const startCallCallback = async (command: AllMiddlewareArgs & SlackCommandMiddlewareArgs) => {
	try {
		await command.ack();
		await command.respond("Starting call...")
		let code = randomUntakenWord();
		command.logger.info(`Starting call, code ${code}`)

		let commandBody = command.body;
		let client = command.client;

	} catch (error: any) {
		command.logger.error(error);
		await command.respond(`Whoops! Something went wrong, dm @sahana with this error: ${error.toString()}`);
	}
};

export default startCallCallback;