import type { PrivacyLocaleKey } from '$lib/content';
import type { LegalDocContent } from '$lib/legal/types';

export const fretRelayPrivacyPaths: Array<{ key: PrivacyLocaleKey; path: string }> = [
	{ key: 'ko', path: '/apps/fretrelay/privacy/' },
	{ key: 'en', path: '/en/apps/fretrelay/privacy/' }
];

export const fretRelayPrivacyContent: Record<'ko' | 'en', LegalDocContent> = {
	ko: {
		title: 'FretRelay 개인정보 처리방침',
		description: 'FretRelay의 기기 내 연습 기록과 Google AdMob 데이터 처리 방식입니다.',
		kicker: 'FretRelay',
		lastUpdated: '2026년 12월 4일',
		intro:
			'이 방침은 Seori Labs가 제공하고 Seori Apps가 Google Play에 게시하는 FretRelay(Android 앱 ID com.seorilabs.fretrelay)에 적용됩니다.',
		sections: [
			{
				title: '연습 기록과 설정',
				body: [
					'진행 중인 연습, 완료한 연습 결과, 복습 목록과 지판 설정을 기기에 보관합니다. 설정에서 연습 기록을 지울 수 있습니다. Seori Labs는 이 기록을 서버로 전송하거나 자체 앱 이용 통계를 수집하지 않습니다.',
					'로그인과 마이크 권한 없이 내장 음원을 듣고 연습할 수 있습니다. 앱은 연주 소리를 녹음하지 않습니다.'
				]
			},
			{
				title: 'Google AdMob과 광고 선택',
				body: [
					'연습 기록 화면에 배너가 표시될 수 있습니다. Google Mobile Ads SDK는 광고 제공·측정, 분석과 부정 이용 방지를 위해 IP 주소, 앱 및 광고 상호작용, 진단·성능 정보, 기기 및 광고 식별자를 수집하고 공유할 수 있습니다. IP 주소는 대략적인 위치를 추정하는 데 쓰일 수 있습니다. Google은 SDK에서 수집한 데이터를 암호화해 전송합니다.',
					'지역에 따라 Google User Messaging Platform의 광고 동의 화면이 표시됩니다. 앱 설정에 광고 개인정보 선택 항목이 표시되면 선택을 변경하거나 철회할 수 있습니다. Android의 광고 개인정보 설정에서도 광고 ID를 관리할 수 있습니다. 연습과 기록은 광고 없이도 이용할 수 있습니다.',
					'Google의 처리 방식과 데이터 관리 옵션은 https://policies.google.com/technologies/partner-sites 에서 확인할 수 있습니다.'
				]
			},
			{
				title: '문의와 데이터 관리',
				body: [
					'개인정보 문의는 cs@seorilabs.com으로 보내 주세요. 이메일 주소와 문의 내용은 답변과 요청 처리에 필요한 기간 동안 보관합니다.'
				]
			}
		],
		footerNote: '개인정보 문의 및 지원은 cs@seorilabs.com으로 보내 주세요.'
	},
	en: {
		title: 'FretRelay Privacy Policy',
		description: 'How FretRelay stores practice records and how Google AdMob handles data.',
		kicker: 'FretRelay',
		lastUpdated: 'December 4, 2026',
		intro:
			'This policy applies to FretRelay (Android app ID com.seorilabs.fretrelay), provided by Seori Labs and published on Google Play by Seori Apps.',
		sections: [
			{
				title: 'Practice records and settings',
				body: [
					'FretRelay stores your current practice, completed exercises, review list, and fretboard settings on your device. You can delete your practice history in Settings. Seori Labs does not send these records to a server or collect its own in-app usage analytics.',
					'You can practice with the included audio without an account or microphone permission. FretRelay does not record you playing.'
				]
			},
			{
				title: 'Google AdMob and ad choices',
				body: [
					'A banner may appear in practice history. The Google Mobile Ads SDK may collect and share your IP address, app and ad interactions, diagnostics and performance information, and device and advertising identifiers for ad delivery, measurement, analytics, and fraud prevention. IP addresses can be used to estimate approximate location. Google encrypts SDK data in transit.',
					'Depending on your region, Google User Messaging Platform may display a consent message. Where ad privacy options are available in Settings, you can change or withdraw your choices. You can also manage the advertising ID in Android privacy settings. Practice and practice history work when ads are unavailable.',
					'For Google’s data handling and privacy controls, see https://policies.google.com/technologies/partner-sites.'
				]
			},
			{
				title: 'Contact and data requests',
				body: [
					'Email cs@seorilabs.com with privacy questions. We retain your email address and message for as long as needed to respond and resolve your request.'
				]
			}
		],
		footerNote: 'Privacy and support contact is cs@seorilabs.com.'
	}
};
