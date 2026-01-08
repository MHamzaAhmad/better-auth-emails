import { describe, it, expect, vi, beforeEach } from 'vitest';
import { createProvider } from './index';
import { ResendProvider } from './resend';
import { SimpleEmailAPIProvider } from './simpleemailapi';

// Mock the Resend module - this needs to mock both ESM import and CommonJS require
const mockSend = vi.fn().mockResolvedValue({ data: { id: 'test_id' }, error: null });
const MockResendClass = vi.fn().mockImplementation(() => ({
    emails: {
        send: mockSend
    }
}));

vi.mock('resend', () => ({
    Resend: MockResendClass
}));

describe('Provider System', () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    describe('createProvider', () => {
        it('should create Resend provider', () => {
            const provider = createProvider('resend', { apiKey: 're_123' });
            expect(provider).toBeInstanceOf(ResendProvider);
        });

        it('should throw on unknown provider', () => {
            // @ts-expect-error - Testing invalid input
            expect(() => createProvider('unknown', { apiKey: 'test' })).toThrow();
        });
    });

    describe('ResendProvider', () => {
        it('should initialize with API key', () => {
            const provider = new ResendProvider({ apiKey: 're_123' });
            expect(provider).toBeDefined();
        });

        it('should throw if no API key', () => {
            // @ts-expect-error - Testing missing API key
            expect(() => new ResendProvider({})).toThrow('Resend API key is required');
        });

        // Note: Testing actual send() requires mocking the Resend library
        // which uses CommonJS require() and is difficult to mock in Vitest.
        // Integration tests should cover the actual sending functionality.
    });

    describe('SimpleEmailAPIProvider', () => {
        it('should initialize with API key', () => {
            const provider = new SimpleEmailAPIProvider({ apiKey: 'sea_123' });
            expect(provider).toBeDefined();
            expect(provider.name).toBe('simpleemailapi');
        });

        it('should throw if no API key', () => {
            // @ts-expect-error - Testing missing API key
            expect(() => new SimpleEmailAPIProvider({})).toThrow('SimpleEmailAPI key is required');
        });
    });
});
