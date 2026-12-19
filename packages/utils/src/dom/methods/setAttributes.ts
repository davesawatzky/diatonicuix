import isElement from './isElement';

type AttributedElement = HTMLElement & { $attrs?: Record<string, unknown> };
type StyleRule = 'class' | 'style';

export default function setAttributes(element: HTMLElement, attributes: object = {}): void {
    if (isElement(element)) {
        const attributedElement: AttributedElement = element;
        const computedStyles = (rule: StyleRule, value: unknown): unknown[] => {
            const styles = attributedElement.$attrs?.[rule] ? [attributedElement.$attrs[rule]] : [];

            return [value].flat().reduce<unknown[]>((cv, v) => {
                if (v !== null && v !== undefined) {
                    const type = typeof v;

                    if (type === 'string' || type === 'number') {
                        cv.push(v);
                    } else if (type === 'object') {
                        const _cv = Array.isArray(v) ? computedStyles(rule, v) : Object.entries(v).map(([_k, _v]) => (rule === 'style' && (!!_v || _v === 0) ? `${_k.replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase()}:${_v}` : _v ? _k : undefined));

                        cv = _cv.length ? cv.concat(_cv.filter((c) => !!c)) : cv;
                    }
                }

                return cv;
            }, styles);
        };

        const entries: [string, unknown][] = Object.entries(attributes);

        entries.forEach(([key, value]) => {
            if (value !== undefined && value !== null) {
                const matchedEvent = key.match(/^on(.+)/);

                if (matchedEvent) {
                    element.addEventListener(matchedEvent[1].toLowerCase(), value as EventListenerOrEventListenerObject);
                } else if (key === 'p-bind' || key === 'pBind') {
                    setAttributes(element, value as object);
                } else {
                    value = key === 'class' ? [...new Set(computedStyles('class', value))].join(' ').trim() : key === 'style' ? computedStyles('style', value).join(';').trim() : value;
                    (attributedElement.$attrs ||= {})[key] = value;
                    element.setAttribute(key, value as string);
                }
            }
        });
    }
}
