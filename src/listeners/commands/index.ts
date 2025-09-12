import type { App } from '@slack/bolt';
import startCallCallback from "./start-call.ts";

const register = (app: App) => {
	app.command('/start-call', startCallCallback);
};

export default { register };