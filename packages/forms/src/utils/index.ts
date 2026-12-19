import { isObject } from '@diatonicuix/utils';

export const toValues = (value: unknown, name?: string): any => {
    if (name) {
        return isObject(value) && Object.hasOwn(value, name) ? value : { [name]: value };
    }

    return value;
};
