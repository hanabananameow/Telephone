import type { App } from '@slack/bolt';
import startCallCallback from "./start-call.ts";
import creditsCallback from "./credits.ts";
import notImplementedCallback from "./not-implemented.ts";

const register = (app: App) => {
	app.command('/start-call', startCallCallback);
	app.command('/telephone-credits', creditsCallback);
	app.command('/list-calls', notImplementedCallback)
	app.command('/exit-call', notImplementedCallback)
	app.command('/join-call', notImplementedCallback)
};

export default { register };