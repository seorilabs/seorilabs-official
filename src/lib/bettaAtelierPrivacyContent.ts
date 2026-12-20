import { site, type Locale } from '$lib/content';
import type { LegalDocContent } from '$lib/legal/types';

export const bettaAtelierPrivacyPaths = [
	{ key: 'ko' as const, path: '/apps/betta-raising/privacy/' },
	{ key: 'en' as const, path: '/en/apps/betta-raising/privacy/' }
];

export const bettaAtelierPrivacyContent: Record<Locale, LegalDocContent> = {
	ko: {
		title: 'Betta Atelier 개인정보 처리방침',
		description: '베타 아틀리에의 게임 저장, 계정 연결, 구매와 계정 삭제에 관한 안내입니다.',
		kicker: 'Betta Atelier',
		lastUpdated: '2026년 12월 20일',
		intro:
			'이 방침은 Betta Atelier의 iPhone 버전(com.seorilabs.bettaraising)과 Google Play에서 Seorilabs Studio가 배포하는 버전(com.seroilabs.betta)에 적용됩니다.',
		sections: [
			{
				title: '기기에 저장하는 게임 진행',
				body: [
					'물고기, 수조와 게임 진행은 기기에 저장됩니다. 계정을 연결해도 이 기록이 다른 기기로 옮겨지지는 않습니다. 앱을 삭제하면 기기에 저장된 진행을 잃을 수 있습니다.',
					'서비스는 앱 버전, 운영체제, 언어와 같은 정보를 받아 요청을 처리하고 호환성과 오류를 확인할 수 있습니다. 설정에서 ‘데이터 분석 허용’을 끌 수 있습니다.'
				]
			},
			{
				title: '손님 계정과 계정 연결',
				body: [
					'Firebase와 Seori Labs Platform은 게임 계정 식별자를 사용해 손님 계정을 구분하고 구매한 상품을 지급합니다. 계정을 연결하거나 복구할 때는 계정 식별자와 로그인 검증 정보를 처리합니다.',
					'iPhone에서는 Apple로 로그인할 수 있습니다. 게임은 Apple에 이름이나 이메일 주소를 요청하지 않습니다. 계정을 연결할 때 Firebase App Check와 Apple의 App Attest로 앱의 진위를 확인합니다.',
					'Android에서는 Google 계정을 연결할 수 있습니다. 앱의 진위는 Firebase App Check와 Google Play Integrity로 확인합니다.'
				]
			},
			{
				title: '구매 기록과 복원',
				body: [
					'결제 수단과 주문은 이용한 스토어에 따라 Apple 또는 Google Play가 처리합니다. Seori Labs Platform은 상품, 주문과 구매 확인 정보, 계정 식별자, 지급과 환불 상태를 처리해 유료 진주 잔액과 구매한 권리를 관리합니다.',
					'iPhone에서는 손님으로 구매할 수 있습니다. 앱을 다시 설치하거나 다른 기기에서 구매 내역을 복구하려면 먼저 기존 기기에서 Apple 계정을 연결하세요. 연결하지 않은 손님 계정의 구매 내역은 새 계정으로 이전되지 않습니다.',
					'거래 확인, 중복 지급 방지, 분쟁 대응과 법령상 보존 의무에 필요한 범위에서 결제와 환불 기록을 보관합니다.'
				]
			},
			{
				id: 'account-deletion',
				title: '계정과 데이터 삭제 요청',
				body: [
					'게임 설정에서 ‘계정과 저장’을 열고 ‘계정 연결과 관리’에서 ‘계정 탈퇴’를 선택하세요. 같은 계정 화면에서 탈퇴 처리 상태를 확인할 수 있습니다.',
					`앱을 사용할 수 없다면 ${site.email}로 제목에 “Betta Atelier 계정 삭제 요청”을 적어 보내 주세요. 계정을 확인하는 데 필요한 정보를 안내한 뒤 삭제를 처리합니다. 비밀번호나 결제 카드 정보는 보내지 마세요.`,
					'게임의 Firebase 계정과 Seori Labs Platform 연결 정보를 삭제합니다. Apple 계정을 연결했다면 본인 확인 후 이 게임의 Apple 로그인 승인도 철회합니다. Apple 계정 또는 Google 계정 자체는 유지됩니다. 위에 설명한 거래 기록은 필요한 범위에서 보관합니다. 기기에 저장된 기록은 게임의 진행 초기화 기능으로 지울 수 있습니다.'
				]
			}
		],
		footerNote: `개인정보와 계정 삭제 관련 문의는 ${site.email}로 보내 주세요.`
	},
	en: {
		title: 'Betta Atelier Privacy Policy',
		description:
			'How Betta Atelier handles game progress, account linking, purchases and account deletion.',
		kicker: 'Betta Atelier',
		lastUpdated: 'December 20, 2026',
		intro:
			'This policy covers Betta Atelier for iPhone (com.seorilabs.bettaraising) and the version published on Google Play by Seorilabs Studio (com.seroilabs.betta).',
		sections: [
			{
				title: 'Game progress on your device',
				body: [
					'Your fish, tanks and game progress stay on your device. Linking an account does not transfer that progress to another device. Deleting the app may erase your local progress.',
					'The service may receive your app version, operating system and language to handle requests, check compatibility and investigate errors. You can turn off Allow analytics in Settings.'
				]
			},
			{
				title: 'Guest accounts and account linking',
				body: [
					'Firebase and Seori Labs Platform use a game account identifier to distinguish guest accounts and deliver purchases. When you link or recover an account, we process account identifiers and sign-in verification information.',
					'On iPhone, you can use Sign in with Apple. The game does not ask Apple for your name or email address. Firebase App Check and Apple App Attest verify the app when you link an account.',
					'On Android, you can link a Google account. Firebase App Check and Google Play Integrity help verify the app.'
				]
			},
			{
				title: 'Purchases and recovery',
				body: [
					'Apple or Google Play handles your payment method and order, depending on the store you use. Seori Labs Platform processes product and order details, purchase verification information, account identifiers, and delivery and refund status to manage your paid pearl balance and purchased benefits.',
					'On iPhone, you can buy as a guest. To recover purchases after reinstalling or changing devices, link your Apple Account on the original device first. Purchases from an unlinked guest account cannot transfer to a new account.',
					'We retain purchase and refund records as needed to verify transactions, prevent duplicate grants, resolve disputes and meet legal recordkeeping requirements.'
				]
			},
			{
				id: 'account-deletion',
				title: 'Request account and data deletion',
				body: [
					'In Settings, open Account and save, choose Link and manage account, then tap Delete account. You can check the status of your request on the account screen.',
					`If you cannot open the app, email ${site.email} with “Betta Atelier account deletion request” as the subject. We will explain what we need to verify your account and process the request. Please leave passwords and payment card details out of your message.`,
					'We delete your Firebase account for this game and its Seori Labs Platform account link. If you linked an Apple Account, we also revoke authorization for Sign in with Apple for this game after you confirm your identity. Your Apple or Google account remains active. We keep transaction records as described above. To clear local progress, reset progress in the game.'
				]
			}
		],
		footerNote: `Email ${site.email} with questions about privacy or account deletion.`
	}
};
