// ─── Main API ────────────────────────────────────────────────────────────────
export { createEmails } from './plugin';
export type { EmailsConfig, Emails } from './plugin';

// ─── Providers ───────────────────────────────────────────────────────────────
export {
    createProvider,
    ResendProvider,
    type EmailProvider,
    type EmailMessage,
    type SendResult,
    type ProviderType,
    type ProviderConfig,
} from './providers';

// ─── Themes ──────────────────────────────────────────────────────────────────
export {
    getTheme,
    loadTheme,
    mergeColors,
    type ThemeType,
    type ThemeColors,
    type ThemeModule,
    type VerificationEmailData,
    type ResetPasswordEmailData,
    type MagicLinkEmailData,
    type OtpEmailData,
} from './themes';
