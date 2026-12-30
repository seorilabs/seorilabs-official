import type { Locale } from '$lib/content';

export type ProductStatus = 'live' | 'upcoming';
export type ProductCategory = 'game' | 'app';

/**
 * 앱인토스는 공개 웹 URL이 없다(토스 앱 내부에서만 열린다).
 * 링크로 만들 수 없다는 사실을 타입으로 강제한다.
 * searchName은 언어와 무관하게 토스 콘솔에 등록된 실제 검색 이름을 쓴다.
 */
export type StoreChannel =
	| { kind: 'google-play'; packageName: string; country?: string }
	| { kind: 'app-store'; appId: string; country?: string }
	| { kind: 'apps-in-toss'; searchName: string }
	/** 설치 없이 브라우저에서 쓰는 공개 서비스. 제품 정식 주소를 그대로 적는다. */
	| { kind: 'web'; url: string };

/** odds: 확률형 아이템 확률 정보(게임산업법 표시 의무, 검색 가능한 텍스트 페이지). */
export type LegalDocKind = 'privacy' | 'terms' | 'account-deletion' | 'odds';

export type LegalDocRef = {
	kind: LegalDocKind;
	/** 스토어 콘솔에 등록된 경로. 절대 바꾸지 않는다. 반드시 '/'로 끝난다. */
	path: Record<Locale, string>;
	/** sitemap lastmod 전용 ISO 날짜. 화면 표시용 lastUpdated 문자열과 별개다. */
	updated: string;
	/** 전용 페이지가 없어 개인정보처리방침 내부 앵커로 대신하는 경우. */
	legacyAnchor?: { path: string; id: string };
};

/**
 * 제품 전체 방침이 아닌 문서. 특정 마켓에만 적용되는 방침과 지원 문서가 여기에 속한다.
 * legal에 넣으면 제품 카드와 상세 화면이 모든 마켓의 방침처럼 보여주므로 따로 둔다.
 * 법적 고지 목록과 sitemap에만 쓰고, 이름에는 적용 범위를 적는다.
 */
export type ScopedDocRef = {
	label: Record<Locale, string>;
	/** 스토어 콘솔에 등록된 경로. 절대 바꾸지 않는다. 반드시 '/'로 끝난다. */
	path: Record<Locale, string>;
	/** sitemap lastmod 전용 ISO 날짜. */
	updated: string;
};

export type ProductVideo = {
	orientation: 'portrait' | 'landscape';
	/** 언어마다 자막이 다른 영상을 따로 올린다. */
	youtube: Record<Locale, { id: string; details?: VideoDetails }>;
};

/** 유튜브에 올린 제목과 설명. 상세 페이지가 있는 제품만 채워 구조화 데이터에 쓴다. */
export type VideoDetails = {
	title: string;
	description: string;
	/** 한국 시각 기준 ISO 날짜. */
	uploadedOn: string;
	seconds: number;
};

export type Product = {
	slug: string;
	/** 목록 노출 순서. 대표작이 밀리지 않도록 자동 정렬하지 않는다. */
	order: number;
	status: ProductStatus;
	category: ProductCategory;
	/** true인 제품만 /apps/{slug}/ 랜딩 페이지를 생성한다. */
	hasLanding: boolean;
	releasedOn?: string;
	/** 랜딩 페이지 sitemap lastmod. */
	updatedOn: string;
	/** 라이브 스토어 등록명을 그대로 쓴다. */
	name: Record<Locale, string>;
	/** 이름 변경 뒤에도 이전 이름과 새 스토어 이름을 모두 찾을 수 있게 한다. */
	searchAliases?: string[];
	/** 스토어 짧은 설명 원문. 심사를 통과한 문구라 새로 쓰지 않는다. */
	tagline: Record<Locale, string>;
	/** 랜딩 페이지 meta description. 랜딩이 있는 제품만 채운다. */
	description?: Record<Locale, string>;
	/** 제품별 특성 배지. 광고 정책은 앱마다 다르므로 공통 기본값을 두지 않는다. */
	badges: Record<Locale, string[]>;
	/** 스토어에서 돈을 내고 받는 앱. 가격은 바뀌므로 적지 않는다. */
	paid?: boolean;
	channels: StoreChannel[];
	media: { icon?: string; ogImage?: Record<Locale, string> };
	/** 짧은 영상과 정지 그림은 static/products/{slug}/video/{언어}.mp4, .webp에 둔다. */
	video?: ProductVideo;
	legal: LegalDocRef[];
	scopedDocs?: ScopedDocRef[];
};
