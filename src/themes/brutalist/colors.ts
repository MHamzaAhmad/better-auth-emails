import type { ThemeColors } from '../types';

/**
 * Minimal theme - clean, simple, professional
 * Best for corporate and professional applications
 */
export const name = 'brutalist';

/**
 * Default colors for brutalist theme - Neo-brutalism
 */
export const defaultColors: ThemeColors = {
    primary: '#000000', // Black buttons
    primaryForeground: '#ffffff',
    background: '#ffffff', // Or maybe a soft pastel yellow/pink if we wanted, but white is safer base
    foreground: '#000000',
    muted: '#f0f0f0',
    mutedForeground: '#333333',
    border: '#000000', // Black borders
};
