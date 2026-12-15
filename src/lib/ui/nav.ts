import type { Locale } from '$lib/content';
import type { ProductCategory } from '$lib/products/types';

export const homeHref = (locale: Locale) => (locale === 'ko' ? '/' : '/en/');

export const otherLocale = (locale: Locale): Locale => (locale === 'ko' ? 'en' : 'ko');

export const languageToggle: Record<Locale, { label: string; text: string }> = {
	ko: { label: 'Switch to English', text: 'EN' },
	en: { label: '한국어로 보기', text: 'KR' }
};

export function catalogLink(locale: Locale, category: ProductCategory) {
	const ko = locale === 'ko';
	return category === 'game'
		? { name: ko ? '게임' : 'Games', path: `${homeHref(locale)}games/` }
		: { name: ko ? '앱' : 'Apps', path: `${homeHref(locale)}apps/` };
}

export function siteNav(locale: Locale) {
	const home = homeHref(locale);
	return [
		{ name: locale === 'ko' ? '전체' : 'All', path: home },
		{ name: locale === 'ko' ? '웹 서비스' : 'Web services', path: `${home}#web` },
		catalogLink(locale, 'app'),
		catalogLink(locale, 'game')
	];
}
