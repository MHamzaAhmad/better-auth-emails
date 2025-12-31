import { describe, it, expect, vi, beforeEach } from 'vitest';
import { createEmails } from './plugin';

// Mock provider factory
const mockSend = vi.fn().mockResolvedValue({ id: 'test_id' });
vi.mock('./providers', () => ({
    createProvider: vi.fn(() => ({
        send: mockSend
    }))
}));

describe('createEmails', () => {
    const config = {
        provider: 'resend' as const,
        apiKey: 'test_key',
        from: 'test@example.com',
        appName: 'Test App'
    };

    beforeEach(() => {
        vi.clearAllMocks();
    });

    it('should create emails instance with all functions', () => {
        const emails = createEmails(config);

        expect(emails.sendVerificationEmail).toBeDefined();
        expect(emails.sendResetPassword).toBeDefined();
        expect(emails.sendMagicLink).toBeDefined();
        expect(emails.sendOTP).toBeDefined();
        expect(emails.provider).toBeDefined();
        expect(emails.getTheme).toBeDefined();
    });

    describe('sendVerificationEmail', () => {
        it('should match Better Auth signature and send email', async () => {
            const emails = createEmails(config);

            // Direct passthrough signature
            await emails.sendVerificationEmail({
                user: { email: 'user@example.com', name: 'User' },
                url: 'https://verify.com/token'
            });

            expect(mockSend).toHaveBeenCalledWith(expect.objectContaining({
                to: 'user@example.com',
                subject: expect.stringContaining('Verify')
            }));
        });
    });

    describe('sendResetPassword', () => {
        it('should match Better Auth signature and send email', async () => {
            const emails = createEmails(config);

            await emails.sendResetPassword({
                user: { email: 'user@example.com', name: 'User' },
                url: 'https://reset.com/token'
            });

            expect(mockSend).toHaveBeenCalledWith(expect.objectContaining({
                to: 'user@example.com',
                subject: expect.stringContaining('Reset')
            }));
        });
    });

    describe('sendMagicLink', () => {
        it('should match magicLink plugin signature and send email', async () => {
            const emails = createEmails(config);

            await emails.sendMagicLink({
                email: 'user@example.com',
                url: 'https://magic.com/token'
            });

            expect(mockSend).toHaveBeenCalledWith(expect.objectContaining({
                to: 'user@example.com',
                subject: expect.stringContaining('Sign in')
            }));
        });
    });

    describe('sendOTP', () => {
        it('should match emailOTP plugin signature and send email', async () => {
            const emails = createEmails(config);

            await emails.sendOTP({
                email: 'user@example.com',
                otp: '123456',
                type: 'sign-in'
            });

            expect(mockSend).toHaveBeenCalledWith(expect.objectContaining({
                to: 'user@example.com',
                subject: expect.stringContaining('sign-in code')
            }));
        });

        it('should handle different OTP types', async () => {
            const emails = createEmails(config);

            await emails.sendOTP({
                email: 'user@example.com',
                otp: '654321',
                type: 'email-verification'
            });

            expect(mockSend).toHaveBeenCalledWith(expect.objectContaining({
                subject: expect.stringContaining('verification code')
            }));
        });
    });
});
