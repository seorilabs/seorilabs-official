import type { Locale } from '$lib/content';
import type { StoreChannel } from '$lib/products/types';

export const playUrl = (packageName: string, country?: string) =>
	`https://play.google.com/store/apps/details?id=${packageName}${country ? `&gl=${country.toUpperCase()}` : ''}`;

export const appStoreUrl = (appId: string, country = 'kr') =>
	`https://apps.apple.com/${country}/app/id${appId}`;

/** 채널의 공개 웹 URL. 앱인토스는 URL이 없어 null을 돌려준다. */
export function channelUrl(channel: StoreChannel): string | null {
	switch (channel.kind) {
		case 'google-play':
			return playUrl(channel.packageName, channel.country);
		case 'app-store':
			return appStoreUrl(channel.appId, channel.country);
		case 'apps-in-toss':
			return null;
		case 'web':
			return channel.url;
	}
}

export const CHANNEL_LABEL: Record<StoreChannel['kind'], Record<Locale, string>> = {
	'google-play': { ko: 'Google Play', en: 'Google Play' },
	'app-store': { ko: 'App Store', en: 'App Store' },
	'apps-in-toss': { ko: '앱인토스', en: '앱인토스' },
	web: { ko: '웹에서 열기', en: 'Open on the web' }
};
