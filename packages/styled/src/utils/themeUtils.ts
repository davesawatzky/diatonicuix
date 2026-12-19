import { isEmpty, isNotEmpty, isObject, matchRegex, minifyCSS, resolve } from '@diatonicuix/utils/object';
import { dt, toVariables } from '../helpers/index';
import type { toVariableOutput } from '../helpers/toVariables';
import { CALC_REGEX, EXPR_REGEX, getRule, toTokenKey, VAR_REGEX } from './sharedUtils';

interface LayerOptions {
    name?: string | ((context: { name: string; type?: string }) => string);
    order?: unknown;
}

interface ThemeOptions {
    prefix?: string;
    transform?: string;
    darkModeSelector?: string | string[] | boolean;
    cssLayer?: boolean | LayerOptions;
}

interface ThemeDefaults {
    options: { darkModeSelector: string | string[] };
    variable: { excludedKeyRegex: RegExp };
}

type ThemeSetters = { layerNames(name: string): void };
type PresetSection = Record<string, unknown> & { colorScheme?: Record<string, unknown> };
type PresetBranch = PresetSection & { extend?: PresetSection; css?: unknown };
type ThemePreset = PresetBranch & { primitive?: unknown; semantic?: PresetSection; components?: Record<string, PresetBranch>; directives?: Record<string, PresetBranch> };

interface StyleInput {
    name?: string;
    params?: unknown;
    set?: ThemeSetters;
    defaults: ThemeDefaults;
}

interface ThemeStyleInput extends StyleInput {
    theme?: { preset?: ThemePreset; options?: ThemeOptions };
    props?: object;
}

interface PresetStyleInput extends StyleInput {
    preset?: PresetBranch;
    options?: ThemeOptions;
    selector?: string;
}

type ColorScheme = 'light' | 'dark' | 'none';
type TokenValue = string | readonly unknown[];
interface TokenPathMap {
    name?: string;
    binding?: TokenPathMap;
    light?: TokenPathMap;
    dark?: TokenPathMap;
    none?: TokenPathMap;
}
type ComputedToken = { colorScheme: string; path: string; paths: TokenPathMap; value: TokenValue | undefined };
interface TokenPath {
    path: string;
    value: TokenValue;
    scheme: ColorScheme;
    computed(colorScheme: string, tokenPathMap?: TokenPathMap, stack?: string[]): ComputedToken;
    tokens: TokenMap;
}
interface TokenEntry {
    paths: TokenPath[];
    computed(colorScheme?: string, tokenPathMap?: TokenPathMap, stack?: string[]): ComputedToken | ComputedToken[];
}
type TokenMap = Record<string, TokenEntry>;

