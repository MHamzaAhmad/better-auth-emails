import type { EmailTheme } from './types';
import type { ThemeColors } from './colors';
import { baseThemeSettings } from './types';

/**
 * Modern theme colors - bolder, more vibrant
 */
const modernColors: ThemeColors = {
    primary: '#8b5cf6', // Vibrant purple
    primaryForeground: '#ffffff',
    background: '#fafafa',
    foreground: '#18181b',
    muted: '#f4f4f5',
    mutedForeground: '#71717a',
    border: '#e4e4e7',
    accent: '#fef3c7',
    accentForeground: '#92400e',
    success: '#10b981',
    warning: '#f59e0b',
    error: '#ef4444',
};

/**
 * Modern theme - bold, colorful, contemporary
 * Best for consumer apps and startups
 */
export const modernTheme: EmailTheme = {
    name: 'modern',
    colors: modernColors,
    ...baseThemeSettings,
    borderRadius: 12,
    buttonStyle: 'pill',
    headerStyle: 'centered',
};
