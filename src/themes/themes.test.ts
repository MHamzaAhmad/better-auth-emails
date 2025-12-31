import { describe, it, expect } from 'vitest';
import { getTheme, createTheme, minimalTheme, modernTheme, mergeColors } from './index';

describe('Theme System', () => {
    describe('getTheme', () => {
        it('should return minimal theme by default', () => {
            const theme = getTheme('minimal');
            expect(theme.name).toBe('minimal');
            expect(theme.colors).toEqual(minimalTheme.colors);
        });

        it('should return modern theme', () => {
            const theme = getTheme('modern');
            expect(theme.name).toBe('modern');
            expect(theme.colors).toEqual(modernTheme.colors);
        });

        it('should apply color overrides', () => {
            const overrides = { primary: '#ff0000' };
            const theme = getTheme('minimal', overrides);

            expect(theme.colors.primary).toBe('#ff0000');
            // Should preserve other colors
            expect(theme.colors.background).toBe(minimalTheme.colors.background);
        });
    });

    describe('createTheme', () => {
        it('should create a custom theme', () => {
            const custom = createTheme({
                name: 'custom'
            });

            expect(custom.name).toBe('custom');
            // Should use minimal theme defaults
            expect(custom.colors.primary).toBe(minimalTheme.colors.primary);
            expect(custom.colors.background).toBeDefined();
        });
    });

    describe('mergeColors', () => {
        it('should merge colors with defaults', () => {
            const overrides = { primary: '#fff' };
            const result = mergeColors(overrides);

            expect(result.primary).toBe('#fff');
            expect(result.background).toBeDefined(); // Should have default
        });
    });
});
