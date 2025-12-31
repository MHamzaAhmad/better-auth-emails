import { describe, it, expect, vi, beforeEach } from 'vitest';
import { emails, getEmailConfig, createEmailSender } from './plugin';

// Mock provider factory
const mockSend = vi.fn().mockResolvedValue({ id: 'test_id' });
vi.mock('./providers', () => ({
    createProvider: vi.fn(() => ({
        send: mockSend
    }))
}));

describe('Plugin Core', () => {
    const config = {
        provider: 'resend' as const,
        apiKey: 'test_key',
        from: 'test@example.com',
        appName: 'Test App'
    };

    beforeEach(() => {
        vi.clearAllMocks();
    });

    describe('emails()', () => {
        it('should return plugin definition', () => {
            const plugin = emails(config);
            expect(plugin.id).toBe('better-auth-emails');
            expect(plugin.hooks).toBeDefined();
            expect(plugin.hooks?.after).toBeDefined();
        });

        it('should enable hooks by default', () => {
            // Welcome email is false by default
            const plugin = emails(config);
            expect(plugin.hooks?.after?.length).toBe(0);

            // Enable welcome email
            const enabled = emails({ ...config, sendWelcomeEmail: true });
            expect(enabled.hooks?.after?.length).toBe(1);
        });
    });

    describe('getEmailConfig()', () => {
        it('should return email verification config', () => {
            const options = getEmailConfig(config);
            expect(options.emailVerification).toBeDefined();
            expect(options.emailVerification?.sendVerificationEmail).toBeInstanceOf(Function);
            expect(options.emailVerification?.sendOnSignUp).toBe(true);
        });

        it('should call provider when sending verification', async () => {
            const options = getEmailConfig(config);
            const sendFn = options.emailVerification?.sendVerificationEmail;

            if (!sendFn) throw new Error('Send function not defined');

            await sendFn({
                user: { email: 'user@example.com', name: 'User' },
                url: 'https://verify.com'
            });

            expect(mockSend).toHaveBeenCalledWith(expect.objectContaining({
                to: 'user@example.com',
                subject: expect.stringContaining('Verify')
            }));
        });
    });

    describe('createEmailSender()', () => {
        it('should return sender methods', () => {
            const sender = createEmailSender(config);
            expect(sender.sendVerification).toBeDefined();
            expect(sender.sendResetPassword).toBeDefined();
            expect(sender.sendWelcome).toBeDefined();
        });

        it('should send welcome email', async () => {
            const sender = createEmailSender(config);
            await sender.sendWelcome({
                to: 'user@example.com',
                userName: 'User'
            });

            expect(mockSend).toHaveBeenCalledWith(expect.objectContaining({
                to: 'user@example.com',
                subject: expect.stringContaining('Welcome')
            }));
        });
    });
});
