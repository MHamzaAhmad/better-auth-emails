import type { Resend } from 'resend';
import type { ProviderConfig, EmailProvider, EmailMessage, SendResult } from './index';

/**
 * Resend email provider implementation
 * 
 * Uses lazy loading - resend package is only imported when send() is called.
 * This allows users who don't use Resend to skip installing it.
 */
export class ResendProvider implements EmailProvider {
    readonly name = 'resend';
    private client: Resend | null = null;
    private apiKey: string;
    private defaultFrom: string;

    constructor(config: ProviderConfig) {
        if (!config.apiKey) {
            throw new Error('Resend API key is required');
        }
        this.apiKey = config.apiKey;
        this.defaultFrom = config.from ?? 'noreply@example.com';
    }

    /**
     * Lazily initialize the Resend client
     */
    private async getClient(): Promise<Resend> {
        if (!this.client) {
            try {
                const { Resend } = await import('resend');
                this.client = new Resend(this.apiKey);
            } catch {
                throw new Error(
                    'resend package is not installed. Run: npm install resend'
                );
            }
        }
        return this.client;
    }

    async send(message: EmailMessage): Promise<SendResult> {
        const client = await this.getClient();

        const result = await client.emails.send({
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
