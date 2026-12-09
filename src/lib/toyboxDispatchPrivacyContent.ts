import type { PrivacyLocaleKey } from '$lib/content';
import type { LegalDocContent } from '$lib/legal/types';

export const toyboxDispatchPrivacyPaths: Array<{ key: PrivacyLocaleKey; path: string }> = [
	{ key: 'ko', path: '/apps/toybox-dispatch/privacy/' },
	{ key: 'en', path: '/en/apps/toybox-dispatch/privacy/' }
];

const googlePolicyUrl = 'https://policies.google.com/technologies/partner-sites';

export const toyboxDispatchPrivacyContent: Record<'ko' | 'en', LegalDocContent> = {
	ko: {
		title: '장난감 포장소 개인정보 처리방침',
		description: '장난감 포장소의 기기 내 진행 기록과 광고 데이터 처리 방식을 설명합니다.',
		kicker: '장난감 포장소',
		lastUpdated: '2026년 12월 9일',
		intro: '이 방침은 서리랩스가 제공하는 장난감 포장소(Toybox Dispatch)에 적용됩니다.',
		sections: [
			{
				title: '기기에 보관하는 진행 기록',
				body: [
					'완료한 판, 스탬프, 풀던 퍼즐, 설정과 광고 힌트 이용 횟수는 기기에 저장합니다. 계정 없이 플레이할 수 있으며 퍼즐 진행 기록은 게임 서버로 보내지 않습니다. 설정에서 진행 기록을 초기화할 수 있습니다.'
				]
			},
			{
				title: '선택형 광고와 개인정보 선택',
				body: [
					'5판부터 광고를 보고 다음 이동 힌트를 받을 수 있습니다. Google Mobile Ads SDK는 광고 제공과 측정, 부정 트래픽 방지를 위해 IP 주소, 대략적인 위치, 기기 및 광고 식별자, 앱과 광고 상호작용, 진단 및 성능 정보를 처리할 수 있습니다. 광고 제공 가능 여부와 빈도를 확인하기 위한 연결 요청도 처리합니다.',
					'Android에서는 지역에 따라 Google이 개인정보 선택을 요청합니다. 앱 설정에 광고 개인정보 메뉴가 표시되면 선택을 변경할 수 있습니다. iOS에서는 비개인화 광고를 사용합니다. 광고를 보지 않아도 모든 판을 풀고 진행을 저장할 수 있습니다.'
				],
				items: [
					{
						name: 'Google의 데이터 처리',
						link: { label: 'Google 개인정보 보호 및 약관', href: googlePolicyUrl }
					}
				]
			},
			{
				title: '문의와 기록 삭제',
				body: [
					'개인정보 문의는 cs@seorilabs.com에 보내 주세요. 문의에 적은 이메일 주소와 내용은 답변과 요청 처리에 필요한 기간 동안 보관합니다.'
				]
			}
		],
		footerNote: '지원과 개인정보 문의는 cs@seorilabs.com으로 보내 주세요.'
	},
	en: {
		title: 'Toybox Dispatch Privacy Policy',
		description: 'How Toybox Dispatch stores local progress and handles advertising data.',
		kicker: 'Toybox Dispatch',
		lastUpdated: 'December 9, 2026',
		intro: 'This policy applies to Toybox Dispatch, provided by Seori Labs.',
		sections: [
			{
				title: 'Progress stored on your device',
				body: [
					'Completed levels, stamps, your unfinished puzzle, preferences, and hint-ad counts are saved on your device. The app does not require an account or send puzzle progress to a game server. You can reset your progress in Settings.'
				]
			},
			{
				title: 'Optional ads and privacy choices',
				body: [
					'From level five, you can watch an ad for a next-move hint. The Google Mobile Ads SDK may process IP addresses, approximate location, device and advertising identifiers, app and ad interactions, and diagnostic and performance data for ad delivery, measurement, and fraud prevention. The app also requests ad availability and frequency settings.',
					'Depending on your region, Google may ask you to make privacy choices on Android. You can change those choices under Ad privacy in Settings when that option is available. On iOS, the app uses non-personalized ads. All levels and saved progress work without watching ads.'
				],
				items: [
					{
						name: 'How Google handles data',
						link: { label: 'Google Privacy & Terms', href: googlePolicyUrl }
					}
				]
			},
			{
				title: 'Contact and deletion requests',
				body: [
					'Email cs@seorilabs.com with privacy questions. We keep the email address and message you provide for the time needed to respond and handle your request.'
				]
			}
		],
		footerNote: 'For privacy and support, email cs@seorilabs.com.'
	}
};
