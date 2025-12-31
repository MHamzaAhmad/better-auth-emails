/**
 * MJML Template Compiler
 *
 * This script compiles MJML templates to HTML at build time,
 * generating type-safe TypeScript template functions.
 *
 * The generated templates use simple string interpolation,
 * making them framework-agnostic and extremely fast at runtime.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import mjml2html from 'mjml';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const MJML_DIR = path.join(ROOT, 'mjml');
const OUTPUT_DIR = path.join(ROOT, 'src', 'templates');

/**
 * Template definitions with their variable types
 */
const TEMPLATES = {
    verification: {
        variables: ['url', 'userName', 'appName', 'expiresIn'] as const,
        defaults: { userName: 'there', expiresIn: '24 hours' },
    },
    'reset-password': {
        variables: ['url', 'userName', 'appName', 'expiresIn'] as const,
        defaults: { userName: 'there', expiresIn: '1 hour' },
    },
    welcome: {
        variables: ['userName', 'appName', 'ctaUrl', 'ctaText'] as const,
        defaults: { userName: 'there', ctaText: 'Get Started', ctaUrl: '' },
    },
    'magic-link': {
        variables: ['url', 'userName', 'appName', 'expiresIn'] as const,
        defaults: { userName: 'there', expiresIn: '15 minutes' },
    },
    otp: {
        variables: ['otp', 'type', 'userName', 'appName'] as const,
        defaults: { userName: 'there', type: 'email-verification' },
    },
} as const;

/**
 * Read and compile base layout
 */
function compileBaseLayout(): string {
    const mjmlPath = path.join(MJML_DIR, 'base-layout.mjml');
    const mjmlContent = fs.readFileSync(mjmlPath, 'utf-8');
    const result = mjml2html(mjmlContent, { validationLevel: 'soft', minify: true });

    if (result.errors.length > 0) {
        console.warn('Base layout warnings:', result.errors);
    }

    return result.html;
}

/**
 * Compile a content template and merge with base layout
 */
function compileTemplate(name: string): string {
    const contentPath = path.join(MJML_DIR, `${name}.mjml`);
    const contentMjml = fs.readFileSync(contentPath, 'utf-8');

    // Read base layout and inject content
    const basePath = path.join(MJML_DIR, 'base-layout.mjml');
    let baseMjml = fs.readFileSync(basePath, 'utf-8');
    baseMjml = baseMjml.replace('{{content}}', contentMjml);

    const result = mjml2html(baseMjml, { validationLevel: 'soft', minify: true });

    if (result.errors.length > 0) {
        console.warn(`${name} template warnings:`, result.errors);
    }

    // Aggressive post-minification
    let html = result.html;
    // Remove all newlines and extra spaces between tags
    html = html.replace(/>\s+</g, '><');
    // Remove spaces around = in attributes
    html = html.replace(/\s*=\s*/g, '=');
    // Collapse multiple spaces to one
    html = html.replace(/\s{2,}/g, ' ');
    // Trim
    html = html.trim();

    return html;
}

/**
 * Generate TypeScript template function
 */
function generateTemplateFunction(name: string, html: string): string {
    const config = TEMPLATES[name as keyof typeof TEMPLATES];
    const pascalName = name
        .split('-')
        .map((s) => s.charAt(0).toUpperCase() + s.slice(1))
        .join('');

    // Escape backticks and ${} in HTML
    const escapedHtml = html
        .replace(/\\/g, '\\\\')
        .replace(/`/g, '\\`')
        .replace(/\$\{/g, '\\${');

    // Build interface
    const interfaceProps = config.variables
        .map((v) => {
            const isOptional = v in config.defaults;
            return `  /** ${v} */\n  ${v}${isOptional ? '?' : ''}: string;`;
        })
        .join('\n');

    // Build template function
    const defaultsStr = Object.entries(config.defaults)
        .map(([k, v]) => `    ${k}: data.${k} ?? '${v}',`)
        .join('\n');

    return `import type { EmailTheme } from '../themes';
import type { TemplateData } from './types';

export interface ${pascalName}EmailData {
${interfaceProps}
}

/**
 * Pre-compiled ${pascalName.replace(/([A-Z])/g, ' $1').trim()} email template
 */
export function render${pascalName}Email(
  data: ${pascalName}EmailData,
  theme: EmailTheme
): string {
  const vars: TemplateData = {
    ...data,
${defaultsStr}
    // Theme variables
    ...theme.colors,
    containerWidth: String(theme.containerWidth),
    sectionPadding: String(theme.sectionPadding),
    buttonRadius: theme.buttonStyle === 'pill' ? '50px' : theme.buttonStyle === 'square' ? '0' : \`\${theme.borderRadius}px\`,
    headerAlign: theme.headerStyle === 'centered' ? 'center' : 'left',
    year: String(new Date().getFullYear()),
  };

  return interpolate(TEMPLATE, vars);
}

const TEMPLATE = \`${escapedHtml}\`;

function interpolate(template: string, vars: TemplateData): string {
  return template.replace(/\\{\\{(\\w+)\\}\\}/g, (_, key) => vars[key] ?? '');
}
`;
}

/**
 * Generate shared types
 */
function generateTypes(): string {
    return `/**
 * Template data for string interpolation
 */
export type TemplateData = Record<string, string | undefined>;

/**
 * Re-export all template types
 */
export type { VerificationEmailData } from './verification';
export type { ResetPasswordEmailData } from './reset-password';
export type { WelcomeEmailData } from './welcome';
export type { MagicLinkEmailData } from './magic-link';
`;
}

/**
 * Generate index barrel export
 */
function generateIndex(): string {
    return `export {
  renderVerificationEmail,
  type VerificationEmailData,
} from './verification';

export {
  renderResetPasswordEmail,
  type ResetPasswordEmailData,
} from './reset-password';

export {
  renderWelcomeEmail,
  type WelcomeEmailData,
} from './welcome';

export {
  renderMagicLinkEmail,
  type MagicLinkEmailData,
} from './magic-link';

export {
  renderOtpEmail,
  type OtpEmailData,
} from './otp';

export type { TemplateData } from './types';
`;
}

// Main execution
console.log('🔨 Compiling MJML templates...\n');

// Ensure output directory exists
fs.mkdirSync(OUTPUT_DIR, { recursive: true });

// Compile each template
for (const name of Object.keys(TEMPLATES)) {
    console.log(`  📧 Compiling ${name}...`);
    const html = compileTemplate(name);
    const tsCode = generateTemplateFunction(name, html);
    const outputPath = path.join(OUTPUT_DIR, `${name}.ts`);
    fs.writeFileSync(outputPath, tsCode);
}

// Generate types file
fs.writeFileSync(path.join(OUTPUT_DIR, 'types.ts'), generateTypes());

// Generate index
fs.writeFileSync(path.join(OUTPUT_DIR, 'index.ts'), generateIndex());

console.log('\n✅ Templates compiled successfully!\n');
