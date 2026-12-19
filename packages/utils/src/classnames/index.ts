export function cn(...args: unknown[]): string | undefined {
    if (args) {
        let classes: (string | number)[] = [];

        for (let i = 0; i < args.length; i++) {
            const className = args[i];

            if (!className) {
                continue;
            }

            if (typeof className === 'string' || typeof className === 'number') {
                classes.push(className);
            } else if (typeof className === 'object') {
                const _classes = Array.isArray(className) ? [cn(...className)] : Object.entries(className).map(([key, value]) => (value ? key : undefined));

                classes = _classes.length ? classes.concat(_classes.filter((c): c is string => !!c)) : classes;
            }
        }

        return classes.join(' ').trim();
    }

    return undefined;
}

/**
 * @deprecated Use `cn` instead.
 * @param args
 * @returns
 */
export function classNames(...args: unknown[]): string | undefined {
    return cn(...args);
}
