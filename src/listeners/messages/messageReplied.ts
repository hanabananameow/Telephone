import type { AllMiddlewareArgs, SlackCommandMiddlewareArgs } from '@slack/bolt';

const notImplementedCallback = async (command: AllMiddlewareArgs & SlackCommandMiddlewareArgs) => {
	try {
		await command.ack();
		await command.respond(`
		
		Not implemented!
	
		`.trim())
	} catch (error) {
		command.logger.error(error);
	}
};

export default notImplementedCallback;