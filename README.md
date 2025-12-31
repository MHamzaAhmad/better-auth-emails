# Better Auth Emails

A lightweight, framework-agnostic email plugin for [Better Auth](https://github.com/better-auth/better-auth) with pre-compiled **React Email** templates and strict type support.

## Features

- 🚀 **Simple API** - Configure once, use everywhere with direct passthrough
- 📧 **All Email Types** - Verification, Password Reset, Magic Link, OTP
- 🎨 **Theming** - Built-in `minimal` and `modern` themes with **complete layouts** (not just colors)
- 🏗️ **Zero Runtime** - React Email templates are compiled to tiny static HTML (~6KB) at build time
- 🔒 **Type-safe** - Strict TypeScript types for customization

## Installation

```bash
npm install better-auth-emails resend
```

## Quick Start

```ts
import { createEmails } from 'better-auth-emails';
import { betterAuth } from 'better-auth';
import { magicLink, emailOTP } from 'better-auth/plugins';

// 1. Configure once
const emails = createEmails({
  provider: 'resend',
  apiKey: process.env.RESEND_API_KEY!,
  from: 'hello@myapp.com',
  appName: 'MyApp',
  theme: 'modern', // or 'minimal'
});

// 2. Use with Better Auth - direct passthrough!
export const auth = betterAuth({
  // Email verification
  emailVerification: {
    sendVerificationEmail: emails.sendVerificationEmail,
  },
  
  // Password reset
  sendResetPassword: emails.sendResetPassword,
  
  plugins: [
    // Magic link
    magicLink({
      sendMagicLink: emails.sendMagicLink,
    }),
    
    // OTP codes
    emailOTP({
      sendVerificationOTP: emails.sendOTP,
    }),
  ],
});
```

## API Reference

### `createEmails(config)`

Creates an email sender instance.

```ts
const emails = createEmails({
  provider: 'resend',        // Email provider
  apiKey: 'your-api-key',    // Provider API key
  from: 'hello@example.com', // Default from address
  appName: 'MyApp',          // Your app name (shown in emails)
  theme: 'modern',           // Optional: 'minimal' | 'modern'
  colors: {                  // Optional: custom colors
    primary: '#6366f1',
  },
});
```

### Email Functions

| Function | Signature | Use Case |
|----------|-----------|----------|
| `sendVerificationEmail` | `({ user, url }) => Promise<void>` | Email verification links |
| `sendResetPassword` | `({ user, url }) => Promise<void>` | Password reset links |
| `sendMagicLink` | `({ email, url }) => Promise<void>` | Passwordless login |
| `sendOTP` | `({ email, otp, type }) => Promise<void>` | One-time passwords |

## Themes

Built-in themes:

- **minimal** - Clean, professional design
- **modern** - Bold, contemporary design

Custom colors:

```ts
const emails = createEmails({
  // ...
  colors: {
    primary: '#6366f1',
    background: '#ffffff',
    foreground: '#0f172a',
  },
});
```

## License

MIT
