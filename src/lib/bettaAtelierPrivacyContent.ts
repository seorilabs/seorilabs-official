import { site, type Locale } from '$lib/content';
import type { LegalDocContent } from '$lib/legal/types';

export const bettaAtelierPrivacyPaths = [
	{ key: 'ko' as const, path: '/apps/betta-raising/privacy/' },
	{ key: 'en' as const, path: '/en/apps/betta-raising/privacy/' }
];

export const bettaAtelierPrivacyContent: Record<Locale, LegalDocContent> = {
	ko: {
		title: 'Betta Atelier 개인정보 처리방침',
		description: 'Betta Atelier의 Google 로그인, Google Play 결제, 계정 삭제에 관한 안내입니다.',
		kicker: 'Betta Atelier',
		lastUpdated: '2026년 12월 13일',
		intro:
			'이 방침은 Seorilabs Studio가 Google Play에 배포하는 Betta Atelier(com.seroilabs.betta)에 적용됩니다.',
		sections: [
			{
				title: '게임 진행과 Google 로그인',
				body: [
					'물고기, 수조와 게임 진행은 사용자의 기기에 저장됩니다. Google 계정을 연결하면 Firebase와 Seori Labs Platform이 계정 식별자와 로그인 검증 정보를 처리합니다. 기기 앱의 진위를 확인하는 데 Firebase App Check와 Google Play Integrity를 사용합니다.',
					'서비스는 앱 버전, 운영체제, 언어와 같은 정보를 받아 요청을 처리하고 호환성과 오류를 확인할 수 있습니다.'
				]
			},
			{
				title: 'Google Play 결제',
				body: [
					'Google Play가 결제 수단과 주문을 처리합니다. 앱은 결제 카드 정보를 받지 않습니다. Seori Labs Platform은 상품, 주문과 구매 확인 정보, 계정 식별자, 지급과 환불 상태를 처리해 구매한 진주와 권리를 기록하고 복원합니다.',
					'결제·환불 기록은 거래 확인, 중복 지급 방지, 분쟁 대응과 관련 법령에 따른 보존을 위해 유지합니다.'
				]
			},
			{
				id: 'account-deletion',
				title: '계정과 데이터 삭제 요청',
				body: [
					'앱 설정의 계정 관리 화면에서 계정 삭제를 요청할 수 있습니다.',
					`앱을 사용할 수 없다면 ${site.email}로 제목에 “Betta Atelier 계정 삭제 요청”을 적어 보내 주세요. 계정을 확인하는 데 필요한 정보를 안내한 뒤 삭제를 처리합니다. 비밀번호나 결제 카드 정보는 보내지 마세요.`,
					'삭제 대상에는 이 게임의 Firebase 계정과 Seori Labs Platform 연결 정보가 포함됩니다. Google 계정 자체의 삭제는 Google에서 관리합니다. 앞서 설명한 거래 기록은 필요한 범위에서 보존됩니다. 기기에 저장된 진행을 지우려면 앱에서 진행을 초기화하거나 Android 설정에서 앱 데이터를 삭제하세요.'
				]
			}
		],
		footerNote: `개인정보와 계정 삭제 관련 문의는 ${site.email}로 보내 주세요.`
	},
	en: {
		title: 'Betta Atelier Privacy Policy',
		description:
			'How Betta Atelier uses Google Sign-In and Google Play Billing, and how to request account deletion.',
		kicker: 'Betta Atelier',
		lastUpdated: 'December 13, 2026',
		intro:
			'This policy applies to Betta Atelier (com.seroilabs.betta), published on Google Play by Seorilabs Studio.',
		sections: [
			{
				title: 'Game progress and Google Sign-In',
				body: [
					'Your fish, tanks, and game progress are stored on your device. When you link a Google account, Firebase and Seori Labs Platform process account identifiers and sign-in verification information. Firebase App Check and Google Play Integrity help verify the app on your device.',
					'The service may receive information such as your app version, operating system, and language to handle requests, check compatibility, and investigate errors.'
				]
			},
			{
				title: 'Google Play purchases',
				body: [
					'Google Play handles payment methods and orders. The app does not receive your card details. Seori Labs Platform processes product and order details, purchase verification information, account identifiers, and grant and refund status to record and restore purchased pearls and benefits.',
					'We retain purchase and refund records to verify transactions, prevent duplicate grants, resolve disputes, and meet legal recordkeeping requirements.'
				]
			},
			{
				id: 'account-deletion',
				title: 'Request account and data deletion',
				body: [
					'You can request account deletion from the account management screen in the app settings.',
					`If you cannot open the app, email ${site.email} with “Betta Atelier account deletion request” as the subject. We will explain what we need to verify your account and process the request. Please leave passwords and payment card details out of your message.`,
					'Deletion covers the game’s Firebase account and its Seori Labs Platform account link. Google manages deletion of your Google Account. We keep transaction records as described above. To clear local progress, reset progress in the app or clear its app data in Android settings.'
				]
			}
		],
		footerNote: `Email ${site.email} with questions about privacy or account deletion.`
	}
};
