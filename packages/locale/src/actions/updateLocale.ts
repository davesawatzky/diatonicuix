import { $l } from '../helpers';

export default function updateLocale(lang: string, locale: object = {}) {
    return $l().update(lang, locale);
}
