import isEmpty from './isEmpty';

export default function isNotEmpty(value: unknown): boolean {
    return !isEmpty(value);
}
