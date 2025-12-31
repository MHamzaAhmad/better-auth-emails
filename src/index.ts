// ─── Main Plugin ─────────────────────────────────────────────────────────────
export { emails, getEmailConfig, createEmailSender } from './plugin';
export type { EmailsOptions, ResolvedEmailsConfig } from './types';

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

// ─── Templates ───────────────────────────────────────────────────────────────
export {
    renderVerificationEmail,
    renderResetPasswordEmail,
    renderWelcomeEmail,
    renderMagicLinkEmail,
    type VerificationEmailData,
    type ResetPasswordEmailData,
    type WelcomeEmailData,
    type MagicLinkEmailData,
} from './templates';
