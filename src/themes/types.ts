/**
 * Strictly typed color palette for themes
 * Replaces the loose Record<string, string> type
 */
export interface ThemeColors {
    /**
     * Primary brand color.
     * Used for main actions (buttons) and key accents.
     * @example '#000000', '#6366f1'
     */
    brandColor: string;

    /**
     * Text color displayed on top of the brand color.
     * Used for button text to ensure readability.
     * @example '#ffffff'
     */
    buttonText: string;

    /**
     * General background color of the email.
     * @example '#ffffff', '#fdfbf7'
     */
    backgroundColor: string;

    /**
     * Primary text color for headings and body content.
     * @example '#1a1a1a', '#334155'
     */
    textColor: string;

    /**
     * Secondary or muted background color.
     * Used for cards, panels, or footer backgrounds.
     * @example '#f4f4f5', '#f0ede6'
     */
    secondaryBackground: string;

    /**
     * Secondary text color.
     * Used for hints, footers, and less important text.
     * @example '#71717a', '#666666'
     */
    secondaryTextColor: string;

    /**
     * Border color for dividers, inputs, and cards.
     * @example '#e4e4e7', '#dcd8d0'
     */
    borderColor: string;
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
