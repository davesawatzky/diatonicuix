import { toValues } from '@diatonicuix/forms/utils';
import { isNotEmpty } from '@diatonicuix/utils';
import type { ResolverInput, ResolverOptions, ResolverResult } from '..';

type ZodIssue = { path: PropertyKey[] };

interface ZodSchema {
    parse(input: unknown, options?: unknown): unknown;
    parseAsync(input: unknown, options?: unknown): Promise<unknown>;
}

export const zodResolver =
    <T extends ZodSchema>(schema: T, schemaOptions?: Parameters<T['parse']>[1], resolverOptions?: ResolverOptions) =>
    async (input: unknown): Promise<ResolverResult<T>> => {
        const { values, name } = input as ResolverInput;
        const { sync = false, raw = false } = resolverOptions || {};

        try {
            const result = await schema[sync ? 'parse' : 'parseAsync'](values, schemaOptions);

            return {
                values: toValues(raw ? values : result, name),
                errors: {}
            };
        } catch (e) {
            const error = e as { issues?: ZodIssue[]; errors?: ZodIssue[] } | null;
            const issues = error?.issues || error?.errors;

            if (Array.isArray(issues)) {
                return {
                    values: toValues(raw ? values : undefined, name),
                    errors: issues.reduce<Record<string, ZodIssue[]>>((acc, error) => {
                        const pathKey = isNotEmpty(error.path) ? error.path.join('.') : name;

                        if (pathKey) {
                            acc[pathKey] ||= [];
                            acc[pathKey].push(error);
                        }

                        return acc;
                    }, {})
                };
            }

            throw e;
        }
    };
