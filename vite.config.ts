import { defineConfig } from 'vite-plus';

const generated = ['**/build/**', '**/coverage/**', '**/dist/**', '**/node_modules/**', '**/umd/**', '**/.output/**', 'packages/themes/tokens/**', 'submodules/**'];

export default defineConfig({
    resolve: { tsconfigPaths: true },
    test: { include: ['packages/**/src/**/*.test.ts'] },
    fmt: {
        ignorePatterns: [...generated, '.vscode/**'],
        tabWidth: 4,
        printWidth: 250,
        singleQuote: true,
        trailingComma: 'none',
        sortPackageJson: false,
        overrides: [{ files: ['**/*.{yml,yaml}'], options: { tabWidth: 2 } }]
    },
    lint: {
        ignorePatterns: generated,
        plugins: ['typescript', 'vitest'],
        categories: { correctness: 'error' },
        rules: {
            'no-console': 'error',
            'no-debugger': 'error',
            'no-undef': 'error',
            'no-fallthrough': 'off',
            'no-prototype-builtins': 'error',
            'no-unsafe-optional-chaining': 'warn',
            'no-unused-expressions': 'warn',
            'no-unused-vars': 'warn',
            'no-useless-catch': 'warn',
            'no-useless-escape': 'warn',
            'typescript/no-empty-object-type': 'error',
            'typescript/no-explicit-any': 'warn'
        },
        overrides: [
            { files: ['**/*.{ts,tsx,mts,cts}'], rules: { 'no-undef': 'off' } },
            { files: ['scripts/**/*.mjs', 'packages/*/scripts/**/*.mjs'], env: { node: true } },
            { files: ['packages/headless/src/utils/index.ts', 'packages/styled/src/utils/themeUtils.ts'], rules: { 'no-console': 'warn' } }
        ]
    }
});
