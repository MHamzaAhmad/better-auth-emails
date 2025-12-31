import type { ThemeColors } from '../types';

/**
 * Minimal theme - clean, simple, professional
 * Best for corporate and professional applications
 */
export const name = 'cyber';

/**
 * Default colors for cyber theme - Terminal / Cyberpunk
 */
export const defaultColors: ThemeColors = {
    primary: '#00ff41', // Matrix Green / Neon Green terminal style
    primaryForeground: '#000000',
    background: '#0a0a0a', // Deep black
    foreground: '#e5e5e5', // Light gray/white for readability
    muted: '#171717', // Slightly lighter black
    mutedForeground: '#737373', // Dimmed text
    border: '#333333', // Visible border
};
