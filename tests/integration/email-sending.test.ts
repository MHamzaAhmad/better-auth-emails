import { describe, it, expect, beforeAll } from 'vitest';
import { createEmailSender } from '../../src';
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

    const sender = createEmailSender({
        provider: 'resend',
        apiKey: RESEND_API_KEY,
        from: 'onboarding@resend.dev', // Default Resend test domain
        appName: 'Integration Test App',
        theme: 'modern'
    });

    it('should send verification email', async () => {
        const result = await sender.sendVerification({
            to: TEST_EMAIL!,
            url: 'https://example.com/verify?token=123',
            userName: 'Test User'
        });

        expect(result).toHaveProperty('id');
        console.log('Verification email sent:', result.id);
    });

    it('should send welcome email', async () => {
        const result = await sender.sendWelcome({
            to: TEST_EMAIL!,
            userName: 'Test User',
            ctaUrl: 'https://example.com/dashboard'
        });

        expect(result).toHaveProperty('id');
        console.log('Welcome email sent:', result.id);
    });
});
