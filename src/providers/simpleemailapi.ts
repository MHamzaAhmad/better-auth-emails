
import type { EmailApiClient } from 'simpleemailapi';
import type { ProviderConfig, EmailProvider, EmailMessage, SendResult } from './index';

/**
 * SimpleEmailAPI provider implementation
 * 
 * Uses lazy loading - simpleemailapi package is only imported when send() is called.
 */
export class SimpleEmailAPIProvider implements EmailProvider {
    readonly name = 'simpleemailapi';
    // Generic type for the client since we don't have the explicit type exported easily visible yet
    private client: EmailApiClient | null = null;
    private apiKey: string;
    private defaultFrom: string;

    constructor(config: ProviderConfig) {
        if (!config.apiKey) {
            throw new Error('SimpleEmailAPI key is required');
        }
        this.apiKey = config.apiKey;
        this.defaultFrom = config.from ?? 'noreply@example.com';
    }

    /**
     * Lazily initialize the SimpleEmailAPI client
     */
    private async getClient(): Promise<EmailApiClient> {
        if (!this.client) {
            try {
                const { createClient } = await import('simpleemailapi');
                this.client = createClient({ apiKey: this.apiKey });
            } catch {
                throw new Error(
                    'simpleemailapi package is not installed. Run: pnpm add simpleemailapi'
                );
            }
        }
        return this.client;
    }

    async send(message: EmailMessage): Promise<SendResult> {
        const client = await this.getClient();

        try {
            const result = await client.send({
                from: message.from ?? this.defaultFrom,
                to: Array.isArray(message.to) ? message.to : [message.to],
                subject: message.subject,
                html: message.html,
                async: true,
            });

            return { id: result?.id || 'sent' };
        } catch (error: any) {
            throw new Error(`SimpleEmailAPI error: ${error.message || error}`);
        }
    }
}
