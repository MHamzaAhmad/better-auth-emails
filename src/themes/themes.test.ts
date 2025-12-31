import { describe, expect, it } from 'vitest';
import { getTheme, loadTheme } from './index';

describe('Themes', () => {
    it('should load clean theme by default', () => {
        const theme = getTheme('clean');
        expect(theme).toBeDefined();
        expect(theme.name).toBe('clean');
    });

    it('should load all themes correctly', () => {
        const themes = ['clean', 'modern', 'simple', 'classic', 'elegant', 'brutalist', 'cyber'] as const;
        themes.forEach((type) => {
            const theme = getTheme(type);
            expect(theme).toBeDefined();
            expect(theme.name).toBe(type);
        });
    });

    it('should async load themes', async () => {
        const theme = await loadTheme('clean');
        expect(theme).toBeDefined();
        expect(theme.name).toBe('clean');
    });

    it('should async load all themes', async () => {
        const themes = ['clean', 'modern', 'simple', 'classic', 'elegant', 'brutalist', 'cyber'] as const;
        for (const type of themes) {
            const theme = await loadTheme(type);
            expect(theme).toBeDefined();
            expect(theme.name).toBe(type);
        }
    });

    it('should throw error for unknown theme', async () => {
        // @ts-ignore
        await expect(loadTheme('unknown')).rejects.toThrow('Unknown theme: unknown');
    });
});
