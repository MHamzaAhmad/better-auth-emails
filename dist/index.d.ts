import { BetterAuthPlugin } from 'better-auth';

/**
 * Central color variables for email themes
 * These can be customized per-user to match their brand
 */
interface ThemeColors {
    /** Primary brand color (buttons, links) */
    primary: string;
    /** Text color on primary background */
    primaryForeground: string;
    /** Main background color */
    background: string;
    /** Main text color */
    foreground: string;
    /** Muted/secondary background */
    muted: string;
    /** Text on muted background */
    mutedForeground: string;
    /** Border color */
    border: string;
    /** Accent/highlight color */
    accent: string;
    /** Text on accent background */
    accentForeground: string;
    /** Success state color */
    success: string;
    /** Warning state color */
    warning: string;
    /** Error state color */
    error: string;
}
/**
 * Default color palette - a clean, professional indigo theme
 */
declare const defaultColors: ThemeColors;
/**
 * Merge user color overrides with defaults
 */
declare function mergeColors(overrides?: Partial<ThemeColors>): ThemeColors;

/**
 * Button styling options
 */
type ButtonStyle = 'rounded' | 'pill' | 'square';
/**
 * Header layout options
 */
type HeaderStyle = 'centered' | 'left' | 'minimal';
/**
 * Complete email theme configuration
 */
interface EmailTheme {
    /** Theme identifier */
    name: string;
    /** Color palette */
    colors: ThemeColors;
    /** Email container width in pixels */
    containerWidth: number;
    /** Border radius for cards/buttons */
    borderRadius: number;
    /** Font family stack */
    fontFamily: string;
    /** Button appearance style */
    buttonStyle: ButtonStyle;
    /** Header layout style */
    headerStyle: HeaderStyle;
    /** Padding inside sections */
    sectionPadding: number;
}

/**
 * Minimal theme - clean, simple, professional
 * Best for corporate and professional applications
 */
declare const minimalTheme: EmailTheme;

/**
 * Modern theme - bold, colorful, contemporary
 * Best for consumer apps and startups
 */
declare const modernTheme: EmailTheme;

/**
 * Available theme presets
 */
type ThemeType = 'minimal' | 'modern';
/**
 * Get a theme preset with optional color overrides
 * @param type - Theme preset name
 * @param colorOverrides - Optional partial color overrides
 * @returns Complete EmailTheme with merged colors
 */
declare function getTheme(type: ThemeType, colorOverrides?: Partial<ThemeColors>): EmailTheme;
/**
 * Create a fully custom theme
 * @param config - Partial theme config, missing values use minimal theme defaults
 * @returns Complete EmailTheme
 */
declare function createTheme(config: Partial<EmailTheme>): EmailTheme;

/**
 * Email message to be sent by a provider
 */
