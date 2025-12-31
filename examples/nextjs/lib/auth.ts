import { betterAuth } from 'better-auth';
import { createEmails } from 'better-auth-emails';
import Database from 'better-sqlite3';

const db = new Database('local.db');

// Configure emails once
export const emails = createEmails({
    provider: 'resend',
    apiKey: process.env.RESEND_API_KEY!,
    from: 'onboarding@resend.dev',
    appName: 'Next.js Example',
    theme: 'modern',
});

// Use with Better Auth - direct passthrough!
export const auth = betterAuth({
    database: {
        db: db,
        provider: 'sqlite'
    },
    emailAndPassword: {
        enabled: true,
        requireEmailVerification: true
    },

    // Direct passthrough - no wrappers needed!
    emailVerification: {
        sendVerificationEmail: emails.sendVerificationEmail,
    },
    sendResetPassword: emails.sendResetPassword,

    // Plugins also work with direct passthrough
    // plugins: [
    //     magicLink({ sendMagicLink: emails.sendMagicLink }),
    //     emailOTP({ sendVerificationOTP: emails.sendOTP }),
    // ],
});
