import {
	NODE_ENV,
	MAILGUN_API_KEY,
	MAILGUN_DOMAIN,
	MAILGUN_FROM_EMAIL,
	MAILGUN_REGION,
	SMTP_HOST,
	SMTP_PORT,
	SMTP_SECURE,
	SMTP_USER,
	SMTP_PASSWORD,
	SMTP_FROM
} from '$app/env/private';

export interface MailgunConfig {
	apiKey: string;
	domain: string;
	fromEmail: string;
	region: 'us' | 'eu';
}

export interface SmtpConfig {
	host: string;
	port: number;
	secure: boolean;
	user?: string;
	password?: string;
	/** May be a bare address or already "Name <address>". */
	fromEmail: string;
}

export function isDevelopment(): boolean {
	return NODE_ENV !== 'production';
}

function clean(value: string | undefined): string | undefined {
	const trimmed = value?.trim();
	return trimmed ? trimmed : undefined;
}

export function getSmtpConfig(): SmtpConfig | null {
	const host = clean(SMTP_HOST);
	const fromEmail = clean(SMTP_FROM);
	if (!host || !fromEmail) {
		return null;
	}

	const portRaw = clean(SMTP_PORT);
	const port = portRaw ? Number.parseInt(portRaw, 10) : 587;
	if (!Number.isInteger(port) || port <= 0 || port > 65535) {
		return null;
	}

	const secureRaw = clean(SMTP_SECURE)?.toLowerCase();
	const secure =
		secureRaw === undefined
			? port === 465
			: ['true', '1', 'yes', 'on'].includes(secureRaw);

	const user = clean(SMTP_USER);
	const password = SMTP_PASSWORD && SMTP_PASSWORD.length > 0 ? SMTP_PASSWORD : undefined;
	if ((user && !password) || (!user && password)) {
		return null;
	}

	return { host, port, secure, user, password, fromEmail };
}

export function getMailgunConfig(): MailgunConfig | null {
	const apiKey = clean(MAILGUN_API_KEY);
	const domain = clean(MAILGUN_DOMAIN);
	const fromEmail = clean(MAILGUN_FROM_EMAIL);
	if (!apiKey || !domain || !fromEmail) {
		return null;
	}

	const region = clean(MAILGUN_REGION)?.toLowerCase() === 'eu' ? 'eu' : 'us';
	return { apiKey, domain, fromEmail, region };
}

// SMTP takes precedence when both transports are configured.
export function emailEnabled(): boolean {
	return getSmtpConfig() !== null || getMailgunConfig() !== null;
}
