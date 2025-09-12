import type { App } from '@slack/bolt';
import sampleMessageCallback from './sample-message';

const register = (app: App) => {
	app.message('telephone', sampleMessageCallback);
};

export default { register };