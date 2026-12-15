import type { Locale } from '$lib/content';

export const legalIndexContent: Record<
	Locale,
	{
		metaTitle: string;
		metaDescription: string;
		kicker: string;
		title: string;
		intro: string;
		globalHeading: string;
		productHeading: Record<'app' | 'game', string>;
		updatedLabel: string;
		backLabel: string;
	}
> = {
	ko: {
		metaTitle: '법적 고지 - Seori Labs',
		metaDescription:
			'서리랩스의 개인정보 처리방침, 이용약관, 고객지원 안내와 제품별 정책 문서를 한곳에 모았습니다.',
		kicker: 'Legal',
		title: '법적 고지',
		intro:
			'회사 공통 문서에 이어 앱과 게임별 정책을 확인할 수 있습니다. 각 웹 서비스의 정책은 해당 사이트에서 확인해 주세요.',
		globalHeading: '회사 공통 문서',
		productHeading: { app: '앱별 문서', game: '게임별 문서' },
		updatedLabel: '최종 수정일',
		backLabel: '홈으로'
	},
	en: {
		metaTitle: 'Legal - Seori Labs',
		metaDescription:
			'Privacy policy, terms of service, support information, and per-product policy documents from Seori Labs, collected in one place.',
		kicker: 'Legal',
		title: 'Legal',
		intro:
			'Find company policies below, followed by policies for apps and games. For a web service, see the policy on its website.',
		globalHeading: 'Company-wide',
		productHeading: { app: 'App policies', game: 'Game policies' },
		updatedLabel: 'Last updated',
		backLabel: 'Back home'
	}
};
