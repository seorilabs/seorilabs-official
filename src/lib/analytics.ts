const MEASUREMENT_ID = 'G-P9RMVQWTXL';
const CONSENT_STORAGE_KEY = 'seorilabs.analytics-consent.v1';
const SETTINGS_EVENT = 'seorilabs:open-analytics-settings';

type ConsentDecision = 'granted' | 'denied';

export type AnalyticsPlacement =
	| 'home_card'
	| 'apps_card'
	| 'landing_hero'
	| 'landing_install'
	| 'home_support'
	| 'product_support'
	| 'legal_support'
	| 'footer';

export type StoreChannel = 'google_play' | 'app_store' | 'web';

declare global {
	interface Window {
		dataLayer?: IArguments[];
		gtag?: (...args: unknown[]) => void;
	}
}

/** 시간대 이름이 Europe으로 시작하지 않지만 유럽 개인정보 규정이 적용되는 곳. */
const EUROPEAN_ZONES = new Set([
	'Africa/Ceuta',
	'America/Cayenne',
	'America/Guadeloupe',
	'America/Marigot',
	'America/Martinique',
	'America/Miquelon',
	'America/St_Barthelemy',
	'Asia/Famagusta',
	'Asia/Nicosia',
	'Atlantic/Azores',
	'Atlantic/Canary',
	'Atlantic/Faroe',
	'Atlantic/Madeira',
	'Atlantic/Reykjavik',
	'Indian/Mayotte',
	'Indian/Reunion'
]);
const OTHER_REGIONS = /^(Africa|America|Antarctica|Asia|Atlantic|Australia|Indian|Pacific)\//;

let tagRequested = false;

function isProductionHost(): boolean {
	return typeof window !== 'undefined' && window.location.hostname === 'www.seorilabs.com';
}

/** 유럽이거나 지역을 알 수 없는 방문자에게는 수집하기 전에 묻는다. */
function mustAskFirst(): boolean {
	const zone = Intl.DateTimeFormat().resolvedOptions().timeZone ?? '';
	return !OTHER_REGIONS.test(zone) || EUROPEAN_ZONES.has(zone);
}

function readConsent(): ConsentDecision | null {
	try {
		const value = window.localStorage.getItem(CONSENT_STORAGE_KEY);
		if (value === 'granted' || value === 'denied') return value;
	} catch {
		// 거부를 저장할 수 없는 브라우저에서는 지역과 관계없이 매번 묻는다.
		return null;
	}
	return mustAskFirst() ? null : 'granted';
}

function queueGtag(): void {
	window.dataLayer ??= [];
	window.gtag ??= function () {
		window.dataLayer?.push(arguments);
	};
}

function removeAnalyticsCookies(): void {
	for (const name of ['_ga', '_ga_P9RMVQWTXL']) {
		document.cookie = `${name}=; Max-Age=0; Path=/; SameSite=Lax`;
		if (window.location.hostname.endsWith('.seorilabs.com')) {
			document.cookie = `${name}=; Max-Age=0; Path=/; Domain=.seorilabs.com; SameSite=Lax`;
		}
	}
}

function loadGoogleTag(): void {
	if (!isProductionHost() || tagRequested) return;

	tagRequested = true;
	queueGtag();
	window.gtag?.('consent', 'default', {
		ad_storage: 'denied',
		ad_user_data: 'denied',
		ad_personalization: 'denied',
		analytics_storage: 'denied'
	});
	window.gtag?.('js', new Date());
	window.gtag?.('consent', 'update', {
		ad_storage: 'denied',
		ad_user_data: 'denied',
		ad_personalization: 'denied',
		analytics_storage: 'granted'
	});
	window.gtag?.('config', MEASUREMENT_ID);

	const script = document.createElement('script');
	script.async = true;
	script.src = `https://www.googletagmanager.com/gtag/js?id=${MEASUREMENT_ID}`;
	document.head.append(script);
}

/** 저장된 선택을 따르고, 없으면 지역에 따라 묻거나(null) 바로 수집한다(granted). */
export function getAnalyticsConsent(): ConsentDecision | null {
	return typeof window === 'undefined' ? null : readConsent();
}

export function saveAnalyticsConsent(decision: ConsentDecision): void {
	try {
		window.localStorage.setItem(CONSENT_STORAGE_KEY, decision);
	} catch {
		// 동의 선택을 저장할 수 없어도 현재 페이지의 선택은 존중한다.
	}

	if (decision === 'granted') {
		loadGoogleTag();
		return;
	}

	window.gtag?.('consent', 'update', {
		ad_storage: 'denied',
		ad_user_data: 'denied',
		ad_personalization: 'denied',
		analytics_storage: 'denied'
	});
	removeAnalyticsCookies();
}

export function initializeAnalytics(): void {
	if (getAnalyticsConsent() === 'granted') loadGoogleTag();
}

function track(eventName: string, parameters: Record<string, string>): void {
	if (!isProductionHost() || getAnalyticsConsent() !== 'granted') return;
	window.gtag?.('event', eventName, parameters);
}

export function trackStoreLinkClick(
	productSlug: string,
	storeChannel: StoreChannel,
	placement: AnalyticsPlacement
): void {
	track('store_link_click', {
		product_slug: productSlug,
		store_channel: storeChannel,
		placement
	});
}

export function trackContactClick(placement: AnalyticsPlacement): void {
	track('contact_click', { placement });
}

export function requestAnalyticsSettings(): void {
	if (typeof window !== 'undefined') window.dispatchEvent(new Event(SETTINGS_EVENT));
}

export function onAnalyticsSettingsRequest(listener: () => void): () => void {
	window.addEventListener(SETTINGS_EVENT, listener);
	return () => window.removeEventListener(SETTINGS_EVENT, listener);
}
