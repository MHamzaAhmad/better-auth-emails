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
    createTheme,
    minimalTheme,
    modernTheme,
    defaultColors,
    mergeColors,
    type ThemeType,
    type ThemeColors,
    type EmailTheme,
    type ButtonStyle,
    type HeaderStyle,
} from './themes';

// ─── Templates (for advanced usage) ──────────────────────────────────────────
export {
    renderVerificationEmail,
    renderResetPasswordEmail,
    renderWelcomeEmail,
    renderMagicLinkEmail,
    renderOtpEmail,
    type VerificationEmailData,
    type ResetPasswordEmailData,
    type WelcomeEmailData,
    type MagicLinkEmailData,
    type OtpEmailData,
} from './templates';
