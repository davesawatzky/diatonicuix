import { toValues } from '@diatonicuix/forms/utils';
import { isNotEmpty } from '@diatonicuix/utils';
import type { AnyObjectSchema, ValidateOptions, ValidationError } from 'yup';
import type { ResolverInput, ResolverOptions, ResolverResult } from '..';

export const yupResolver =
    <T>(schema: AnyObjectSchema, schemaOptions?: ValidateOptions<unknown>, resolverOptions?: ResolverOptions) =>
    async (input: unknown): Promise<ResolverResult<T>> => {
        const { values, name } = input as ResolverInput;
        const { sync = false, raw = false } = resolverOptions || {};

        try {
            const result: unknown = await schema[sync ? 'validateSync' : 'validate'](values, { abortEarly: false, ...schemaOptions });

            return {
                values: toValues(raw ? values : result, name),
                errors: {}
            };
        } catch (e) {
            const inner = (e as Partial<ValidationError> | null)?.inner;

            if (inner) {
                return {
                    values: toValues(raw ? values : undefined, name),
                    errors: inner.reduce<Record<string, ValidationError[]>>((acc, error) => {
                        const pathKey = isNotEmpty(error.path) ? error.path : name;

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
