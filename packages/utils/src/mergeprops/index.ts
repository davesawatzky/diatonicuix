import { cn } from '../classnames';
import { isFunction } from '../object';

function _mergeProps({ skipUndefined = false }, ...props: unknown[]): object | undefined {
    return props.reduce<Record<string, unknown>>((merged, input = {}) => {
        const ps = input as Record<string, unknown>;

        for (const key in ps) {
            const value = ps[key];

            if (skipUndefined && value === undefined) continue;

            if (key === 'style') {
                merged['style'] = { ...(merged['style'] as object), ...(value as object) };
            } else if (key === 'class' || key === 'className') {
                merged[key] = cn(merged[key], ps[key]);
            } else if (isFunction(value)) {
                const fn = merged[key];

                merged[key] = fn
                    ? (...args: unknown[]) => {
                          (fn as (...args: unknown[]) => unknown)(...args);
                          value(...args);
                      }
                    : value;
            } else {
                merged[key] = value;
            }
        }

        return merged;
    }, {});
}

export function mergeProps(...props: unknown[]): object | undefined {
    return _mergeProps({ skipUndefined: false }, ...props);
}

export function mergeDefaultProps(...props: unknown[]): object | undefined {
    return _mergeProps({ skipUndefined: true }, ...props);
}
