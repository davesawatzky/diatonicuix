export default function isArray(value: unknown, empty: boolean = true): boolean {
    return Array.isArray(value) && (empty || value.length !== 0);
}
