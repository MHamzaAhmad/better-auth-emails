import type { ThemeColors } from './colors';

/**
 * Button styling options
 */
export type ButtonStyle = 'rounded' | 'pill' | 'square';

/**
 * Header layout options
 */
export type HeaderStyle = 'centered' | 'left' | 'minimal';

/**
 * Complete email theme configuration
 */
export interface EmailTheme {
    /** Theme identifier */
    name: string;
    /** Color palette */
    colors: ThemeColors;
    /** Email container width in pixels */
    containerWidth: number;
    /** Border radius for cards/buttons */
    borderRadius: number;
    /** Font family stack */
    fontFamily: string;
    /** Button appearance style */
    buttonStyle: ButtonStyle;
    /** Header layout style */
    headerStyle: HeaderStyle;
    /** Padding inside sections */
    sectionPadding: number;
}

/**
 * Base theme settings shared across all themes
 */
export const baseThemeSettings = {
    containerWidth: 600,
    fontFamily:
        "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif",
    sectionPadding: 24,
} as const;
