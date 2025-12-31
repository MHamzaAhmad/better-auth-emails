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
        brandColor: "#252525ff",
        buttonText: "#fdfdfdff",
        backgroundColor: "#dad9d9ff",
        textColor: "#000000ff",
        secondaryBackground: "#252525ff",
        secondaryTextColor: "#fdfdfdff",
        borderColor: "#252525ff",
    }
});

// Use with Better Auth - direct passthrough!
export const auth = betterAuth({
    database: db, // Better Auth auto-detects better-sqlite3
    emailAndPassword: {
        enabled: true,
        requireEmailVerification: true,
        sendResetPassword: emails.sendResetPassword,
    },
    // Direct passthrough - no wrappers needed!
    emailVerification: {
        sendVerificationEmail: emails.sendVerificationEmail,
    },

    // Plugins also work with direct passthrough
    // plugins: [
    //     magicLink({ sendMagicLink: emails.sendMagicLink }),
    //     emailOTP({ sendVerificationOTP: emails.sendOTP }),
    // ],
});
