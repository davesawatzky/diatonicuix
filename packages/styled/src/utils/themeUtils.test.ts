import { expect, test } from 'vite-plus/test';
import { Theme, ThemeUtils } from '../index';

test('uses the same Diatonic layer for the layer order and default style rules', () => {
    expect(ThemeUtils.getLayerOrder('button', { cssLayer: true }, {}, Theme.defaults)).toBe('@layer diatonicui');
    expect(ThemeUtils.transformCSS('button', '.button{color:red}', undefined, 'style', { cssLayer: true })).toBe('@layer diatonicui{.button{color:red}}');
});

test('marks common and component variable stylesheets with Diatonic IDs', () => {
    const input = {
        theme: {
            preset: {
                primitive: { accent: 'red' },
                components: { button: { color: 'red' } }
            },
            options: Theme.defaults.options
        },
        defaults: Theme.defaults,
        props: { nonce: 'theme-nonce' }
    };

    expect(ThemeUtils.getCommonStyleSheet(input)).toContain('data-diatonicvue-style-id="primitive-variables" nonce="theme-nonce"');
    expect(ThemeUtils.getStyleSheet({ ...input, name: 'button' })).toContain('data-diatonicvue-style-id="button-variables" nonce="theme-nonce"');
});
