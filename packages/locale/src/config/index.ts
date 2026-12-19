import { mergeKeys } from '@diatonicuix/utils/object';
import LocaleService from '../service';
import type { LocaleInstance, LocaleOptions } from '../types';

export default {
    _lang: 'en' as string,
    _fallbackLang: undefined as string | undefined,
    _locales: new Map<string, Record<string, unknown>>(),
    init({ lang, fallbackLang, locales }: LocaleOptions): LocaleInstance {
        this._lang = lang || 'en';
        this._fallbackLang = fallbackLang || this._lang;
        this._locales = new Map(Object.entries(locales || {}));

        return this;
    },
    use(lang?: string): void {
        this._lang = lang || this.lang;

        LocaleService.emit('locale:change', {
            lang,
            locale: this.locale
        });
    },
    add(lang: string, locale: object = {}): LocaleInstance {
        this._locales.set(lang, mergeKeys(this._locales.get(this._fallbackLang!) ?? {}, locale as Record<string, unknown>));

        return this;
    },
    update(lang: string, locale: object = {}): LocaleInstance {
        const existing = this._locales.get(lang);

        existing !== undefined ? this._locales.set(lang, mergeKeys(existing, locale as Record<string, unknown>)) : this.add(lang, locale);

        return this;
    },
    get(lang?: string): Record<string, unknown> | undefined {
        return this._locales.get(lang || this.lang);
    },
    get lang(): string {
        return this._lang;
    },
    get locale(): Record<string, unknown> | undefined {
        return this._locales.get(this.lang);
    }
} as LocaleInstance & { _lang: string; _fallbackLang: string | undefined; _locales: Map<string, Record<string, any>> };
