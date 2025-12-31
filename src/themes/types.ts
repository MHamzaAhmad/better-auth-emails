/**
 * Strictly typed color palette for themes
 * Replaces the loose Record<string, string> type
 */
export interface ThemeColors {
    /** Primary brand color (buttons, links) */
    primary: string;
    /** Text color on primary background */
    primaryForeground: string;
    /** Main background color */
    background: string;
    /** Main text color */
    foreground: string;
    /** Muted/secondary background */
    muted: string;
    /** Text on muted background */
    mutedForeground: string;
    /** Border color */
    border: string;
}

/**
 * Data passed to verification email template
 */
export interface VerificationEmailData {
    url: string;
    userName?: string;
    appName: string;
    expiresIn?: string;
}

/**
 * Data passed to reset password email template
 */
export interface ResetPasswordEmailData {
    url: string;
    userName?: string;
    appName: string;
    expiresIn?: string;
}

/**
 * Data passed to magic link email template
 */
export interface MagicLinkEmailData {
    url: string;
    userName?: string;
    appName: string;
    expiresIn?: string;
}

/**
 * Data passed to OTP email template
 */
export interface OtpEmailData {
    otp: string;
    type: 'sign-in' | 'email-verification' | 'forget-password';
    userName?: string;
    appName: string;
}

/**
 * Render function type for templates
 */
export type RenderFn<T> = (data: T, colors: ThemeColors) => string;

/**
 * Theme module interface
 * Each theme folder exports this interface
 */
export interface ThemeModule {
    /** Theme identifier */
    name: string;
    /** Default color palette */
    defaultColors: ThemeColors;
    /** Render verification email */
    renderVerificationEmail: RenderFn<VerificationEmailData>;
    /** Render reset password email */
    renderResetPasswordEmail: RenderFn<ResetPasswordEmailData>;
    /** Render magic link email */
    renderMagicLinkEmail: RenderFn<MagicLinkEmailData>;
    /** Render OTP email */
    renderOtpEmail: RenderFn<OtpEmailData>;
}

/**
 * Available theme types
 */
export type ThemeType = 'clean' | 'modern' | 'simple' | 'classic' | 'elegant' | 'brutalist' | 'cyber';
