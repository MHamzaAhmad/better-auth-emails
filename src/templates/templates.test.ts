import { describe, it, expect } from 'vitest';
import {
    renderVerificationEmail,
    renderResetPasswordEmail,
    renderWelcomeEmail,
    renderMagicLinkEmail,
    renderOtpEmail
} from './index';
import { minimalTheme } from '../themes';

describe('Email Templates', () => {
    const defaultData = {
        appName: 'Test App',
        userName: 'Test User'
    };

    describe('Verification Email', () => {
        it('should render with correct link', () => {
            const html = renderVerificationEmail({
                ...defaultData,
                url: 'https://example.com/verify'
            }, minimalTheme);

            expect(html).toContain('https://example.com/verify');
            expect(html).toContain('Test App');
        });
    });

    describe('Reset Password Email', () => {
        it('should render with correct link', () => {
            const html = renderResetPasswordEmail({
                ...defaultData,
                url: 'https://example.com/reset'
            }, minimalTheme);

            expect(html).toContain('https://example.com/reset');
        });
    });

    describe('Magic Link Email', () => {
        it('should render magic link', () => {
            const html = renderMagicLinkEmail({
                appName: 'Test App',
                url: 'https://example.com/magic'
            }, minimalTheme);

            expect(html).toContain('https://example.com/magic');
        });
    });

    describe('OTP Email', () => {
        it('should render OTP code prominently', () => {
            const html = renderOtpEmail({
                appName: 'Test App',
                otp: '123456',
                type: 'sign-in'
            }, minimalTheme);

            expect(html).toContain('123456');
            expect(html).toContain('Test App');
        });
    });
});
