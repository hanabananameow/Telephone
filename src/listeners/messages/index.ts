import type { App } from '@slack/bolt';
import messageReplied from "./messageReplied.ts";

const register = (app: App) => {
	app.event("message_replied", messageReplied)
};

export default { register };g