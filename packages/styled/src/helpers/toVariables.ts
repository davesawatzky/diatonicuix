import { isObject, matchRegex, toKebabCase } from '@diatonicuix/utils/object';
import Theme from '../config/index';
import { getRule, getVariableName, getVariableValue, setProperty, toNormalizeVariable, toValue } from '../utils/index';

export interface toVariableOptions {
    prefix?: string;
    selector?: string;
    excludedKeyRegex?: RegExp;
}

export interface toVariableOutput {
    value: string[];
    tokens: string[];
    declarations: string;
    css: string;
}

export default function (theme: unknown, options: toVariableOptions = {}): toVariableOutput {
    const VARIABLE = Theme.defaults.variable;
    const { prefix = VARIABLE.prefix, selector = VARIABLE.selector, excludedKeyRegex = VARIABLE.excludedKeyRegex } = options;

    const tokens: string[] = [];
    const variables: string[] = [];

    const stack: { node: unknown; path: string }[] = [{ node: theme, path: prefix }];

    while (stack.length) {
        const { node: value, path } = stack.pop()!;
        const node = value as Record<string, unknown>;

        for (const key in node) {
            const raw = node[key];
            const val: unknown = toValue(raw);

            const skipNormalize = matchRegex(key, excludedKeyRegex);
            const variablePath = skipNormalize ? toNormalizeVariable(path) : toNormalizeVariable(path, toKebabCase(key));

            if (isObject(val)) {
                stack.push({ node: val, path: variablePath });
            } else {
                const varName = getVariableName(variablePath);
                const varValue = getVariableValue(val, variablePath, prefix, [excludedKeyRegex]);

                setProperty(variables, varName, varValue);

                let token = variablePath;

                if (prefix && token.startsWith(prefix + '-')) {
                    token = token.slice(prefix.length + 1);
                }

                tokens.push(token.replace(/-/g, '.'));
            }
        }
    }

    const declarations = variables.join('');

    return {
        value: variables,
        tokens,
        declarations,
        css: getRule(selector, declarations)
    };
}
