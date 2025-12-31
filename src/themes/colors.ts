/**
 * Central color variables for email themes
 * These can be customized per-user to match their brand
 */
export interface ThemeColors {
    // Brand colors
    /** Primary brand color (buttons, links) */
    primary: string;
    /** Text color on primary background */
    primaryForeground: string;

    // Background colors
    /** Main background color */
    background: string;
    /** Main text color */
    foreground: string;
    /** Muted/secondary background */
    muted: string;
    /** Text on muted background */
    mutedForeground: string;

    // UI colors
    /** Border color */
    border: string;
    /** Accent/highlight color */
    accent: string;
    /** Text on accent background */
    accentForeground: string;

    // Status colors
    /** Success state color */
    success: string;
    /** Warning state color */
    warning: string;
    /** Error state color */
    error: string;
}

/**
 * Default color palette - a clean, professional indigo theme
 */
export const defaultColors: ThemeColors = {
    primary: '#6366f1',
    primaryForeground: '#ffffff',
    background: '#ffffff',
    foreground: '#0f172a',
    muted: '#f1f5f9',
    mutedForeground: '#64748b',
    border: '#e2e8f0',
    accent: '#f1f5f9',
    accentForeground: '#0f172a',
    success: '#22c55e',
    warning: '#f59e0b',
    error: '#ef4444',
};

/**
 * Merge user color overrides with defaults
 */
export function mergeColors(overrides?: Partial<ThemeColors>): ThemeColors {
    if (!overrides) return { ...defaultColors };
    return { ...defaultColors, ...overrides };
}
