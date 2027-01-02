import type { PrivacyLocaleKey } from '$lib/content';
import type { LegalDocContent } from '$lib/legal/types';

export const moonToSunPrivacyPaths: Array<{ key: PrivacyLocaleKey; path: string }> = [
	{ key: 'ko', path: '/apps/planet-merge/privacy/' },
	{ key: 'en', path: '/en/apps/planet-merge/privacy/' }
];

const googlePolicyUrl = 'https://policies.google.com/privacy';
const applePolicyUrl = 'https://www.apple.com/legal/privacy/';

export const moonToSunPrivacyContent: Record<'ko' | 'en', LegalDocContent> = {
	ko: {
		title: '달에서 태양까지 개인정보처리방침',
		description:
			'기기 기록 삭제, 순위와 업적, 점수 카드 공유와 문의 시 처리하는 정보에 대해 안내합니다.',
		kicker: 'Moon to Sun',
		intro:
			'이 방침은 Seori Labs가 제공하는 달에서 태양까지의 Android와 iOS 앱(com.seorilabs.planetmerge)에 적용됩니다.',
		lastUpdated: '2027년 1월 2일',
		sections: [
			{
				title: '게임 기록',
				body: [
					'별도 회원 가입 없이 세 가지 모드를 이용할 수 있습니다. 기기는 진행 중인 판, 최고 점수, 퍼즐 기록, 발견한 천체, 배지와 설정을 저장합니다. Seori Labs는 플레이를 분석하지 않습니다. 게임에는 광고와 앱 내 결제가 없습니다. 유료 다운로드와 환불은 구입한 마켓에서 처리합니다.'
				]
			},
			{
				title: '순위와 업적',
				body: [
					'기기와 플랫폼 설정에 따라 게임 서비스에 자동으로 로그인될 수 있습니다. 게임 서비스에 연결하면 플랫폼의 플레이어 식별자를 사용해 계정별로 전송 대기 중인 기록과 처리 결과를 기기에 구분하여 보관합니다. Google Play Games 또는 Apple Game Center에서 클래식 최고 점수와 업적을 처리합니다. 순위표에 표시되는 프로필과 점수의 공개 범위는 각 플랫폼의 설정에 따릅니다. 네트워크에 연결되지 않아도 게임을 진행할 수 있습니다. Android에서는 Google Play 게임즈가 서비스 안정성과 개선을 위해 사용 정보와 진단 정보를 자동으로 수집합니다. Google은 게임 프로필을 만들거나 바꿀 때 게이머 이름과 아바타를 처리합니다. 이 게임은 친구 목록을 요청하지 않습니다. Google Play 게임즈 프로필에서 이 게임의 데이터를 삭제할 수 있습니다.'
				]
			},
			{
				title: '공유와 문의',
				body: [
					'결과 공유를 선택하면 기기에서 만든 점수 카드가 시스템 공유 화면에 나타납니다. 사용자가 앱과 받는 사람을 선택합니다. 선택한 앱에 전달한 사본은 해당 앱의 정책을 따릅니다. Android에서는 24시간이 지난 공유용 임시 파일을 다음 공유 시 정리합니다. 이메일 문의를 직접 보내면 답변에 필요한 회신 주소와 문의 내용을 받습니다. 계정 비밀번호나 인증 코드는 보내지 마세요.'
				]
			},
			{
				title: '보관과 삭제',
				body: [
					'기기의 게임 기록은 앱 데이터를 지우거나 기록을 초기화할 때까지 보관합니다. 설정에서 ‘지원 및 데이터’를 열고 ‘기기 기록 초기화’를 선택하면 진행 중인 판과 점수, 배지를 지울 수 있습니다. 설정과 플랫폼에 이미 전송된 기록은 유지됩니다. 플랫폼의 기록과 프로필은 해당 계정의 관리 기능을 이용해 주세요. 문의와 개인정보 관련 요청은 cs@seorilabs.com으로 보내실 수 있습니다.'
				]
			},
			{
				title: '서비스 제공자와 문의',
				body: [
					'Google과 Apple은 각 서비스의 방침에 따라 다른 국가에서 정보를 처리할 수 있습니다. 해당 서비스에서 기록을 보관하는 기간과 삭제하는 방법은 아래 방침에서 확인할 수 있습니다. 문의 기록은 답변과 후속 연락에 필요한 기간 동안 보관합니다. 법령에 따른 보관 의무가 있으면 해당 기간 동안 보관합니다. 열람, 정정, 삭제 또는 처리 정지를 요청하려면 cs@seorilabs.com으로 연락해 주세요.'
				],
				items: [
					{
						name: 'Seori',
						link: {
							label: 'Seori Labs 개인정보처리방침',
							href: 'https://www.seorilabs.com/privacy/'
						}
					},
					{
						name: 'Google',
						link: {
							label: 'Google 개인정보처리방침',
							href: 'https://policies.google.com/privacy?hl=ko'
						}
					},
					{
						name: 'Apple',
						link: {
							label: 'Apple 개인정보 처리방침',
							href: 'https://www.apple.com/kr/legal/privacy/'
						}
					}
				]
			}
		],
		footerNote: '이 게임은 광고와 앱 내 결제가 없는 유료 게임입니다.'
	},
	en: {
		title: 'Moon to Sun Privacy Policy',
		description:
			'Learn how to erase local progress and how rankings, achievements, score sharing and support requests work.',
		kicker: 'Moon to Sun',
		intro:
			'This policy applies to Moon to Sun for Android and iOS (com.seorilabs.planetmerge), provided by Seori Labs.',
		lastUpdated: 'January 2, 2027',
		sections: [
			{
				title: 'Progress on this device',
				body: [
					'All three modes work without a separate game account. The device stores your current games, scores, puzzle progress, discoveries, badges and preferences. Seori Labs does not analyze your gameplay. The game has no ads or in-app purchases. The store where you bought the game handles payment and refund requests.'
				]
			},
			{
				title: 'Rankings and achievements',
				body: [
					'Your device or platform settings may sign you into a game service automatically. When connected, the game uses your platform player identifier to keep pending and acknowledged results separate for each account on this device. Google Play Games or Apple Game Center handles your Classic best score and achievements. Your platform settings govern how your profile and scores appear to other players. You can play offline. On Android, Google Play Games automatically collects usage and diagnostic data for service stability and improvements. Google processes your gamer name and avatar when you create or update a gaming profile. This game does not request your friends list. You can delete data for this game in your Google Play Games profile.'
				]
			},
			{
				title: 'Sharing and support',
				body: [
					'Choosing to share a result makes a score card on your device and opens the system share sheet. You choose an app and a recipient. The receiving app controls copies you send to it. On Android, the next share clears temporary score cards more than 24 hours old. If you send a support email, we receive your return address and the message so we can reply. Please keep passwords and authentication codes out of support requests.'
				]
			},
			{
				title: 'Retention and deletion',
				body: [
					'Your game history remains on the device until you clear app data or erase local progress. In Settings, open Support & data and choose Erase local progress to remove your current games, scores and badges. Your preferences and records previously sent to a platform stay in place. Manage platform records and profiles through the platform account. Contact cs@seorilabs.com for support or privacy requests.'
				]
			},
			{
				title: 'Providers and privacy requests',
				body: [
					'Google and Apple may process information in other countries. Their policies explain how long they retain platform records and how you can ask to have them deleted. We keep support messages for as long as we need to respond and follow up, or as required by law. For access, correction, deletion or restriction requests, contact cs@seorilabs.com.'
				],
				items: [
					{
						name: 'Seori',
						link: {
							label: 'Seori Labs privacy policy',
							href: 'https://www.seorilabs.com/en/privacy/'
						}
					},
					{
						name: 'Google',
						link: {
							label: 'Google Privacy Policy',
							href: 'https://policies.google.com/privacy?hl=en'
						}
					},
					{
						name: 'Apple',
						link: {
							label: 'Apple Privacy Policy',
							href: 'https://www.apple.com/legal/privacy/'
						}
					}
				]
			}
		],
		footerNote: 'One purchase includes the whole game. There are no ads or in-app purchases.'
	}
};
