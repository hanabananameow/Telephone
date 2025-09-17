import type { AllMiddlewareArgs, SlackCommandMiddlewareArgs } from '@slack/bolt';

const creditsCallback = async ({ ack, respond, logger }: AllMiddlewareArgs & SlackCommandMiddlewareArgs) => {
	try {
		await ack();
		await respond(`
		
		Created by
	  [@boykisserchan](https://github.com/boykisserchan) on github,
		<@U081C6XT885> on Slack
	
		`.trim())
	} catch (error) {
		logger.error(error);
	}
};

export default creditsCallback;