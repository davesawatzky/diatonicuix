import { describe, expect, test } from 'vite-plus/test';
import { z as z3 } from 'zod/v3';
import { z as z4 } from 'zod/v4';
import { zodResolver } from './index';

describe('zodResolver', () => {
    test('resolves Zod 4 input and groups nested validation issues by field', async () => {
        const schema = z4.object({ user: z4.object({ age: z4.coerce.number().min(18) }) });
        const resolve = zodResolver(schema, { reportInput: true });

        await expect(resolve({ values: { user: { age: '20' } } })).resolves.toEqual({ values: { user: { age: 20 } }, errors: {} });
        await expect(resolve({ values: { user: { age: '17' } } })).resolves.toEqual({
            values: undefined,
            errors: { 'user.age': [expect.objectContaining({ code: 'too_small', path: ['user', 'age'] })] }
        });
    });

    test('continues to accept Zod 3 schemas and parse options', async () => {
        const resolve = zodResolver(z3.number(), { path: ['legacy'] }, { sync: true, raw: true });

        await expect(resolve({ values: 'invalid' })).resolves.toEqual({
            values: 'invalid',
            errors: { legacy: [expect.objectContaining({ code: 'invalid_type' })] }
        });
    });
});
