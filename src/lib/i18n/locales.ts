// The landing page and the support page are translated; the docs and the 404 page stay in English.
export const SITE_URL = 'https://unisic.app';

export const LOCALES = [
	{ code: 'en', name: 'English', og: 'en_US' },
	{ code: 'de', name: 'Deutsch', og: 'de_DE' },
	{ code: 'es', name: 'Español', og: 'es_ES' },
	{ code: 'fr', name: 'Français', og: 'fr_FR' },
	{ code: 'it', name: 'Italiano', og: 'it_IT' },
	{ code: 'nl', name: 'Nederlands', og: 'nl_NL' },
	{ code: 'pl', name: 'Polski', og: 'pl_PL' },
	{ code: 'ru', name: 'Русский', og: 'ru_RU' },
	{ code: 'zh-Hant', name: '繁體中文', og: 'zh_TW' },
	{ code: 'zh-Hans', name: '简体中文', og: 'zh_CN' }
] as const;

export type Locale = (typeof LOCALES)[number]['code'];

/** English lives at the root, every other language under its own prefix. */
export const home = (lang: Locale) => (lang === 'en' ? '/' : `/${lang}/`);

/** The changelog exists in English and Polish. */
export const changelog = (lang: Locale) => (lang === 'pl' ? '/pl/changelog/' : '/changelog/');

/** The support page exists in every language. */
export const support = (lang: Locale) => `${home(lang)}support/`;

/** How wide a headline runs, in letters: Chinese characters take two, Cyrillic a little over one. Sizes headlines to fit two lines. */
export const letters = (text: string) => [...text].reduce((n, c) => n + (c > '\u2e80' ? 2 : c > '\u0400' && c < '\u0500' ? 1.15 : 1), 0);

/** The longest run of letters that cannot break: lines break at spaces, hyphens and between Chinese characters. */
export const longest = (text: string) => Math.max(1, ...text.split(/[\s\-\u2e80-\uffff]+/).map(letters));
