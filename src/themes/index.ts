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

// Theme cache for sync access after initial load
const themeCache = new Map<ThemeType, ThemeModule>();

/**
 * Async theme loader (RSC/Next.js compatible)
 * Only loads the selected theme, keeping bundle size small
 */
export async function loadTheme(type: ThemeType): Promise<ThemeModule> {
    // Check cache first
    const cached = themeCache.get(type);
    if (cached) return cached;

    let theme: ThemeModule;
    switch (type) {
        case 'clean':
            theme = (await import('./clean/index')).default;
            break;
        case 'modern':
            theme = (await import('./modern/index')).default;
            break;
        case 'simple':
            theme = (await import('./simple/index')).default;
            break;
        case 'classic':
            theme = (await import('./classic/index')).default;
            break;
        case 'elegant':
            theme = (await import('./elegant/index')).default;
            break;
        case 'brutalist':
            theme = (await import('./brutalist/index')).default;
            break;
        case 'cyber':
            theme = (await import('./cyber/index')).default;
            break;
        default:
            throw new Error(`Unknown theme: ${type}`);
    }

    themeCache.set(type, theme);
    return theme;
}

/**
 * @deprecated Use loadTheme() instead for better tree-shaking.
 * Sync theme getter - requires theme to be pre-loaded via loadTheme()
 * Throws if theme hasn't been loaded yet.
 */
export function getTheme(type: ThemeType): ThemeModule {
    const cached = themeCache.get(type);
    if (!cached) {
        throw new Error(
            `Theme "${type}" not loaded. Call await loadTheme("${type}") first, or use loadTheme() directly.`
        );
    }
    return cached;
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
