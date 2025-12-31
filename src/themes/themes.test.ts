import { describe, expect, it } from 'vitest';
import { loadTheme } from './index';

describe('Themes', () => {
    it('should load clean theme by default', async () => {
        const theme = await loadTheme('clean');
        expect(theme).toBeDefined();
        expect(theme.name).toBe('clean');
    });

    it('should load all themes correctly', async () => {
        const themes = ['clean', 'modern', 'simple', 'classic', 'elegant', 'brutalist', 'cyber'] as const;
        for (const type of themes) {
            const theme = await loadTheme(type);
            expect(theme).toBeDefined();
            expect(theme.name).toBe(type);
        }
    });

    it('should cache loaded themes', async () => {
        const theme1 = await loadTheme('modern');
        const theme2 = await loadTheme('modern');
        expect(theme1).toBe(theme2); // Same reference
    });

    it('should throw error for unknown theme', async () => {
        // @ts-ignore
        await expect(loadTheme('unknown')).rejects.toThrow('Unknown theme: unknown');
    });
});

