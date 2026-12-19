import { $l } from '../helpers';

export default function defineLocale(lang: string, locale: object = {}) {
    return $l().define(lang, locale);
}
