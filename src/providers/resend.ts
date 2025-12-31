import type { Resend } from 'resend';
import type { EmailProvider, EmailMessage, SendResult } from './base';

/**
 * Resend email provider implementation
 * @see https://resend.com/docs
 */
export interface ResendConfig {
    apiKey: string;
    from?: string;
}

export class ResendProvider implements EmailProvider {
    readonly name = 'resend' as const;
    private client: Resend;
    private defaultFrom: string;

    constructor(config: ResendConfig) {
        if (!config.apiKey) {
            throw new Error('Resend API key is required');
        }
        // Dynamic import check - Resend is a peer dependency
        // eslint-disable-next-line @typescript-eslint/no-require-imports
        const ResendClass = require('resend').Resend as typeof Resend;
        this.client = new ResendClass(config.apiKey);
        this.defaultFrom = config.from ?? 'noreply@example.com';
    }

    async send(message: EmailMessage): Promise<SendResult> {
        const result = await this.client.emails.send({
            from: message.from ?? this.defaultFrom,
            to: Array.isArray(message.to) ? message.to : [message.to],
            subject: message.subject,
            html: message.html,
            replyTo: message.replyTo,
        });

        if (result.error) {
            throw new Error(`Resend error: ${result.error.message}`);
        }

        return { id: result.data?.id ?? '' };
    }
}
