# better-auth-emails

A lightweight, customizable email plugin for [Better Auth](https://better-auth.com) with pre-compiled MJML templates and theme support.

## Features

- 🚀 **Framework Agnostic** - Works with Node.js, Svelte, Vue, React, or any framework
- 🎨 **Customizable Themes** - Built-in "minimal" and "modern" themes with color overrides
- 📧 **Multiple Email Types** - Verification, password reset, welcome, and magic link emails
- 🔌 **Provider Factory** - Start with Resend, easily add more providers
- ⚡ **Lightweight** - Pre-compiled MJML templates, no runtime dependencies
- 🔒 **Type-Safe** - Full TypeScript support

## Installation

```bash
pnpm add better-auth-emails resend
# or
npm install better-auth-emails resend
```

## Quick Start

```typescript
import { betterAuth } from 'better-auth';
import { getEmailConfig, createEmailSender } from 'better-auth-emails';

const emailOptions = {
  provider: 'resend' as const,
  apiKey: process.env.RESEND_API_KEY!,
  from: 'hello@myapp.com',
  theme: 'modern' as const,
  appName: 'My App',
};

export const auth = betterAuth({
  // Spread email config for verification and reset emails
  ...getEmailConfig(emailOptions),
  
  // Other Better Auth config...
});

// For manual email sending (e.g., welcome emails in custom hooks)
export const emailSender = createEmailSender(emailOptions);
```

## API

### `getEmailConfig(options)`

Returns an object that can be spread into your `betterAuth()` options. Provides:
- `emailVerification.sendVerificationEmail`
- `sendResetPassword`

### `createEmailSender(options)`

Creates an email sender for manual use:

```typescript
const sender = createEmailSender(options);

// Send verification email
await sender.sendVerification({
  to: 'user@example.com',
  url: 'https://myapp.com/verify?token=...',
  userName: 'John',
});

// Send password reset
await sender.sendResetPassword({
  to: 'user@example.com',
  url: 'https://myapp.com/reset?token=...',
});

// Send welcome email
await sender.sendWelcome({
  to: 'user@example.com',
  userName: 'John',
  ctaUrl: 'https://myapp.com/dashboard',
  ctaText: 'Get Started',
});

// Send magic link
await sender.sendMagicLink({
  to: 'user@example.com',
  url: 'https://myapp.com/auth?token=...',
});
```

### `emails(options)`

Better Auth plugin for hooks (for advanced use cases).

## Configuration Options

```typescript
interface EmailsOptions {
  // Required
  provider: 'resend';
  apiKey: string;
  
  // Optional
  from?: string;           // Default: 'noreply@example.com'
  appName?: string;        // Default: 'Your App'
  theme?: 'minimal' | 'modern';
  colors?: Partial<ThemeColors>;
  
  // Email type toggles
  sendVerificationEmail?: boolean;   // Default: true
  sendResetPasswordEmail?: boolean;  // Default: true
  sendWelcomeEmail?: boolean;        // Default: false
  sendMagicLinkEmail?: boolean;      // Default: true
}
```

## Theme Colors

```typescript
const customColors = {
  primary: '#8b5cf6',           // Buttons, links
  primaryForeground: '#ffffff',
  background: '#ffffff',
  foreground: '#0f172a',
  muted: '#f1f5f9',
  mutedForeground: '#64748b',
  border: '#e2e8f0',
  // ...and more
};

const emailOptions = {
  provider: 'resend',
  apiKey: process.env.RESEND_API_KEY!,
  colors: customColors,
};
```

## Adding More Providers

The plugin uses a factory pattern. To add a new provider:

1. Create a class implementing `EmailProvider`
2. Add it to the factory in `src/providers/index.ts`

Contributions welcome for SendGrid, Mailgun, and more!

## Development

```bash
pnpm install
pnpm build:templates  # Compile MJML to TypeScript
pnpm build           # Build the package
pnpm test            # Run tests
```

## License

MIT
