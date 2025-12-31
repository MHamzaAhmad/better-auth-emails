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

import minimalTheme from './minimal/index';
import modernTheme from './modern/index';

/**
 * Async theme loader (RSC/Next.js compatible)
 * Only loads the selected theme, keeping bundle size small
 */
export async function loadTheme(type: ThemeType): Promise<ThemeModule> {
    switch (type) {
        case 'minimal':
            return (await import('./minimal/index')).default;
        case 'modern':
            return (await import('./modern/index')).default;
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
        minimal: minimalTheme,
        modern: modernTheme,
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
