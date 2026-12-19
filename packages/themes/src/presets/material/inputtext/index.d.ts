import type { StyleOptions } from '@diatonicuix/styled';
import type { InputTextTokenSections } from '@diatonicuix/themes/types/inputtext';

export * from '@diatonicuix/themes/types/inputtext';

declare const root: InputTextTokenSections.Root;
declare const css: InputTextTokenSections.CSS;
declare const _default: {
    root: InputTextTokenSections.Root;
    css: (options: StyleOptions) => string;
};

export { css, _default as default, root };
