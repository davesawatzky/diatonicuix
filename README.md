# DiatonicUIX

DiatonicUIX is a modular UI library toolkit for forms, themes, styles, motion, localization, and headless components.

## Packages

- `@diatonicuix/forms`
- `@diatonicuix/headless`
- `@diatonicuix/locale`
- `@diatonicuix/mcp`
- `@diatonicuix/motion`
- `@diatonicuix/styled`
- `@diatonicuix/styles`
- `@diatonicuix/themes`
- `@diatonicuix/utils`

## Development

Use Node.js 24 LTS (24.11 or newer) and the pnpm version pinned in `package.json`.
Vite+ is installed locally; no global `vp` installation is required.

```sh
pnpm install --frozen-lockfile
pnpm run build
pnpm --filter playground run build
pnpm test
pnpm run type:check
pnpm run lint
pnpm run format:check
```

`pnpm run build` packages the libraries with Vite+ (`vp pack`). The playground uses
`vp build`; launch its development server with `pnpm run playground:dev`.
Both output ES2022. Tests run on Vitest, linting uses Oxlint, and
`pnpm run format` applies Oxfmt to source files.

Published packages support Node.js 18 and later, except `@diatonicuix/mcp`,
which requires Node.js 20 or later. These are runtime requirements, not
the Node.js 24 requirement for contributing to the workspace.
