import type { EmailProvider } from './base';
import { ResendProvider } from './resend';

export type { EmailProvider, EmailMessage, SendResult } from './base';
export { ResendProvider } from './resend';

/**
 * Supported email provider types
 */
export type ProviderType = 'resend';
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
            return new ResendProvider(config.apiKey, config.from);

        default:
            // Exhaustive check - TypeScript will error if we miss a provider
            const _exhaustive: never = type;
            throw new Error(`Unknown email provider: ${_exhaustive}`);
    }
}
