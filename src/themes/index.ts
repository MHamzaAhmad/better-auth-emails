import type { ThemeColors } from './colors';
import { mergeColors } from './colors';
import type { EmailTheme } from './types';
import { minimalTheme } from './minimal';
import { modernTheme } from './modern';

export type { ThemeColors } from './colors';
export type { EmailTheme, ButtonStyle, HeaderStyle } from './types';
export { defaultColors, mergeColors } from './colors';
export { minimalTheme } from './minimal';
export { modernTheme } from './modern';

/**
 * Available theme presets
 */
export type ThemeType = 'minimal' | 'modern';

/**
 * Theme registry for looking up presets
 */
const themeRegistry: Record<ThemeType, EmailTheme> = {
    minimal: minimalTheme,
    modern: modernTheme,
};

/**
 * Get a theme preset with optional color overrides
 * @param type - Theme preset name
 * @param colorOverrides - Optional partial color overrides
 * @returns Complete EmailTheme with merged colors
 */
export function getTheme(
    type: ThemeType,
    colorOverrides?: Partial<ThemeColors>
): EmailTheme {
    const baseTheme = themeRegistry[type];

    if (!colorOverrides) {
        return baseTheme;
    }

    return {
        ...baseTheme,
        colors: mergeColors({ ...baseTheme.colors, ...colorOverrides }),
    };
}

/**
 * Create a fully custom theme
 * @param config - Partial theme config, missing values use minimal theme defaults
 * @returns Complete EmailTheme
 */
export function createTheme(config: Partial<EmailTheme>): EmailTheme {
    return {
        ...minimalTheme,
        ...config,
        colors: mergeColors(config.colors),
    };
}
