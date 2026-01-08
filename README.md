# Better Auth Emails

A lightweight, framework-agnostic email plugin for [Better Auth](https://github.com/better-auth/better-auth) with pre-compiled templates and strict type support.

> From the creator of [simpleemailapi.dev](https://simpleemailapi.dev) - The developer-first email API.

## Features

- 🚀 **Simple API** - Configure once, use everywhere with direct passthrough
- 📧 **All Email Types** - Verification, Password Reset, Magic Link, OTP
- 🎨 **Theming** - Built-in themes with **complete layouts** (not just colors)
- 🏗️ **Zero Runtime** - **< 1.5KB gzipped** main bundle, with lazy-loaded themes (~2KB gzipped each)
- 🔒 **Type-safe** - Strict TypeScript types for customization

## Installation

```bash
npm install better-auth-emails simpleemailapi
```

## Quick Start
Here is a very simple example of how to use it with Next.js and SimpleEmailAPI.

```ts title="lib/auth.ts"
import { betterAuth } from 'better-auth';
import { createEmails } from 'better-auth-emails';
import Database from 'better-sqlite3';

const db = new Database('local.sqlite');

// 1. Configure emails once
export const emails = createEmails({
    provider: 'simpleemailapi',
    apiKey: process.env.SIMPLE_EMAIL_API_KEY!,
    from: 'hello@myapp.com',
    appName: 'Next.js Example',
    theme: "classic",
    colors: {
        brandColor: "#252525",
        buttonText: "#fdfdfd",
        backgroundColor: "#dad9d9",
        textColor: "#000000",
        secondaryBackground: "#252525",
        secondaryTextColor: "#fdfdfd",
        borderColor: "#252525",
    }
});

// 2. Use with Better Auth - direct passthrough!
export const auth = betterAuth({
    database: db, 
    emailAndPassword: {
        enabled: true,
        requireEmailVerification: true,
        sendResetPassword: emails.sendResetPassword, // Pass directly inside emailAndPassword
    },
    // Direct passthrough - no wrappers needed!
    emailVerification: {
        sendVerificationEmail: emails.sendVerificationEmail,
    },
    // Plugins works too!
    // plugins: [
    //     magicLink({ sendMagicLink: emails.sendMagicLink }),
    //     emailOTP({ sendVerificationOTP: emails.sendOTP }),
    // ],
});
```

## Themes

<details>
<summary><strong>Brutalist</strong></summary>
<br>
<img src="https://res.cloudinary.com/dzvygdpmu/image/upload/v1767222973/better-auth-emails/Screenshot_2026-01-01_at_4.11.19_AM_uzvn5r.png" alt="Brutalist Theme" width="600" />
</details>

<details>
<summary><strong>Classic</strong></summary>
<br>
<img src="https://res.cloudinary.com/dzvygdpmu/image/upload/v1767222974/better-auth-emails/Screenshot_2026-01-01_at_4.11.31_AM_zjpyuw.png" alt="Classic Theme" width="600" />
</details>

<details>
<summary><strong>Clean</strong></summary>
<br>
<img src="https://res.cloudinary.com/dzvygdpmu/image/upload/v1767222974/better-auth-emails/Screenshot_2026-01-01_at_4.11.42_AM_pfkooh.png" alt="Clean Theme" width="600" />
</details>

<details>
<summary><strong>Cyber</strong></summary>
<br>
<img src="https://res.cloudinary.com/dzvygdpmu/image/upload/v1767222974/better-auth-emails/Screenshot_2026-01-01_at_4.11.53_AM_hlunmt.png" alt="Cyber Theme" width="600" />
</details>

<details>
<summary><strong>Modern</strong></summary>
<br>
<img src="https://res.cloudinary.com/dzvygdpmu/image/upload/v1767222975/better-auth-emails/Screenshot_2026-01-01_at_4.12.18_AM_kbxhtn.png" alt="Modern Theme" width="600" />
</details>

<details>
<summary><strong>Elegant</strong></summary>
<br>
<img src="https://res.cloudinary.com/dzvygdpmu/image/upload/v1767222975/better-auth-emails/Screenshot_2026-01-01_at_4.12.04_AM_trkv01.png" alt="Elegant Theme" width="600" />
</details>

## License

MIT
