import { defineConfig } from 'tsup';

export default defineConfig({
    entry: ['src/index.ts'],
    format: ['cjs', 'esm'],
    dts: true,
    splitting: true, // Enable code splitting for dynamic imports
    sourcemap: false,
    clean: true,
    treeshake: true,
    minify: true,
    external: ['better-auth', 'resend'],
});

