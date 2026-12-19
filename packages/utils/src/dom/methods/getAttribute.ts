import isElement from './isElement';

export default function getAttribute(element: Element, name: string): any {
    if (isElement(element)) {
        const value = element.getAttribute(name);

        const number = value === null ? 0 : +value;

        if (!Number.isNaN(number)) {
            return number;
        }

        if (value === 'true' || value === 'false') {
            return value === 'true';
        }

        return value;
    }

    return undefined;
}