export default {
    regex: {
        rules: {
            class: {
                pattern: /^\.([a-zA-Z][\w-]*)$/,
                resolve(value: string) {
                    return { type: 'class', selector: value, matched: this.pattern.test(value.trim()) };
                }
            },
            attr: {
                pattern: /^\[(.*)\]$/,
                resolve(value: string) {
                    return { type: 'attr', selector: `:root${value},:host${value}`, matched: this.pattern.test(value.trim()) };
                }
            },
            media: {
                pattern: /^@media (.*)$/,
                resolve(value: string) {
                    return { type: 'media', selector: value, matched: this.pattern.test(value.trim()) };
                }
            },
            system: {
                pattern: /^system$/,
                resolve(value: string) {
                    return { type: 'system', selector: '@media (prefers-color-scheme: dark)', matched: this.pattern.test(value.trim()) };
                }
            },
            custom: {
                resolve(value: string) {
                    return { type: 'custom', selector: value, matched: true };
                }
            }
        },
        resolve(input: unknown) {
            const value = input as string | string[];
            const rules = Object.keys(this.rules)
                .filter((k) => k !== 'custom')
                .map((r) => this.rules[r as keyof typeof this.rules]);

            return [value].flat().map((v) => rules.map((r) => r.resolve(v)).find((rr) => rr.matched) ?? this.rules.custom.resolve(v));
        }
    },
    _toVariables(theme: unknown, options: unknown) {
        return toVariables(theme, { prefix: (options as ThemeOptions | undefined)?.prefix });
    },
    getCommon(input: unknown) {
        const { name = '', theme = {}, set, defaults } = input as ThemeStyleInput;
        const { preset, options } = theme;
        let primitive_css, semantic_css, semantic_tokens, global_css, global_tokens, style;
        let primitive_tokens: any;

        // @todo - check if options is not empty
        if (isNotEmpty(preset) && options!.transform !== 'strict') {
            const { primitive, semantic, extend } = preset!;
            const { colorScheme, ...sRest } = semantic || {};
            const { colorScheme: eColorScheme, ...eRest } = extend || {};
            const { dark, ...csRest } = colorScheme || {};
            const { dark: eDark, ...ecsRest } = eColorScheme || {};
            const prim_var: Partial<toVariableOutput> = isNotEmpty(primitive) ? this._toVariables({ primitive }, options) : {};
            const sRest_var: Partial<toVariableOutput> = isNotEmpty(sRest) ? this._toVariables({ semantic: sRest }, options) : {};
            const csRest_var: Partial<toVariableOutput> = isNotEmpty(csRest) ? this._toVariables({ light: csRest }, options) : {};
            const csDark_var: Partial<toVariableOutput> = isNotEmpty(dark) ? this._toVariables({ dark }, options) : {};
            const eRest_var: Partial<toVariableOutput> = isNotEmpty(eRest) ? this._toVariables({ semantic: eRest }, options) : {};
            const ecsRest_var: Partial<toVariableOutput> = isNotEmpty(ecsRest) ? this._toVariables({ light: ecsRest }, options) : {};
            const ecsDark_var: Partial<toVariableOutput> = isNotEmpty(eDark) ? this._toVariables({ dark: eDark }, options) : {};

            const [prim_css, prim_tokens] = [prim_var.declarations ?? '', prim_var.tokens];
            const [sRest_css, sRest_tokens] = [sRest_var.declarations ?? '', sRest_var.tokens || []];
            const [csRest_css, csRest_tokens] = [csRest_var.declarations ?? '', csRest_var.tokens || []];
            const [csDark_css, csDark_tokens] = [csDark_var.declarations ?? '', csDark_var.tokens || []];
            const [eRest_css, eRest_tokens] = [eRest_var.declarations ?? '', eRest_var.tokens || []];
            const [ecsRest_css, ecsRest_tokens] = [ecsRest_var.declarations ?? '', ecsRest_var.tokens || []];
            const [ecsDark_css, ecsDark_tokens] = [ecsDark_var.declarations ?? '', ecsDark_var.tokens || []];

            primitive_css = this.transformCSS(name, prim_css, 'light', 'variable', options, set, defaults);
            primitive_tokens = prim_tokens;

            const semantic_light_css = this.transformCSS(name, `${sRest_css}${csRest_css}`, 'light', 'variable', options, set, defaults);
            const semantic_dark_css = this.transformCSS(name, `${csDark_css}`, 'dark', 'variable', options, set, defaults);

            semantic_css = `${semantic_light_css}${semantic_dark_css}`;
            semantic_tokens = [...new Set([...sRest_tokens, ...csRest_tokens, ...csDark_tokens])];

            const global_light_css = this.transformCSS(name, `${eRest_css}${ecsRest_css}color-scheme:light`, 'light', 'variable', options, set, defaults);
            const global_dark_css = this.transformCSS(name, `${ecsDark_css}color-scheme:dark`, 'dark', 'variable', options, set, defaults);

            global_css = `${global_light_css}${global_dark_css}`;
            global_tokens = [...new Set([...eRest_tokens, ...ecsRest_tokens, ...ecsDark_tokens])];

            style = resolve(preset!.css, { dt }) as string;
        }

        return {
            primitive: {
                css: primitive_css,
                tokens: primitive_tokens
            },
            semantic: {
                css: semantic_css,
                tokens: semantic_tokens
            },
            global: {
                css: global_css,
                tokens: global_tokens
            },
            style
        };
    },
    getPreset(input: unknown) {
        const { name = '', preset = {}, options, set, defaults, selector } = input as PresetStyleInput;
        let p_css, p_tokens, p_style;

        if (isNotEmpty(preset) && options!.transform !== 'strict') {
            const _name = name.replace('-directive', '');
            const { colorScheme, extend, css, ...vRest } = preset;
            const { colorScheme: eColorScheme, ...evRest } = extend || {};
            const { dark, ...csRest } = colorScheme || {};
            const { dark: ecsDark, ...ecsRest } = eColorScheme || {};
            const vRest_var: Partial<toVariableOutput> = isNotEmpty(vRest) ? this._toVariables({ [_name]: { ...vRest, ...evRest } }, options) : {};
            const csRest_var: Partial<toVariableOutput> = isNotEmpty(csRest) ? this._toVariables({ [_name]: { ...csRest, ...ecsRest } }, options) : {};
            const csDark_var: Partial<toVariableOutput> = isNotEmpty(dark) ? this._toVariables({ [_name]: { ...(dark as object), ...(ecsDark as object) } }, options) : {};

            const [vRest_css, vRest_tokens] = [vRest_var.declarations ?? '', vRest_var.tokens || []];
            const [csRest_css, csRest_tokens] = [csRest_var.declarations ?? '', csRest_var.tokens || []];
            const [csDark_css, csDark_tokens] = [csDark_var.declarations ?? '', csDark_var.tokens || []];

            const light_variable_css = this.transformCSS(_name, `${vRest_css}${csRest_css}`, 'light', 'variable', options, set, defaults, selector);
            const dark_variable_css = this.transformCSS(_name, csDark_css, 'dark', 'variable', options, set, defaults, selector);

            p_css = `${light_variable_css}${dark_variable_css}`;
            p_tokens = [...new Set([...vRest_tokens, ...csRest_tokens, ...csDark_tokens])];

            p_style = resolve(css, { dt }) as string;
        }

        return {
            css: p_css,
            tokens: p_tokens,
            style: p_style
        };
    },
    getPresetC(input: unknown) {
        const { name = '', theme = {}, params, set, defaults } = input as ThemeStyleInput;
        const { preset, options } = theme;
        const cPreset = preset?.components?.[name];

        return this.getPreset({ name, preset: cPreset, options, params, set, defaults });
    },
    // @deprecated - use getPresetC instead
    getPresetD(input: unknown) {
        const { name = '', theme = {}, params, set, defaults } = input as ThemeStyleInput;
        const dName = name.replace('-directive', '');
        const { preset, options } = theme;
        const dPreset = preset?.components?.[dName] || preset?.directives?.[dName];

        return this.getPreset({ name: dName, preset: dPreset, options, params, set, defaults });
    },
    applyDarkColorScheme(input: unknown) {
        const options = input as ThemeOptions;

        return !(options.darkModeSelector === 'none' || options.darkModeSelector === false);
    },
    getColorSchemeOption(input: unknown, defaultOptions: unknown) {
        const options = input as ThemeOptions;
        const defaults = defaultOptions as ThemeDefaults;

        return this.applyDarkColorScheme(options) ? this.regex.resolve(options.darkModeSelector === true ? defaults.options.darkModeSelector : (options.darkModeSelector ?? defaults.options.darkModeSelector)) : [];
    },
    getLayerOrder(name: string, options: unknown = {}, params: unknown, defaults: unknown) {
        const { cssLayer } = options as { cssLayer?: LayerOptions };

        if (cssLayer) {
            const order = resolve(cssLayer.order || cssLayer.name || 'primeui', params);

            return `@layer ${order}`;
        }

        return '';
    },
    getCommonStyleSheet(input: unknown) {
        const { name = '', theme = {}, params, props = {}, set, defaults } = input as ThemeStyleInput;
        const common = this.getCommon({ name, theme, params, set, defaults });
        const _props = Object.entries(props)
            .map(([k, v]) => `${k}="${v}"`)
            .join(' ');

        return Object.entries(common || {})
            .reduce<string[]>((acc, [key, value]) => {
                if (isObject(value) && Object.hasOwn(value, 'css')) {
                    const _css = minifyCSS((value as { css?: string }).css);
                    const id = `${key}-variables`;

                    acc.push(`<style type="text/css" data-primevue-style-id="${id}" ${_props}>${_css}</style>`); // @todo data-primevue -> data-primeui check in primevue usestyle
                }

                return acc;
            }, [])
            .join('');
    },
    getStyleSheet(input: unknown) {
        const { name = '', theme = {}, params, props = {}, set, defaults } = input as ThemeStyleInput;
        const options = { name, theme, params, set, defaults };
        const preset_css = (name.includes('-directive') ? this.getPresetD(options) : this.getPresetC(options))?.css;
        const _props = Object.entries(props)
            .map(([k, v]) => `${k}="${v}"`)
            .join(' ');

        return preset_css ? `<style type="text/css" data-primevue-style-id="${name}-variables" ${_props}>${minifyCSS(preset_css)}</style>` : ''; // @todo check
    },
    createTokens(obj: unknown = {}, defaults: unknown, parentKey: string = '', parentPath: string = '', initialTokens: unknown = {}): any {
        const tokens = initialTokens as TokenMap;
        const computedFn = function (this: TokenPath, colorScheme: string, tokenPathMap: TokenPathMap = {}, stack: string[] = []): ComputedToken {
            if (stack.includes(this.path)) {
                console.warn(`Circular reference detected at ${this.path}`);

                return {
                    colorScheme,
                    path: this.path,
                    paths: tokenPathMap,
                    value: undefined
                };
            }

            stack.push(this.path);
            tokenPathMap['name'] = this.path;
            tokenPathMap['binding'] ||= {};

            let computedValue = this.value;

            if (typeof this.value === 'string' && EXPR_REGEX.test(this.value)) {
                const val = this.value.trim();
                const _val = val.replace(EXPR_REGEX, (v) => {
                    const refPath = v.slice(1, -1);
                    const refToken = this.tokens[refPath];

                    if (!refToken) {
                        console.warn(`Token not found for path: ${refPath}`);

                        return `__UNRESOLVED__`;
                    }

                    const computed = refToken.computed(colorScheme, tokenPathMap, stack);

                    if (Array.isArray(computed) && computed.length === 2) {
                        return `light-dark(${computed[0].value},${computed[1].value})`;
                    } else {
                        return ((computed as ComputedToken)?.value ?? `__UNRESOLVED__`) as string;
                    }
                });

                computedValue = CALC_REGEX.test(_val.replace(VAR_REGEX, '0')) ? `calc(${_val})` : _val;
            }

            if (isEmpty(tokenPathMap['binding'])) {
                delete tokenPathMap['binding'];
            }

            stack.pop();

            return {
                colorScheme,
                path: this.path,
                paths: tokenPathMap,
                value: computedValue.includes('__UNRESOLVED__') ? undefined : computedValue
            };
        };

        const traverse = (obj: object, parentKey: string, parentPath: string) => {
            const entries: [string, unknown][] = Object.entries(obj);

            entries.forEach(([key, value]) => {
                const currentKey = matchRegex(key, (defaults as ThemeDefaults).variable.excludedKeyRegex) ? parentKey : parentKey ? `${parentKey}.${toTokenKey(key)}` : toTokenKey(key);

                const currentPath = parentPath ? `${parentPath}.${key}` : key;

                if (isObject(value)) {
                    traverse(value, currentKey, currentPath);
                } else {
                    if (!tokens[currentKey]) {
                        tokens[currentKey] = {
                            paths: [],
                            computed: (colorScheme, tokenPathMap = {}, stack = []) => {
                                if (tokens[currentKey].paths.length === 1) {
                                    return tokens[currentKey].paths[0].computed(tokens[currentKey].paths[0].scheme, tokenPathMap['binding'], stack);
                                } else if (colorScheme && colorScheme !== 'none') {
                                    for (let i = 0; i < tokens[currentKey].paths.length; i++) {
                                        const p = tokens[currentKey].paths[i];

                                        if (p.scheme === colorScheme) {
                                            return p.computed(colorScheme, tokenPathMap['binding'], stack);
                                        }
                                    }
                                }

                                return tokens[currentKey].paths.map((p) => p.computed(p.scheme, tokenPathMap[p.scheme], stack));
                            }
                        };
                    }

                    tokens[currentKey].paths.push({
                        path: currentPath,
                        value: value as TokenValue,
                        scheme: currentPath.includes('colorScheme.light') ? 'light' : currentPath.includes('colorScheme.dark') ? 'dark' : 'none',
                        computed: computedFn,
                        tokens
                    });
                }
            });
        };

        traverse(obj as object, parentKey, parentPath);

        return tokens;
    },
    getTokenValue(input: unknown, path: string, defaults: unknown): any {
        const tokens = input as TokenMap;
        const normalizePath = (str: string) => {
            const strArr = str.split('.');

            return strArr.filter((s) => !matchRegex(s.toLowerCase(), (defaults as ThemeDefaults).variable.excludedKeyRegex)).join('.');
        };

        const token = normalizePath(path);
        const colorScheme = path.includes('colorScheme.light') ? 'light' : path.includes('colorScheme.dark') ? 'dark' : undefined;
        const computedValues = [tokens[token]?.computed(colorScheme)].flat().filter((computed): computed is ComputedToken => !!computed);

        return computedValues.length === 1
            ? computedValues[0].value
            : computedValues.reduce<Record<string, Omit<ComputedToken, 'colorScheme'>> | undefined>((acc = {}, computed) => {
                  const { colorScheme: cs, ...rest } = computed;

                  acc[cs] = rest;

                  return acc;
              }, undefined);
    },
    getSelectorRule(selector1: unknown, selector2: unknown, type: string, css: string) {
        const selector = selector1 as string;

        return type === 'class' || type === 'attr' ? getRule(isNotEmpty(selector2) ? `${selector}${selector2},${selector} ${selector2}` : selector, css) : getRule(selector, getRule((selector2 ?? ':root,:host') as string, css));
    },
    transformCSS(name: string, css: string, mode?: string, type?: string, options: unknown = {}, set?: unknown, defaults?: unknown, selector?: string) {
        if (isNotEmpty(css)) {
            const { cssLayer } = options as ThemeOptions;

            if (type !== 'style') {
                const colorSchemeOption = this.getColorSchemeOption(options, defaults);

                css =
                    mode === 'dark'
                        ? colorSchemeOption.reduce((acc, { type, selector: _selector }) => {
                              if (isNotEmpty(_selector)) {
                                  acc += _selector.includes('[CSS]') ? _selector.replace('[CSS]', css) : this.getSelectorRule(_selector, selector, type, css);
                              }

                              return acc;
                          }, '')
                        : getRule(selector ?? ':root,:host', css);
            }

            if (cssLayer) {
                const layerOptions: { name?: string; order: string } = {
                    name: 'primeui',
                    order: 'primeui'
                };

                isObject(cssLayer) && (layerOptions.name = resolve(cssLayer.name, { name, type }));

                if (isNotEmpty(layerOptions.name)) {
                    css = getRule(`@layer ${layerOptions.name}`, css);
                    (set as ThemeSetters | undefined)?.layerNames(layerOptions.name!);
                }
            }

            return css;
        }

        return '';
    }
};
