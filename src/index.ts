import secrets from "./secrets";
import {App, LogLevel} from "@slack/bolt";
import registerListeners from "./listeners";


/** Initialization */
const app = new App({
	token: secrets.slack_bot_token,
	socketMode: true,
	appToken: secrets.slack_app_token,
	logLevel: LogLevel.DEBUG,
})
app.logger.info("Started");

registerListeners(app);

/** Start Bolt App */
(async () => {
	try {
		await app.start(process.env.PORT || 3000);
		app.logger.info('⚡️ Bolt app is running! ⚡️');
	} catch (error) {
		app.logger.error('Unable to start App', error);
	}
})();