/**
 * Template data for string interpolation
 */
export type TemplateData = Record<string, string | undefined>;

/**
 * Re-export all template types
 */
export type { VerificationEmailData } from './verification';
export type { ResetPasswordEmailData } from './reset-password';
export type { WelcomeEmailData } from './welcome';
export type { MagicLinkEmailData } from './magic-link';
