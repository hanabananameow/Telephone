import type { AllMiddlewareArgs, SlackCommandMiddlewareArgs } from '@slack/bolt';

const notImplementedCallback = async ({ ack, respond, logger }: AllMiddlewareArgs & SlackCommandMiddlewareArgs) => {
	try {
		await ack();
		await respond(`
		
		Not implemented!
	
		`.trim())
	} catch (error) {
		logger.error(error);
	}
};

export default notImplementedCallback;