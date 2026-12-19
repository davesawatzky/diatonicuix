export default function addStyle(element: HTMLElement, style: string | object): void {
    if (element) {
        if (typeof style === 'string') {
            element.style.cssText = style;
        } else {
            const declaration = element.style as CSSStyleDeclaration & Record<string, unknown>;

            Object.entries(style || {}).forEach(([key, value]) => (declaration[key] = value));
        }
    }
}
