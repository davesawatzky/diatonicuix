export default function setCSSProperty(element?: HTMLElement, property?: string, value: unknown = null, priority?: string): void {
    property && element?.style?.setProperty(property, value as string | null, priority);
}
