import { betterAuth } from 'better-auth';
import { createEmails } from 'better-auth-emails';
import Database from 'better-sqlite3';

const db = new Database('local.sqlite');

// Configure emails once
export const emails = createEmails({
    provider: 'resend',
    apiKey: process.env.RESEND_API_KEY!,
    from: 'hamza@no-reply.pagereport.app',
    appName: 'Next.js Example',
    theme: "cyber",
    colors: {
        brandColor: "#f44336",
        buttonText: "#05d265ff",
        backgroundColor: "#2e0101ff",
        textColor: "#dd189bff",
        secondaryBackground: "#2e0101ff",
        secondaryTextColor: "#dd189bff",
        borderColor: "#2e0101ff",
    }
});

// Use with Better Auth - direct passthrough!
export const auth = betterAuth({
    database: db, // Better Auth auto-detects better-sqlite3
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
