import type { EmailProvider } from './base';
import { ResendProvider } from './resend';
import { SimpleEmailAPIProvider } from './simpleemailapi';

export type { EmailProvider, EmailMessage, SendResult } from './base';
export { ResendProvider } from './resend';
export { SimpleEmailAPIProvider } from './simpleemailapi';

/**
 * Supported email provider types
 */
export type ProviderType = 'resend' | 'simpleemailapi';
// Future: | 'sendgrid' | 'mailgun' | 'ses'

/**
 * Provider configuration options
 */
export interface ProviderConfig {
    /** API key for the email provider */
    apiKey: string;
    /** Default 'from' email address */
    from?: string;
}

/**
 * Factory function to create email providers
 * @param type - The provider type ('resend', etc.)
 * @param config - Provider configuration
 * @returns An EmailProvider instance
 * @throws Error if provider type is unknown
 */
export function createProvider(
    type: ProviderType,
    config: ProviderConfig
): EmailProvider {
    switch (type) {
        case 'resend':
            return new ResendProvider(config);

        case 'simpleemailapi':
            return new SimpleEmailAPIProvider(config);

        default:
            // Exhaustive check - TypeScript will error if we miss a provider
            const _exhaustive: never = type;
            throw new Error(`Unknown email provider: ${_exhaustive}`);
    }
}
