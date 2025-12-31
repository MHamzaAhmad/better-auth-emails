import type { BetterAuthPlugin } from 'better-auth';
import { createAuthMiddleware } from 'better-auth/plugins';
import { createProvider } from './providers';
import { getTheme } from './themes';
import {
    renderVerificationEmail,
    renderResetPasswordEmail,
    renderWelcomeEmail,
    renderMagicLinkEmail,
} from './templates';
import type { EmailsOptions, ResolvedEmailsConfig } from './types';

/**
 * Resolve user options to full config with defaults
 */
function resolveConfig(options: EmailsOptions): ResolvedEmailsConfig {
    const theme =
        options.customTheme ?? getTheme(options.theme ?? 'minimal', options.colors);

    return {
        provider: options.provider,
        apiKey: options.apiKey,
        from: options.from ?? 'noreply@example.com',
        appName: options.appName ?? 'Your App',
        theme,
        sendVerificationEmail: options.sendVerificationEmail ?? true,
        sendResetPasswordEmail: options.sendResetPasswordEmail ?? true,
        sendWelcomeEmail: options.sendWelcomeEmail ?? false,
        sendMagicLinkEmail: options.sendMagicLinkEmail ?? true,
    };
}

/**
 * Get email subject, supporting string or function
 */
function getSubject(
    subject: string | ((appName: string) => string) | undefined,
    defaultSubject: string,
    appName: string
): string {
    if (!subject) return defaultSubject.replace('{appName}', appName);
    if (typeof subject === 'function') return subject(appName);
    return subject;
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
export function emails(options: EmailsOptions): BetterAuthPlugin {
    const config = resolveConfig(options);

    return {
        id: 'better-auth-emails',

        // Hooks for email events
        hooks: {
            after: [
                // Welcome email after sign-up (if enabled)
                ...(config.sendWelcomeEmail
                    ? [
                        {
                            matcher: (context: { path?: string }) =>
                                context.path === '/sign-up/email',
                            handler: createAuthMiddleware(async (_ctx) => {
                                // Note: Welcome email implementation depends on Better Auth's response structure
                                // For now, we return undefined to not modify the response
                                // Users should use createEmailSender() for manual welcome email sending
                                return undefined;
                            }),
                        },
                    ]
                    : []),
            ],
        },
    };
}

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
export function getEmailConfig(options: EmailsOptions) {
    const config = resolveConfig(options);
    const provider = createProvider(config.provider, {
        apiKey: config.apiKey,
        from: config.from,
    });

    return {
        // Email verification config
        emailVerification: config.sendVerificationEmail
            ? {
                sendVerificationEmail: async ({
                    user,
                    url,
                }: {
                    user: { email: string; name?: string };
                    url: string;
                }) => {
                    const html = renderVerificationEmail(
                        {
                            url,
                            userName: user.name,
                            appName: config.appName,
                        },
                        config.theme
                    );

                    const subject = getSubject(
                        options.subjects?.verification,
                        'Verify your email for {appName}',
                        config.appName
                    );

                    await provider.send({
                        to: user.email,
                        subject,
                        html,
                    });
                },
                sendOnSignUp: true,
            }
            : undefined,

        // Password reset config
        ...(config.sendResetPasswordEmail
            ? {
                sendResetPassword: async ({
                    user,
                    url,
                }: {
                    user: { email: string; name?: string };
                    url: string;
                }) => {
                    const html = renderResetPasswordEmail(
                        {
                            url,
                            userName: user.name,
                            appName: config.appName,
                        },
                        config.theme
                    );

                    const subject = getSubject(
                        options.subjects?.resetPassword,
                        'Reset your password for {appName}',
                        config.appName
                    );

                    await provider.send({
                        to: user.email,
                        subject,
                        html,
                    });
                },
            }
            : {}),
    };
}

/**
 * Create email sender functions for manual use
 *
 * Useful when you need to send emails from custom endpoints or hooks.
 */
export function createEmailSender(options: EmailsOptions) {
    const config = resolveConfig(options);
    const provider = createProvider(config.provider, {
        apiKey: config.apiKey,
        from: config.from,
    });

    return {
        /**
         * Send a verification email
         */
        sendVerification: async (params: {
            to: string;
            url: string;
            userName?: string;
        }) => {
            const html = renderVerificationEmail(
                {
                    url: params.url,
                    userName: params.userName,
                    appName: config.appName,
                },
                config.theme
            );

            return provider.send({
                to: params.to,
                subject: `Verify your email for ${config.appName}`,
                html,
            });
        },

        /**
         * Send a password reset email
         */
        sendResetPassword: async (params: {
            to: string;
            url: string;
            userName?: string;
        }) => {
            const html = renderResetPasswordEmail(
                {
                    url: params.url,
                    userName: params.userName,
                    appName: config.appName,
                },
                config.theme
            );

            return provider.send({
                to: params.to,
                subject: `Reset your password for ${config.appName}`,
                html,
            });
        },

        /**
         * Send a welcome email
         */
        sendWelcome: async (params: {
            to: string;
            userName?: string;
            ctaUrl?: string;
            ctaText?: string;
        }) => {
            const html = renderWelcomeEmail(
                {
                    userName: params.userName,
                    appName: config.appName,
                    ctaUrl: params.ctaUrl,
                    ctaText: params.ctaText,
                },
                config.theme
            );

            return provider.send({
                to: params.to,
                subject: `Welcome to ${config.appName}!`,
                html,
            });
        },

        /**
         * Send a magic link email
         */
        sendMagicLink: async (params: {
            to: string;
            url: string;
            userName?: string;
        }) => {
            const html = renderMagicLinkEmail(
                {
                    url: params.url,
                    userName: params.userName,
                    appName: config.appName,
                },
                config.theme
            );

            return provider.send({
                to: params.to,
                subject: `Sign in to ${config.appName}`,
                html,
            });
        },

        /** Access to the underlying provider */
        provider,

        /** Access to the resolved theme */
        theme: config.theme,
    };
}
