import type { PrivacyLocaleKey } from '$lib/content';
import type { LegalDocContent } from '$lib/legal/types';

export const crestAndMorphPrivacyPaths: Array<{ key: PrivacyLocaleKey; path: string }> = [
	{ key: 'ko', path: '/apps/crest-and-morph/privacy/' },
	{ key: 'en', path: '/en/apps/crest-and-morph/privacy/' }
];

const googlePolicyUrl = 'https://policies.google.com/privacy';
const applePolicyUrl = 'https://www.apple.com/legal/privacy/';

export const crestAndMorphPrivacyContent: Record<'ko' | 'en', LegalDocContent> = {
	ko: {
		title: '크레스티드 모프 숍 개인정보 처리방침',
		description:
			'크레스티드 모프 숍이 기기에 저장하는 기록과 스토어 결제의 처리 방식을 설명합니다.',
		kicker: '크레스티드 모프 숍',
		lastUpdated: '2027년 1월 1일',
		intro: '이 방침은 서리랩스가 제공하는 크레스티드 모프 숍(Crest & Morph)에 적용됩니다.',
		sections: [
			{
				title: '수집하지 않습니다',
				body: [
					'게임은 개인정보와 이용 통계를 수집하지 않습니다. 회원 가입, 광고, 분석 도구가 없고 게임 기록을 서리랩스의 서버로 보내지 않습니다.'
				]
			},
			{
				title: '기기에 보관하는 기록',
				body: [
					'가게와 게코, 족보, 도감, 설정은 기기에 저장합니다. 설정에서 진행을 초기화할 수 있고 앱을 지우면 함께 지워집니다. 기기의 백업 기능을 켜 두었다면 운영체제의 백업에 포함될 수 있습니다.'
				]
			},
			{
				title: '선택 상품의 결제',
				body: [
					'결제는 상품을 산 스토어가 처리합니다. 서리랩스는 카드 번호나 계좌 정보를 받지 않습니다. 게임은 스토어가 확인해 준 구매 내역을 기기에서만 검사하고, 산 상품, 거래 번호를 알아볼 수 없게 바꾼 값, 승인을 기다리는 구매의 요청 시각을 기기에 저장합니다.',
					'서리랩스는 스토어의 판매자 화면에서 상품, 금액, 국가 같은 판매 기록을 볼 수 있습니다. 환불과 문의 처리, 세금 신고에만 사용합니다.'
				],
				items: [
					{
						name: 'Google Play 결제',
						link: { label: 'Google 개인정보처리방침', href: googlePolicyUrl }
					},
					{ name: 'App Store 결제', link: { label: 'Apple 개인정보 보호', href: applePolicyUrl } }
				]
			},
			{
				title: '문의',
				body: [
					'개인정보 문의는 cs@seorilabs.com에 보내 주세요. 문의에 적은 이메일 주소와 내용은 답변과 요청 처리에 필요한 기간 동안 보관합니다.'
				]
			}
		],
		footerNote: '지원과 개인정보 문의는 cs@seorilabs.com으로 보내 주세요.'
	},
	en: {
		title: 'Crest & Morph Privacy Policy',
		description: 'What Crest & Morph saves on your device and how store purchases are handled.',
		kicker: 'Crest & Morph',
		lastUpdated: 'January 1, 2027',
		intro: 'This policy applies to Crest & Morph: Gecko Shop, provided by Seori Labs.',
		sections: [
			{
				title: 'We do not collect your data',
				body: [
					'The game does not collect personal data or usage statistics. It has no account, ads or analytics, and it does not send your game progress to a Seori Labs server.'
				]
			},
			{
				title: 'What is saved on your device',
				body: [
					'Your shop, geckos, family trees, album and settings are saved on your device. You can reset your progress in Settings, and deleting the app deletes them too. If device backup is turned on, your operating system may include them in its backup.'
				]
			},
			{
				title: 'Optional purchases',
				body: [
					'The store where you buy an item processes the payment. Seori Labs does not receive card or bank details. The game checks purchases confirmed by the store, and it does so only on your device. It saves which items you own, a scrambled form of the transaction number that cannot be read back, and when you requested any purchase that is still waiting for approval.',
					'In the seller tools of each store, Seori Labs can see sales records such as the item, price and country. We use them only for refunds, support and tax reporting.'
				],
				items: [
					{
						name: 'Google Play purchases',
						link: { label: 'Google Privacy Policy', href: googlePolicyUrl }
					},
					{ name: 'App Store purchases', link: { label: 'Apple Privacy', href: applePolicyUrl } }
				]
			},
			{
				title: 'Contact',
				body: [
					'Email cs@seorilabs.com with privacy questions. We keep the email address and message you provide for the time needed to respond and handle your request.'
				]
			}
		],
		footerNote: 'For privacy and support, email cs@seorilabs.com.'
	}
};
