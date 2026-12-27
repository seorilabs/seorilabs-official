import type { Locale } from '$lib/content';

export type LandingMedia = {
	src: string;
	alt: string;
	width: number;
	height: number;
};

export type LandingVideo = {
	youtubeId: string;
	sectionTitle: string;
	/** 유튜브에 올린 제목과 설명. */
	title: string;
	description: string;
	/** ISO 날짜. */
	uploadedOn: string;
	seconds: number;
};

/**
 * 본문 섹션은 앱마다 설명 축이 다르다. 게임은 돌봄·교배·도감이고 생활 앱은
 * 기록·공유·알림이다. 구조를 고정하면 두 번째 앱에서 바로 깨지므로 판별 유니온으로 둔다.
 *
 * policy 섹션을 따로 둔 이유: 광고 유무, 확률형 아이템, 결제 조건은 앱마다 정반대라
 * 공통 기본값을 둘 수 없다. 앱별로 반드시 직접 쓰게 강제한다.
 */
export type LandingSection =
	| { kind: 'prose'; id: string; title: string; paragraphs: string[]; media?: LandingMedia[] }
	| {
			kind: 'feature-list';
			id: string;
			title: string;
			items: Array<{ title: string; body: string }>;
			media?: LandingMedia[];
	  }
	| {
			kind: 'audience';
			id: string;
			title: string;
			items: Array<{ title: string; body: string }>;
			media?: LandingMedia[];
	  }
	| { kind: 'policy'; id: string; title: string; bullets: string[] }
	| { kind: 'changelog'; id: string; title: string; version: string; bullets: string[] };

export type AppLanding = {
	/**
	 * 검색 결과에 노출되는 제목. h1은 스토어 등록명을 그대로 쓰고, 여기에는
	 * 사람이 실제로 치는 질의를 자연스럽게 담는다. 둘을 같게 두면 일반 질의를 놓친다.
	 */
	metaTitle: string;
	metaDescription: string;
	kicker: string;
	title: string;
	lead: string;
	/** 앱별로 반드시 직접 쓴다. 공통 기본값을 두지 않는다. */
	quickFacts: string[];
	sections: LandingSection[];
	/** 유튜브에 전체 공개한 세로 플레이 영상. 영상 검색 결과에 쓰는 구조화 데이터도 여기서 만든다. */
	video?: LandingVideo;
	installCtaTitle: string;
	faq: Array<{ q: string; a: string }>;
	support: {
		title: string;
		privacyLabel: string;
		supportLabel: string;
		contactLabel: string;
	};
	/** schema.org applicationCategory. 게임은 GameApplication을 쓴다. */
	applicationCategory: string;
	operatingSystem: string;
	contentRating: string;
	/** 도트 그림 게임만 켠다. 일반 화면에 쓰면 축소할 때 글자와 선이 거칠어진다. */
	pixelArt?: boolean;
};

export type AppLandingSet = Record<Locale, AppLanding> & {
	/** 한국어도 영어도 아닌 방문자에게 안내할 언어(hreflang x-default). 없으면 한국어다. */
	defaultLocale?: Locale;
};

/** 지원 영역 표시는 제품과 무관하게 같다. */
export const landingSupport: Record<Locale, AppLanding['support']> = {
	ko: {
		title: '지원과 정책',
		privacyLabel: '개인정보 처리방침',
		supportLabel: '고객지원 안내',
		contactLabel: '문의'
	},
	en: {
		title: 'Support and policies',
		privacyLabel: 'Privacy policy',
		supportLabel: 'Support',
		contactLabel: 'Contact'
	}
};
