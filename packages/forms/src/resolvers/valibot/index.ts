import { toValues } from '@diatonicuix/forms/utils';
import { isNotEmpty } from '@diatonicuix/utils';
import { getDotPath, safeParse, safeParseAsync, type BaseIssue, type BaseSchema, type BaseSchemaAsync, type Config } from 'valibot';
import type { ResolverInput, ResolverOptions, ResolverResult } from '..';

type Issue = BaseIssue<unknown>;

export const valibotResolver =
    <T>(schema: unknown, schemaOptions?: unknown, resolverOptions?: ResolverOptions) =>
    async (input: unknown): Promise<ResolverResult<T>> => {
        const { values, name } = input as ResolverInput;
        const { sync = false, raw = false } = resolverOptions || {};
        const config = { abortPipeEarly: false, ...(schemaOptions as Config<Issue>) };
        const result = sync ? safeParse(schema as BaseSchema<unknown, unknown, Issue>, values, config) : await safeParseAsync(schema as BaseSchemaAsync<unknown, unknown, Issue>, values, config);

        if (result.success) {
            return {
                values: toValues(raw ? values : result.output, name),
                errors: {}
            };
        }

        return {
            values: toValues(raw ? values : undefined, name),
            errors: result.issues?.reduce<Record<string, Issue[]>>((acc, error) => {
                const path = getDotPath(error);
                const pathKey = isNotEmpty(path) ? path : name;

                if (pathKey) {
                    acc[pathKey] ||= [];
                    acc[pathKey].push(error);
                }

                return acc;
            }, {})
        };
    };
