export const site = {
	name: 'Seori Labs',
	url: 'https://www.seorilabs.com',
	email: 'cs@seorilabs.com',
	image: '/og/home-1200x630.png'
};

export type Locale = 'ko' | 'en';

// 개인정보 처리방침(privacy)만 다국어를 지원한다. terms/support/home은 ko/en 유지.
export type PrivacyLocaleKey = 'ko' | 'en' | 'ja' | 'zh' | 'zh-tw' | 'de' | 'fr' | 'es';

export type PrivacyLocaleMeta = {
	key: PrivacyLocaleKey;
	// URL 경로 세그먼트(짧은 코드). ko는 접두어 없이 루트(/privacy/).
	urlPrefix: string;
	// hreflang / sitemap alternate 용 정식 언어 코드.
	hreflang: string;
	// <html lang> 및 <main lang> 속성 값.
	htmlLang: string;
	// 언어 전환 chip에 표시할 자국어 라벨.
	nativeLabel: string;
};

export const privacyLocales: PrivacyLocaleMeta[] = [
	{ key: 'ko', urlPrefix: '', hreflang: 'ko-KR', htmlLang: 'ko', nativeLabel: '한국어' },
	{ key: 'en', urlPrefix: 'en', hreflang: 'en', htmlLang: 'en', nativeLabel: 'English' },
	{ key: 'ja', urlPrefix: 'ja', hreflang: 'ja', htmlLang: 'ja', nativeLabel: '日本語' },
	{ key: 'zh', urlPrefix: 'zh', hreflang: 'zh-Hans', htmlLang: 'zh-Hans', nativeLabel: '简体中文' },
	{
		key: 'zh-tw',
		urlPrefix: 'zh-tw',
		hreflang: 'zh-Hant',
		htmlLang: 'zh-Hant',
		nativeLabel: '繁體中文'
	},
	{ key: 'de', urlPrefix: 'de', hreflang: 'de-DE', htmlLang: 'de', nativeLabel: 'Deutsch' },
	{ key: 'fr', urlPrefix: 'fr', hreflang: 'fr-FR', htmlLang: 'fr', nativeLabel: 'Français' },
	{ key: 'es', urlPrefix: 'es', hreflang: 'es-ES', htmlLang: 'es', nativeLabel: 'Español' }
];

// privacy 로케일의 /privacy/ 절대 경로. ko는 /privacy/, 그 외는 /{urlPrefix}/privacy/.
export function privacyPath(prefix: string): string {
	return prefix ? `/${prefix}/privacy/` : '/privacy/';
}

type HomeContent = {
	hreflang: string;
	metaTitle: string;
	metaDescription: string;
	web: {
		title: string;
		sites: Array<{
			name: string;
			description: string;
			href: string;
			action: string;
			art: 'chart' | 'company';
		}>;
	};
	studio: {
		title: string;
		body: string;
	};
	support: {
		title: string;
		body: string;
		links: Array<{ label: string; href: string }>;
	};
};

export const content: Record<Locale, HomeContent> = {
	ko: {
		hreflang: 'ko-KR',
		metaTitle: '서리랩스 | 웹 서비스, 앱, 게임',
		metaDescription:
			'서울 아파트 차트와 기업도감에서 공공데이터를 찾아보세요. 서리랩스의 생활 앱과 게임도 한곳에서 검색하고 설치할 수 있습니다.',
		web: {
			title: '웹 서비스',
			sites: [
				{
					name: '서울 아파트 차트',
					description: '단지별 매매·전월세 실거래가와 청약 결과를 확인하세요.',
					action: '실거래가 보기',
					href: 'https://apt.seorilabs.com/',
					art: 'chart'
				},
				{
					name: '기업도감',
					description: '업종과 지역별로 사업장 규모와 추정 평균 연봉을 비교하세요.',
					action: '기업 찾아보기',
					href: 'https://firmdex.seorilabs.com/',
					art: 'company'
				}
			]
		},
		studio: {
			title: '두 사람의 성에서 시작한 이름',
			body: "'서리'는 두 사람의 성 '서'와 '이'를 하나로 합쳐 만든 이름입니다. 작은 팀이라 만드는 사람과 답장하는 사람이 같습니다."
		},
		support: {
			title: '고객지원',
			body: '버그 신고, 결제와 구매 복원 문제, 개인정보 열람·삭제 요청을 같은 주소로 받습니다. 제품 이름과 쓰시는 기기, 문제가 생긴 시각을 적어 주시면 확인이 빠릅니다.',
			links: [
				{ label: '고객지원 안내', href: '/support/' },
				{ label: '법적 고지', href: '/legal/' }
			]
		}
	},
	en: {
		hreflang: 'en',
		metaTitle: 'Seori Labs | Web services, apps and games',
		metaDescription:
			'Explore Seoul Apartment Chart and Firmdex, find everyday tools and discover games from Seori Labs.',
		web: {
			title: 'Web services',
			sites: [
				{
					name: 'Seoul Apartment Chart',
					description: 'Check sales and rental prices by apartment complex in Seoul.',
					action: 'Explore prices',
					href: 'https://apt.seorilabs.com/',
					art: 'chart'
				},
				{
					name: 'Firmdex',
					description: 'Compare estimated salaries and workforce sizes across Korea.',
					action: 'Find companies',
					href: 'https://firmdex.seorilabs.com/',
					art: 'company'
				}
			]
		},
		studio: {
			title: 'A name made of two surnames',
			body: 'Seori joins two family names, Seo and Lee, into one word. The team is small enough that the person who builds an app is the one who writes back.'
		},
		support: {
			title: 'Contact support',
			body: 'Bug reports, purchase and restore problems, and privacy access or deletion requests all go to the same address. Tell us the product name, your device, and when it happened, and we can look faster.',
			links: [
				{ label: 'Support', href: '/en/support/' },
				{ label: 'Legal', href: '/en/legal/' }
			]
		}
	}
};
