import { defineEnvVars } from '@sveltejs/kit/env';

// Every variable is optional at startup: features that need one validate it
// where they use it. Runtime values (not static) so Docker can set them when
// the container starts.
const optional = (value: string | undefined) => value;

export const variables = defineEnvVars({
	NODE_ENV: { schema: optional },
	ORIGIN: { schema: optional },
	TRUSTED_ORIGINS: { schema: optional },
	DATABASE_PATH: { schema: optional },
	MAILGUN_API_KEY: { schema: optional },
	MAILGUN_DOMAIN: { schema: optional },
	MAILGUN_FROM_EMAIL: { schema: optional },
	MAILGUN_REGION: { schema: optional },
	SMTP_HOST: { schema: optional },
	SMTP_PORT: { schema: optional },
	SMTP_SECURE: { schema: optional },
	SMTP_USER: { schema: optional },
	SMTP_PASSWORD: { schema: optional },
	SMTP_FROM: { schema: optional },
	OIDC_ISSUER: { schema: optional },
	OIDC_CLIENT_ID: { schema: optional },
	OIDC_CLIENT_SECRET: { schema: optional },
	OIDC_PROVIDER_NAME: { schema: optional },
	OIDC_TOKEN_AUTH_METHOD: { schema: optional },
	OIDC_ACCOUNT_URL: { schema: optional },
	PASSWORD_LOGIN: { schema: optional }
});
