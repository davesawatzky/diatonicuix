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

The optional `ng:setup`, `vue:setup`, and `react:setup` scripts expect local
framework checkouts in `submodules/diatonicng`, `submodules/diatonicvue`, and
`submodules/diatonicreact`, respectively. The corresponding `*:dev` scripts
use those same checkouts. Library builds and the playground do not need them.

The root `tsconfig.json` owns library source and declaration checking. Keep
library configs at the workspace root so TypeScript does not resolve them
through dependency symlinks in `node_modules`.

New TypeScript code should use concrete types, generics, or `unknown` with
narrowing rather than `any`. `pnpm run lint` caps total warnings at the current
baseline. The remaining explicit `any` warnings are compatibility exceptions for
dynamic public contracts: field and attribute lookups, array generic defaults,
locale dictionaries, form resolver results, theme and token APIs, and headless
component and logger types.

Headless consumers can opt into stricter listbox types with
`createListbox<Option, Value>(options)`. Calls without explicit type arguments
retain the original types.

Published packages support Node.js 18 and later, except `@diatonicuix/mcp`,
which requires Node.js 20 or later. These are runtime requirements, not
the Node.js 24 requirement for contributing to the workspace.
