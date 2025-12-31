/**
 * Email message to be sent by a provider
 */
export interface EmailMessage {
    /** Recipient email address(es) */
    to: string | string[];
    /** Email subject line */
    subject: string;
    /** HTML content of the email */
    html: string;
    /** Sender email address (defaults to provider config) */
    from?: string;
    /** Reply-to email address */
    replyTo?: string;
}

/**
 * Result of sending an email
 */
export interface SendResult {
    /** Email ID from the provider */
    id: string;
}

/**
 * Base interface for email providers
 */
export interface EmailProvider {
    /** Provider name for identification */
    readonly name: string;
    /** Send an email message */
    send(message: EmailMessage): Promise<SendResult>;
}
