import { globSync } from 'node:fs';
import type { PackUserConfig } from 'vite-plus/pack';

const production = process.env.NODE_ENV !== 'development';

export const libraryPack = {
    entry: 'src/index.ts',
    format: 'esm',
    platform: 'neutral',
    target: 'es2022',
    fixedExtension: true,
    dts: true,
    deps: { neverBundle: [/^@diatonicuix\//] },
    minify: production,
    sourcemap: production,
    clean: production
} satisfies PackUserConfig;

export function sourceEntries(stripPrefix = '') {
    const prefix = `src/${stripPrefix ? `${stripPrefix}/` : ''}`;

    return Object.fromEntries(
        globSync('src/**/index.ts')
            .sort()
            .map((file) => {
                const path = file.replaceAll('\\', '/');
                return [path.slice(path.startsWith(prefix) ? prefix.length : 4, -3), path];
            })
    );
}

export function browserPack(entry: Record<string, string>, outDir: string, globalName: string, globals?: Record<string, string>): PackUserConfig {
    return {
        entry,
        format: 'iife',
        platform: 'browser',
        target: 'es2022',
        outDir,
        globalName,
        dts: false,
        minify: true,
        clean: false,
        watch: false,
        outputOptions: { entryFileNames: '[name].js', extend: true, globals }
    };
}
