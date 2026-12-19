import { $l } from '../helpers';

export default function useLocale(lang: string): void {
    return $l().use(lang);
}
