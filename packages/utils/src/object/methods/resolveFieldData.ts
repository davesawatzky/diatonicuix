import isFunction from './isFunction';
import isNotEmpty from './isNotEmpty';

export default function resolveFieldData(data: unknown, field: unknown): any {
    if (!data || !field) {
        // short circuit if there is nothing to resolve
        return null;
    }

    try {
        const value = (data as Record<PropertyKey, unknown>)[field as PropertyKey];

        if (isNotEmpty(value)) return value;
    } catch {
        // Performance optimization: https://github.com/primefaces/primereact/issues/4797
        // do nothing and continue to other methods to resolve field data
    }

    if (Object.keys(data).length) {
        if (isFunction(field)) {
            return field(data);
        }

        const path = field as string;
        if (path.indexOf('.') === -1) {
            return (data as Record<string, unknown>)[path];
        } else {
            const fields = path.split('.');
            let value: unknown = data;

            for (let i = 0, len = fields.length; i < len; ++i) {
                if (value == null) {
                    return null;
                }

                value = (value as Record<string, unknown>)[fields[i]];
            }

            return value;
        }
    }

    return null;
}
