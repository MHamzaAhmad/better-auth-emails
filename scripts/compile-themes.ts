/**
 * Theme Compiler
 *
 * Compiles React Email templates to static HTML at build time.
 * This keeps React Email as a devDependency only - zero runtime dependency.
 *
 * Process:
 * 1. Load React Email components from themes/[theme]/source/*.tsx
 * 2. Render to HTML using @react-email/render
 * 3. Minify HTML using html-minifier-terser
 * 4. Generate TypeScript template files in themes/[theme]/templates/*.ts
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { render } from '@react-email/render';
import { minify } from 'html-minifier-terser';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const THEMES_DIR = path.join(ROOT, 'src', 'themes');

/**
 * Template types and their data interfaces
 */
const TEMPLATES = [
    'verification',
    'reset-password',
    'magic-link',
    'otp',
] as const;

type TemplateName = (typeof TEMPLATES)[number];

/**
 * Pascal case converter
 */
function toPascalCase(str: string): string {
    return str
        .split('-')
        .map((s) => s.charAt(0).toUpperCase() + s.slice(1))
        .join('');
}

/**
 * Get data interface name for a template
 */
function getDataInterface(name: TemplateName): string {
    return `${toPascalCase(name)}EmailData`;
}

/**
 * Minification options for HTML
 */
const minifyOptions = {
    collapseWhitespace: true,
    removeComments: true,
    removeRedundantAttributes: true,
    removeEmptyAttributes: true,
    minifyCSS: false, // Disabled: placeholders like {{brandColor}} break CSS parser
    minifyJS: true,
};

/**
 * Generate TypeScript template file content
 */
function generateTemplateFile(
    name: TemplateName,
    html: string
): string {
    const pascalName = toPascalCase(name);
    const dataInterface = getDataInterface(name);

    // Escape backticks and ${} in HTML for template literal
    const escapedHtml = html
        .replace(/\\/g, '\\\\')
        .replace(/`/g, '\\`')
        .replace(/\${/g, '\\${');

    return `import type { ThemeColors, ${dataInterface} } from '../../types';

/**
 * Pre-compiled ${pascalName} email template
 * Generated from React Email source - DO NOT EDIT
 */
export function render${pascalName}Email(
    data: ${dataInterface},
    colors: ThemeColors
): string {
    return interpolate(TEMPLATE, {
        ...data,
        ...colors,
        year: String(new Date().getFullYear()),
    });
}

const TEMPLATE = \`${escapedHtml}\`;

function interpolate(
    template: string,
    vars: Record<string, string | undefined>
): string {
    return template.replace(/\\{\\{(\\w+)\\}\\}/g, (_, key) => vars[key] ?? '');
}
`;
}

/**
 * Generate theme index.ts that exports ThemeModule
 */
function generateThemeIndex(themeName: string): string {
    return `import type { ThemeModule } from '../types';
import { name, defaultColors } from './colors';
import { renderVerificationEmail } from './templates/verification';
import { renderResetPasswordEmail } from './templates/reset-password';
import { renderMagicLinkEmail } from './templates/magic-link';
import { renderOtpEmail } from './templates/otp';

/**
 * ${toPascalCase(themeName)} theme module
 */
const theme: ThemeModule = {
    name,
    defaultColors,
    renderVerificationEmail,
    renderResetPasswordEmail,
    renderMagicLinkEmail,
    renderOtpEmail,
};

export default theme;
`;
}

/**
 * Compile a single theme
 */
async function compileTheme(themeName: string): Promise<void> {
    const themeDir = path.join(THEMES_DIR, themeName);
    const sourceDir = path.join(themeDir, 'source');
    const templatesDir = path.join(themeDir, 'templates');

    // Check if source directory exists
    if (!fs.existsSync(sourceDir)) {
        console.log(`  ⏭️  Skipping ${themeName} (no source directory)`);
        return;
    }

    console.log(`\n📦 Compiling theme: ${themeName}`);

    // Ensure templates directory exists
    fs.mkdirSync(templatesDir, { recursive: true });

    // Compile each template
    for (const templateName of TEMPLATES) {
        const sourcePath = path.join(sourceDir, `${templateName}.tsx`);

        if (!fs.existsSync(sourcePath)) {
            console.log(`  ⏭️  Skipping ${templateName} (not found)`);
            continue;
        }

        console.log(`  📧 Compiling ${templateName}...`);

        try {
            // Dynamic import the React Email component
            const module = await import(sourcePath);
            const Component = module.default;

            // Render to HTML with placeholder values
            // These will be replaced at runtime with actual values
            const html = await render(Component({
                url: '{{url}}',
                userName: '{{userName}}',
                appName: '{{appName}}',
                expiresIn: '{{expiresIn}}',
                otp: '{{otp}}',
                type: 'email-verification',
                // Colors as placeholders
                brandColor: '{{brandColor}}',
                buttonText: '{{buttonText}}',
                backgroundColor: '{{backgroundColor}}',
                textColor: '{{textColor}}',
                secondaryBackground: '{{secondaryBackground}}',
                secondaryTextColor: '{{secondaryTextColor}}',
                borderColor: '{{borderColor}}',
            }));

            // Minify HTML
            const minifiedHtml = await minify(html, minifyOptions);

            // Generate TypeScript file
            const tsContent = generateTemplateFile(
                templateName,
                minifiedHtml
            );

            // Write to templates directory
            const outputPath = path.join(templatesDir, `${templateName}.ts`);
            fs.writeFileSync(outputPath, tsContent);

            const originalSize = html.length;
            const minifiedSize = minifiedHtml.length;
            const savings = ((1 - minifiedSize / originalSize) * 100).toFixed(1);
            console.log(`    ✅ ${templateName}.ts (${savings}% smaller)`);
        } catch (error) {
            console.error(`  ❌ Error compiling ${templateName}:`, error);
            throw error;
        }
    }

    // Generate theme index.ts
    const indexContent = generateThemeIndex(themeName);
    fs.writeFileSync(path.join(themeDir, 'index.ts'), indexContent);
    console.log(`  📄 Generated index.ts`);
}

/**
 * Discover and compile all themes
 */
async function compileAllThemes(): Promise<void> {
    console.log('🎨 Compiling React Email themes...\n');

    // Find all theme directories
    const entries = fs.readdirSync(THEMES_DIR, { withFileTypes: true });
    const themeDirs = entries
        .filter((e) => e.isDirectory())
        .map((e) => e.name)
        .filter((name) => !name.startsWith('.'));

    for (const themeName of themeDirs) {
        await compileTheme(themeName);
    }

    console.log('\n✅ All themes compiled successfully!\n');
}

// Run
compileAllThemes().catch((error) => {
    console.error('❌ Compilation failed:', error);
    process.exit(1);
});
