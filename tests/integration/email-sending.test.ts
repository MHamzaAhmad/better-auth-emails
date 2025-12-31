import { describe, it, expect, beforeAll } from 'vitest';
import { createEmails } from '../../src';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

const RESEND_API_KEY = process.env.RESEND_API_KEY;
const TEST_EMAIL = process.env.TEST_EMAIL;

describe('Integration: Email Sending', () => {
    // Skip all tests if no API key
    if (!RESEND_API_KEY || !TEST_EMAIL) {
        it.skip('Skipping integration tests - missing RESEND_API_KEY or TEST_EMAIL', () => { });
        return;
    }

    const emails = createEmails({
        provider: 'resend',
        apiKey: RESEND_API_KEY,
        from: 'onboarding@resend.dev',
        appName: 'Integration Test',
        theme: 'modern'
    });

    it('should send verification email', async () => {
        await emails.sendVerificationEmail({
            user: { email: TEST_EMAIL!, name: 'Test User' },
            url: 'https://example.com/verify?token=123'
        });
    });

    it('should send OTP email', async () => {
        await emails.sendOTP({
            email: TEST_EMAIL!,
            otp: '123456',
            type: 'sign-in'
        });
    });
});
