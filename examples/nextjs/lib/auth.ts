import { betterAuth } from 'better-auth';
import { getEmailConfig, emails } from 'better-auth-emails';
import Database from 'better-sqlite3';

const db = new Database('local.db');

export const auth = betterAuth({
    database: {
        db: db,
        provider: 'sqlite'
    },
    emailAndPassword: {
        enabled: true,
        // Config needed for email verification to work
        requireEmailVerification: true
    },
    // Use the email plugin helper for options
    ...getEmailConfig({
        provider: 'resend',
        apiKey: process.env.RESEND_API_KEY || 're_123', // Fallback for build
        from: 'onboarding@resend.dev',
        appName: 'Next.js Example',
        theme: 'modern',
    }),
    plugins: [
        // Add plugin for hooks (welcome emails)
        emails({
            provider: 'resend',
            apiKey: process.env.RESEND_API_KEY || 're_123',
            from: 'onboarding@resend.dev',
            appName: 'Next.js Example',
            sendWelcomeEmail: true
        })
    ]
});
