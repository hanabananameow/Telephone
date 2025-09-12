import dotenv from 'dotenv'; dotenv.config();

function requireEnv(name: string) {
	if (!process.env[name]) throw Error(`Require env: ${name}`);
	return process.env[name];
}

export default {
	slack_client_id: requireEnv('SLACK_CLIENT_ID'),
	slack_client_secret: requireEnv('SLACK_CLIENT_SECRET'),
	slack_signing_secret: requireEnv('SLACK_SIGNING_SECRET'),
	slack_app_token: requireEnv('SLACK_APP_TOKEN'),
	slack_bot_token: requireEnv('SLACK_BOT_TOKEN'),
	database_url: requireEnv('DATABASE_URL'),
	node_env: requireEnv('NODE_ENV'),
}