import type { ProviderType } from './providers';
import type { ThemeType, ThemeColors, EmailTheme } from './themes';

/**
 * Configuration options for the emails plugin
 */
export interface EmailsOptions {
    // ─── Provider Configuration ────────────────────────────────────────────────
    /** Email provider to use ('resend', more coming soon) */
    provider: ProviderType;
    /** API key for the email provider */
    apiKey: string;
    /** Default sender email address */
    from?: string;

    // ─── Theme Configuration ───────────────────────────────────────────────────
    /** Theme preset to use ('minimal' or 'modern') */
    theme?: ThemeType;
    /** Custom color overrides */
    colors?: Partial<ThemeColors>;
    /** Fully custom theme (overrides theme and colors) */
    customTheme?: EmailTheme;

    // ─── App Configuration ─────────────────────────────────────────────────────
    /** Application name shown in emails */
    appName?: string;

    // ─── Email Type Toggles ────────────────────────────────────────────────────
    /** Send verification emails (default: true) */
    sendVerificationEmail?: boolean;
    /** Send password reset emails (default: true) */
    sendResetPasswordEmail?: boolean;
    /** Send welcome emails after signup (default: false - opt-in) */
    sendWelcomeEmail?: boolean;
    /** Send magic link emails (default: true) */
    sendMagicLinkEmail?: boolean;

    // ─── Subject Customization ─────────────────────────────────────────────────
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
export interface ResolvedEmailsConfig {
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
