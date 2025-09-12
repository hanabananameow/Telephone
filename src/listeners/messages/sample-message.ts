import type { AllMiddlewareArgs, SlackEventMiddlewareArgs } from '@slack/bolt';

const sampleMessageCallback = async ({
	                                     context,
	                                     say,
	                                     logger,
                                     }: AllMiddlewareArgs & SlackEventMiddlewareArgs<'message'>) => {
	try {
	} catch (error) {
		logger.error(error);
	}
};

export default sampleMessageCallback;