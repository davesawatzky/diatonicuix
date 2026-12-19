import type { StyleOptions } from '@diatonicuix/styled';
import type { InputGroupTokenSections } from '@diatonicuix/themes/types/inputgroup';

export * from '@diatonicuix/themes/types/inputgroup';

declare const addon: InputGroupTokenSections.Addon;
declare const css: InputGroupTokenSections.CSS;
declare const _default: {
    addon: InputGroupTokenSections.Addon;
    css: (options: StyleOptions) => string;
};

export { addon, css, _default as default };
