import type { App } from '@slack/bolt';
import commands from './commands';
import messages from './messages';

const registerListeners = (app: App) => {
	commands.register(app);
	messages.register(app);
};

export default registerListeners;