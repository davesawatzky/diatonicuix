import { toValues } from '@diatonicuix/forms/utils';
import { isNotEmpty } from '@diatonicuix/utils';
import type { AnySchema, ValidationErrorItem, ValidationOptions } from 'joi';
import type { ResolverInput, ResolverOptions, ResolverResult } from '..';

export const joiResolver =
    <T>(schema: unknown, schemaOptions?: unknown, resolverOptions?: ResolverOptions) =>
    async (input: unknown): Promise<ResolverResult<T>> => {
        const { values, name } = input as ResolverInput;
        const { sync = false, raw = false } = resolverOptions || {};
        const validator = schema as Pick<AnySchema, 'validate' | 'validateAsync'>;

        try {
            const result: unknown = await validator[sync ? 'validate' : 'validateAsync'](values, { abortEarly: false, ...(schemaOptions as ValidationOptions) });

            return {
                values: toValues(raw ? values : result, name),
                errors: {}
            };
        } catch (e) {
            const details: ValidationErrorItem[] | undefined = (e as { details?: ValidationErrorItem[] } | null)?.details;

            if (details) {
                return {
                    values: toValues(raw ? values : undefined, name),
                    errors: details.reduce<Record<string, ValidationErrorItem[]>>((acc, error) => {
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
