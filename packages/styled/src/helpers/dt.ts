import { isEmpty, matchRegex } from '@diatonicuix/utils/object';
import Theme from '../config/index';
import { EXPR_REGEX, getVariableValue } from '../utils/index';

export const $dt = (tokenPath: string): { name: string; variable: string; value: unknown } => {
    const theme = Theme.getTheme();

    const variable = dtwt(theme, tokenPath, undefined, 'variable');
    const name = variable?.match(/--[\w-]+/g)?.[0];
    const value = dtwt(theme, tokenPath, undefined, 'value');

    return {
        name,
        variable,
        value
    };
};

export const dt = (...args: Parameters<typeof dtwt> extends [unknown, ...infer Rest] ? Rest : never) => {
    return dtwt(Theme.getTheme(), ...args);
};

export const dtwt = (theme: unknown = {}, tokenPath: string, fallback?: string, type?: string) => {
    if (tokenPath) {
        const { variable: VARIABLE, options: OPTIONS } = Theme.defaults || {};
        type TokenOptions = { prefix?: string; transform?: string };
        const options: TokenOptions = (theme as { options?: TokenOptions } | undefined)?.options || OPTIONS || {};
        const { prefix, transform } = options;
        const token = matchRegex(tokenPath, EXPR_REGEX) ? tokenPath : `{${tokenPath}}`;
        const isStrictTransform = type === 'value' || (isEmpty(type) && transform === 'strict'); // @todo - TRANSFORM: strict | lenient(default)

        return isStrictTransform ? Theme.getTokenValue(tokenPath) : getVariableValue(token, undefined, prefix, [VARIABLE.excludedKeyRegex], fallback);
    }

    return '';
};
