import { toValues } from '@diatonicuix/forms/utils';
import { isNotEmpty } from '@diatonicuix/utils';
import type { Failure, Struct } from 'superstruct';
import type { ResolverInput, ResolverOptions, ResolverResult } from '..';

export const superStructResolver =
    <T>(schema: Struct<T>, schemaOptions?: unknown, resolverOptions?: ResolverOptions) =>
    async (input: unknown): Promise<ResolverResult<T>> => {
        const { values, name } = input as ResolverInput;
        const { raw = false } = resolverOptions || {};
        const [errors, data] = schema.validate(values, schemaOptions as Parameters<Struct<T>['validate']>[1]);

        if (errors) {
            return {
                values: toValues(undefined, name),
                errors: errors.failures().reduce<Record<string, Failure[]>>((acc, error) => {
                    const pathKey = isNotEmpty(error.path) ? error.path.join('.') : name;

                    if (pathKey) {
                        acc[pathKey] ||= [];
                        acc[pathKey].push(error);
                    }

                    return acc;
                }, {})
            };
        }

        return {
            values: toValues(raw ? values : data, name),
            errors: {}
        };
    };
