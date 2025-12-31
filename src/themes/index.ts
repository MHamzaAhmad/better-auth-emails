export type {
    ThemeColors,
    ThemeModule,
    ThemeType,
    VerificationEmailData,
    ResetPasswordEmailData,
    MagicLinkEmailData,
    OtpEmailData,
} from './types';

import type { ThemeColors, ThemeModule, ThemeType } from './types';

import cleanTheme from './clean/index';
import modernTheme from './modern/index';
import simpleTheme from './simple/index';
import classicTheme from './classic/index';
import elegantTheme from './elegant/index';
import brutalistTheme from './brutalist/index';
import cyberTheme from './cyber/index';

/**
 * Async theme loader (RSC/Next.js compatible)
 * Only loads the selected theme, keeping bundle size small
 */
export async function loadTheme(type: ThemeType): Promise<ThemeModule> {
    switch (type) {
        case 'clean':
            return (await import('./clean/index')).default;
        case 'modern':
            return (await import('./modern/index')).default;
        case 'simple':
            return (await import('./simple/index')).default;
        case 'classic':
            return (await import('./classic/index')).default;
        case 'elegant':
            return (await import('./elegant/index')).default;
        case 'brutalist':
            return (await import('./brutalist/index')).default;
        case 'cyber':
            return (await import('./cyber/index')).default;
        default:
            throw new Error(`Unknown theme: ${type}`);
    }
}

/**
 * Sync theme getter
 * Note: This imports all themes, use loadTheme() for better tree-shaking
 */
export function getTheme(type: ThemeType): ThemeModule {
    const themes: Record<ThemeType, ThemeModule> = {
        clean: cleanTheme,
        modern: modernTheme,
        simple: simpleTheme,
        classic: classicTheme,
        elegant: elegantTheme,
        brutalist: brutalistTheme,
        cyber: cyberTheme,
    };
    return themes[type];
}

/**
 * Merge user color overrides with theme defaults
 */
export function mergeColors(
    defaults: ThemeColors,
    overrides?: Partial<ThemeColors>
): ThemeColors {
    if (!overrides) return { ...defaults };
    return { ...defaults, ...overrides };
}
