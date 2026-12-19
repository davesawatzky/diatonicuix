import { mergeKeys } from '@diatonicuix/utils/object';
import Theme from '../config/index';

type Preset = Record<string, unknown> & { semantic?: { primary?: unknown; colorScheme?: { light?: object; dark?: object } } };

export const $t = (theme: unknown = {}) => {
    let { preset: _preset, options: _options } = theme as { preset?: Preset; options?: object };

    return {
        preset(value: unknown) {
            const preset = value as Preset;

            _preset = _preset ? mergeKeys(_preset, preset) : preset;

            return this;
        },
        options(value: unknown) {
            _options = _options ? { ..._options, ...(value as object) } : (value as object);

            return this;
        },
        // features
        primaryPalette(primary: unknown) {
            const semantic = _preset?.semantic;

            _preset = { ..._preset, semantic: { ...semantic, primary } };

            return this;
        },
        surfacePalette(surface: unknown) {
            const semantic = _preset?.semantic;
            const lightSurface = surface && Object.hasOwn(surface, 'light') ? (surface as { light: unknown }).light : surface;
            const darkSurface = surface && Object.hasOwn(surface, 'dark') ? (surface as { dark: unknown }).dark : surface;
            const newColorScheme = {
                colorScheme: {
                    light: { ...semantic?.colorScheme?.light, ...(!!lightSurface && { surface: lightSurface }) },
                    dark: { ...semantic?.colorScheme?.dark, ...(!!darkSurface && { surface: darkSurface }) }
                }
            };

            _preset = { ..._preset, semantic: { ...semantic, ...newColorScheme } };

            return this;
        },
        // actions
        define({ useDefaultPreset = false, useDefaultOptions = false } = {}) {
            return {
                preset: useDefaultPreset ? Theme.getPreset() : _preset,
                options: useDefaultOptions ? Theme.getOptions() : _options
            };
        },
        update({ mergePresets = true, mergeOptions = true } = {}) {
            const newTheme = {
                preset: mergePresets ? mergeKeys(Theme.getPreset(), _preset!) : _preset,
                options: mergeOptions ? { ...Theme.getOptions(), ..._options } : _options
            };

            Theme.setTheme(newTheme);

            return newTheme;
        },
        use(options: unknown) {
            const newTheme = this.define(options as Parameters<typeof this.define>[0]);

            Theme.setTheme(newTheme);

            return newTheme;
        }
    };
};
