import { toValues } from '@diatonicuix/forms/utils';
import { isNotEmpty } from '@diatonicuix/utils';
import type { ResolverOptions, ResolverResult } from '..';

interface ZodSchema {
    parse(input: unknown, options?: unknown): unknown;
    parseAsync(input: unknown, options?: unknown): Promise<unknown>;
}

export const zodResolver =
    <T extends ZodSchema>(schema: T, schemaOptions?: Parameters<T['parse']>[1], resolverOptions?: ResolverOptions) =>
    async ({ values, name }: any): Promise<ResolverResult<T>> => {
        const { sync = false, raw = false } = resolverOptions || {};

        try {
            const result = await schema[sync ? 'parse' : 'parseAsync'](values, schemaOptions);

            return {
                values: toValues(raw ? values : result, name),
                errors: {}
            };
        } catch (e: any) {
            if (Array.isArray(e?.issues || e?.errors)) {
                return {
                    values: toValues(raw ? values : undefined, name),
                    errors: (e.issues || e.errors).reduce((acc: Record<string, any[]>, error: any) => {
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
