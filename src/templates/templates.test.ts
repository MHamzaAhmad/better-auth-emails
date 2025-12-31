import { describe, it, expect } from 'vitest';
import {
    renderVerificationEmail,
    renderResetPasswordEmail,
    renderWelcomeEmail,
    renderMagicLinkEmail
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
            expect(html).toContain('Test User');
        });
    });

    describe('Reset Password Email', () => {
        it('should render with correct link', () => {
            const html = renderResetPasswordEmail({
                ...defaultData,
                url: 'https://example.com/reset'
            }, minimalTheme);

            expect(html).toContain('https://example.com/reset');
            expect(html).toContain('Reset Password');
        });
    });

    describe('Welcome Email', () => {
        it('should render welcome message', () => {
            const html = renderWelcomeEmail({
                ...defaultData,
                ctaUrl: 'https://example.com/start'
            }, minimalTheme);

            expect(html).toContain('Welcome to Test App');
            expect(html).toContain('Get Started'); // Default CTA text
        });

        it('should support custom CTA', () => {
            const html = renderWelcomeEmail({
                ...defaultData,
                ctaUrl: 'https://example.com/custom',
                ctaText: 'Go Now'
            }, minimalTheme);

            expect(html).toContain('Go Now');
        });
    });

    describe('Magic Link Email', () => {
        it('should render magic link', () => {
            const html = renderMagicLinkEmail({
                ...defaultData,
                url: 'https://example.com/magic'
            }, minimalTheme);

            expect(html).toContain('Sign In to Test App');
        });
    });
});