interface EmailMessage {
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
interface SendResult {
    /** Email ID from the provider */
    id: string;
}
/**
 * Base interface for email providers
 */
interface EmailProvider {
    /** Provider name for identification */
    readonly name: string;
    /** Send an email message */
    send(message: EmailMessage): Promise<SendResult>;
}

/**
 * Resend email provider implementation
 * @see https://resend.com/docs
 */
declare class ResendProvider implements EmailProvider {
    readonly name: "resend";
    private client;
    private defaultFrom;
    constructor(apiKey: string, defaultFrom?: string);
    send(message: EmailMessage): Promise<SendResult>;
}

/**
 * Supported email provider types
 */
type ProviderType = 'resend';
/**
 * Provider configuration options
 */
interface ProviderConfig {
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
declare function createProvider(type: ProviderType, config: ProviderConfig): EmailProvider;

/**
 * Configuration options for the emails plugin
 */
interface EmailsOptions {
    /** Email provider to use ('resend', more coming soon) */
    provider: ProviderType;
    /** API key for the email provider */
    apiKey: string;
    /** Default sender email address */
    from?: string;
    /** Theme preset to use ('minimal' or 'modern') */
    theme?: ThemeType;
    /** Custom color overrides */
    colors?: Partial<ThemeColors>;
    /** Fully custom theme (overrides theme and colors) */
    customTheme?: EmailTheme;
    /** Application name shown in emails */
    appName?: string;
    /** Send verification emails (default: true) */
    sendVerificationEmail?: boolean;
    /** Send password reset emails (default: true) */
    sendResetPasswordEmail?: boolean;
    /** Send welcome emails after signup (default: false - opt-in) */
    sendWelcomeEmail?: boolean;
    /** Send magic link emails (default: true) */
    sendMagicLinkEmail?: boolean;
    /** Custom email subjects */
    subjects?: {
        verification?: string | ((appName: string) => string);
        resetPassword?: string | ((appName: string) => string);
        welcome?: string | ((appName: string) => string);
        magicLink?: string | ((appName: string) => string);
    };
}
/**
 * Resolved internal configuration with defaults applied
 */
interface ResolvedEmailsConfig {
    provider: ProviderType;
    apiKey: string;
    from: string;
    appName: string;
    theme: EmailTheme;
    sendVerificationEmail: boolean;
    sendResetPasswordEmail: boolean;
    sendWelcomeEmail: boolean;
    sendMagicLinkEmail: boolean;
}

/**
 * Better Auth email plugin
 *
 * Provides hooks for sending emails on auth events.
 * Use `getEmailConfig()` to get email configuration for Better Auth options.
 *
 * @example
 * ```ts
 * import { betterAuth } from 'better-auth';
 * import { emails, getEmailConfig } from 'better-auth-emails';
 *
 * const emailOptions = {
 *   provider: 'resend',
 *   apiKey: process.env.RESEND_API_KEY!,
 *   from: 'hello@myapp.com',
 *   theme: 'modern',
 *   appName: 'My App',
 * };
 *
 * export const auth = betterAuth({
 *   // Email configuration from helper
 *   ...getEmailConfig(emailOptions),
 *
 *   // Plugin for hooks (welcome emails, etc.)
 *   plugins: [emails(emailOptions)],
 * });
 * ```
 */
declare function emails(options: EmailsOptions): BetterAuthPlugin;
/**
 * Generate Better Auth email configuration
 *
 * Returns an object that can be spread into your betterAuth() options
 * to configure email verification and password reset emails.
 *
 * @example
 * ```ts
 * import { betterAuth } from 'better-auth';
 * import { getEmailConfig } from 'better-auth-emails';
 *
 * export const auth = betterAuth({
 *   ...getEmailConfig({
 *     provider: 'resend',
 *     apiKey: process.env.RESEND_API_KEY!,
 *     from: 'hello@myapp.com',
 *     theme: 'modern',
 *     appName: 'My App',
 *   }),
 * });
 * ```
 */
declare function getEmailConfig(options: EmailsOptions): {
    sendResetPassword?: (({ user, url, }: {
        user: {
            email: string;
            name?: string;
        };
        url: string;
    }) => Promise<void>) | undefined;
    emailVerification: {
        sendVerificationEmail: ({ user, url, }: {
            user: {
                email: string;
                name?: string;
            };
            url: string;
        }) => Promise<void>;
        sendOnSignUp: boolean;
    } | undefined;
};
/**
 * Create email sender functions for manual use
 *
 * Useful when you need to send emails from custom endpoints or hooks.
 */
declare function createEmailSender(options: EmailsOptions): {
    /**
     * Send a verification email
     */
    sendVerification: (params: {
        to: string;
        url: string;
        userName?: string;
    }) => Promise<SendResult>;
    /**
     * Send a password reset email
     */
    sendResetPassword: (params: {
        to: string;
        url: string;
        userName?: string;
    }) => Promise<SendResult>;
    /**
     * Send a welcome email
     */
    sendWelcome: (params: {
        to: string;
        userName?: string;
        ctaUrl?: string;
        ctaText?: string;
    }) => Promise<SendResult>;
    /**
     * Send a magic link email
     */
    sendMagicLink: (params: {
        to: string;
        url: string;
        userName?: string;
    }) => Promise<SendResult>;
    /** Access to the underlying provider */
    provider: EmailProvider;
    /** Access to the resolved theme */
    theme: EmailTheme;
};

interface VerificationEmailData {
    /** url */
    url: string;
    /** userName */
    userName?: string;
    /** appName */
    appName: string;
    /** expiresIn */
    expiresIn?: string;
}
/**
 * Pre-compiled Verification email template
 */
declare function renderVerificationEmail(data: VerificationEmailData, theme: EmailTheme): string;

interface ResetPasswordEmailData {
    /** url */
    url: string;
    /** userName */
    userName?: string;
    /** appName */
    appName: string;
    /** expiresIn */
    expiresIn?: string;
}
/**
 * Pre-compiled Reset Password email template
 */
declare function renderResetPasswordEmail(data: ResetPasswordEmailData, theme: EmailTheme): string;

interface WelcomeEmailData {
    /** userName */
    userName?: string;
    /** appName */
    appName: string;
    /** ctaUrl */
    ctaUrl?: string;
    /** ctaText */
    ctaText?: string;
}
/**
 * Pre-compiled Welcome email template
 */
declare function renderWelcomeEmail(data: WelcomeEmailData, theme: EmailTheme): string;

interface MagicLinkEmailData {
    /** url */
    url: string;
    /** userName */
    userName?: string;
    /** appName */
    appName: string;
    /** expiresIn */
    expiresIn?: string;
}
/**
 * Pre-compiled Magic Link email template
 */
declare function renderMagicLinkEmail(data: MagicLinkEmailData, theme: EmailTheme): string;

export { type ButtonStyle, type EmailMessage, type EmailProvider, type EmailTheme, type EmailsOptions, type HeaderStyle, type MagicLinkEmailData, type ProviderConfig, type ProviderType, ResendProvider, type ResetPasswordEmailData, type ResolvedEmailsConfig, type SendResult, type ThemeColors, type ThemeType, type VerificationEmailData, type WelcomeEmailData, createEmailSender, createProvider, createTheme, defaultColors, emails, getEmailConfig, getTheme, mergeColors, minimalTheme, modernTheme, renderMagicLinkEmail, renderResetPasswordEmail, renderVerificationEmail, renderWelcomeEmail };
