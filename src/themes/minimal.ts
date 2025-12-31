import type { EmailTheme } from './types';
import { defaultColors } from './colors';
import { baseThemeSettings } from './types';

/**
 * Minimal theme - clean, simple, professional
 * Best for corporate and professional applications
 */
export const minimalTheme: EmailTheme = {
    name: 'minimal',
    colors: defaultColors,
    ...baseThemeSettings,
    borderRadius: 4,
    buttonStyle: 'rounded',
    headerStyle: 'minimal',
};
