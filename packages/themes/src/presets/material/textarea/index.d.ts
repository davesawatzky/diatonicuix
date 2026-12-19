import type { StyleOptions } from '@diatonicuix/styled';
import type { TextareaTokenSections } from '@diatonicuix/themes/types/textarea';

export * from '@diatonicuix/themes/types/textarea';

declare const root: TextareaTokenSections.Root;
declare const css: TextareaTokenSections.CSS;
declare const _default: {
    root: TextareaTokenSections.Root;
    css: (options: StyleOptions) => string;
};

export { css, _default as default, root };
