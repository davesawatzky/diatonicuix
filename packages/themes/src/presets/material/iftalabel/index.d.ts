import type { IftaLabelTokenSections } from '@diatonicuix/themes/types/iftalabel';

export * from '@diatonicuix/themes/types/iftalabel';

declare const root: IftaLabelTokenSections.Root;
declare const input: IftaLabelTokenSections.Input;
declare const css: IftaLabelTokenSections.CSS;
declare const _default: {
    root: IftaLabelTokenSections.Root;
    input: IftaLabelTokenSections.Input;
    css: string;
};

export { css, _default as default, input, root };
