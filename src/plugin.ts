import { createProvider } from './providers';
import { getTheme } from './themes';
import type { EmailTheme } from './themes';
import type { EmailProvider } from './providers';

// Templates will be imported after build
import {
    renderVerificationEmail,
    renderResetPasswordEmail,
    renderMagicLinkEmail,
    renderOtpEmail,
} from './templates';

/**
 * Configuration for createEmails
 */
export interface EmailsConfig {
    /** Email provider type */
    provider: 'resend';
    /** API key for the provider */
    apiKey: string;
    /** Default "from" email address */
    from: string;
    /** Your app name (shown in emails) */
    appName: string;
    /** Theme preset or custom theme */
    theme?: 'minimal' | 'modern';
    /** Custom theme colors */
    colors?: Record<string, string>;
}

/**
 * Email sender instance returned by createEmails
 */
export interface Emails {
    /**
     * Send verification email
     * Matches Better Auth's emailVerification.sendVerificationEmail signature
     */
    sendVerificationEmail: (params: {
        user: { email: string; name?: string };
        url: string;
    }) => Promise<void>;

    /**
     * Send password reset email
     * Matches Better Auth's sendResetPassword signature
     */
    sendResetPassword: (params: {
        user: { email: string; name?: string };
        url: string;
    }) => Promise<void>;

    /**
     * Send magic link email
     * Matches Better Auth's magicLink plugin signature
     */
    sendMagicLink: (params: {
        email: string;
        url: string;
    }) => Promise<void>;

    /**
     * Send OTP email
     * Matches Better Auth's emailOTP plugin signature
     */
    sendOTP: (params: {
        email: string;
        otp: string;
        type: 'sign-in' | 'email-verification' | 'forget-password';
    }) => Promise<void>;

    /** Access to the underlying provider */
    provider: EmailProvider;

    /** Access to the theme */
    theme: EmailTheme;
}

/**
 * Create an email sender instance
 *
 * Configure once, use everywhere with direct passthrough to Better Auth.
 *
 * @example
 * ```ts
 * import { createEmails } from 'better-auth-emails';
 *
 * export const emails = createEmails({
 *   provider: 'resend',
 *   apiKey: process.env.RESEND_API_KEY!,
 *   from: 'hello@myapp.com',
 *   appName: 'MyApp',
 *   theme: 'modern',
 * });
 *
 * // Use with Better Auth - direct passthrough!
 * export const auth = betterAuth({
 *   emailVerification: {
 *     sendVerificationEmail: emails.sendVerificationEmail,
 *   },
 *   sendResetPassword: emails.sendResetPassword,
 *   plugins: [
 *     magicLink({ sendMagicLink: emails.sendMagicLink }),
 *     emailOTP({ sendVerificationOTP: emails.sendOTP }),
 *   ],
 * });
 * ```
 */
export function createEmails(config: EmailsConfig): Emails {
    const theme = getTheme(config.theme ?? 'minimal', config.colors);
    const provider = createProvider(config.provider, {
        apiKey: config.apiKey,
        from: config.from,
    });

    return {
        sendVerificationEmail: async ({ user, url }) => {
            const html = renderVerificationEmail(
                {
                    url,
                    userName: user.name,
                    appName: config.appName,
                },
                theme
            );

            await provider.send({
                to: user.email,
                subject: `Verify your email for ${config.appName}`,
                html,
            });
        },

        sendResetPassword: async ({ user, url }) => {
            const html = renderResetPasswordEmail(
                {
                    url,
                    userName: user.name,
                    appName: config.appName,
                },
                theme
            );

            await provider.send({
                to: user.email,
                subject: `Reset your password for ${config.appName}`,
                html,
            });
        },

        sendMagicLink: async ({ email, url }) => {
            const html = renderMagicLinkEmail(
                {
                    url,
                    appName: config.appName,
                },
                theme
            );

            await provider.send({
                to: email,
                subject: `Sign in to ${config.appName}`,
                html,
            });
        },

        sendOTP: async ({ email, otp, type }) => {
            const html = renderOtpEmail(
                {
                    otp,
                    type,
                    appName: config.appName,
                },
                theme
            );

            const subjects = {
                'sign-in': `Your sign-in code for ${config.appName}`,
                'email-verification': `Your verification code for ${config.appName}`,
                'forget-password': `Your password reset code for ${config.appName}`,
            };

            await provider.send({
                to: email,
                subject: subjects[type],
                html,
            });
        },

        provider,
        theme,
    };
}
