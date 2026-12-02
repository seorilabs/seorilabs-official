import type { LegalDocContent } from '$lib/legal/types';
import type { PrivacyLocaleKey } from '$lib/content';

export const dialInBrewPrivacyPaths: Array<{ key: PrivacyLocaleKey; path: string }> = [
	{ key: 'ko', path: '/apps/dial-in-brew/privacy/' },
	{ key: 'en', path: '/en/apps/dial-in-brew/privacy/' }
];

export const dialInBrewPrivacyContent: Record<'ko' | 'en', LegalDocContent> = {
	ko: {
		title: 'Dial-In Brew 개인정보 처리방침',
		description: 'Dial-In Brew의 기기 내 추출 기록, 백업, 광고와 개인정보 관리 안내입니다.',
		kicker: 'Dial-In Brew',
		lastUpdated: '2026년 12월 2일',
		intro:
			'이 방침은 Seori Labs가 제공하는 Dial-In Brew(Android 앱 식별자 com.seorilabs.dialinbrew)에 적용됩니다. 계정 없이 레시피를 비교하고 추출할 수 있습니다.',
		sections: [
			{
				title: '기기에 보관하는 기록',
				body: [
					'원두와 도구 이름, 레시피, 추출 시각과 선호 결과, 앱 언어를 기기에 저장합니다. Seori Labs는 이 기록을 서버로 전송하거나 앱 이용 통계를 수집하지 않습니다.',
					'설정에서 백업 파일을 내보낼 수 있습니다. 파일을 보낼 위치나 앱은 사용자가 선택합니다. 설정의 “기기의 데이터 모두 삭제”를 누르면 앱 안의 추출 기록과 설정이 지워집니다. 이미 내보낸 백업 파일은 보관 위치에서 별도로 지울 수 있습니다.'
				]
			},
			{
				title: 'Google AdMob과 광고 선택',
				body: [
					'완료한 추출 목록에 배너가 표시될 수 있습니다. Google Mobile Ads SDK는 광고 제공, 측정, 분석 및 부정 이용 방지를 위해 IP 주소, 광고 및 기기 식별자, 앱·광고 상호작용과 진단 정보를 수집하고 공유할 수 있습니다. IP 주소에서 대략적인 위치를 추정할 수 있습니다.',
					'지역에 따라 Google의 광고 동의 화면이 표시됩니다. 필요한 지역에서는 설정의 광고 개인정보 선택에서 결정을 다시 열 수 있습니다. Android 개인정보 보호 설정에서도 광고 ID를 관리할 수 있습니다. 광고가 표시되지 않아도 추출과 기록을 사용할 수 있습니다.',
					'Google의 처리 방식은 https://policies.google.com/technologies/partner-sites 에서 확인할 수 있습니다.'
				]
			},
			{
				title: '문의와 정보 관리',
				body: [
					'개인정보 문의와 지원은 cs@seorilabs.com으로 보낼 수 있습니다. 회신과 요청 처리에 필요한 이메일 주소와 문의 내용을 해결에 필요한 기간 동안 처리합니다.'
				]
			}
		],
		footerNote: '개인정보 문의 및 지원은 cs@seorilabs.com으로 보내 주세요.'
	},
	en: {
		title: 'Dial-In Brew Privacy Policy',
		description: 'How Dial-In Brew stores brew records, exports backups and uses Google AdMob.',
		kicker: 'Dial-In Brew',
		lastUpdated: 'December 2, 2026',
		intro:
			'This policy applies to Dial-In Brew (Android app ID com.seorilabs.dialinbrew), provided by Seori Labs. You can compare recipes and brew without an account.',
		sections: [
			{
				title: 'Records on your device',
				body: [
					'The app stores coffee and brewer names, recipes, brew times, tasting preferences and the app language on your device. Seori Labs does not send these records to a server or collect app usage analytics.',
					'You can export a backup in Settings. You choose where to save or share it. Delete all local data in Settings removes brew records and settings from the app. You can delete already exported copies separately wherever you saved them.'
				]
			},
			{
				title: 'Google AdMob and ad choices',
				body: [
					'A banner may appear in the completed brew history. The Google Mobile Ads SDK may collect and share your IP address, advertising or device identifiers, app and ad interactions, and diagnostics for ad delivery, measurement, analytics and fraud prevention. An IP address can reveal an approximate location.',
					'Google may display a consent message depending on your region. Where required, you can reopen your ad choices in the app settings. You can also manage the advertising ID in Android privacy settings. Brewing and record keeping work when ads are unavailable.',
					'For details about how Google processes data, see https://policies.google.com/technologies/partner-sites.'
				]
			},
			{
				title: 'Contact and data requests',
				body: [
					'For privacy questions or support, email cs@seorilabs.com. We use your email address and the contents of your message to respond to and resolve your request.'
				]
			}
		],
		footerNote: 'Privacy and support contact is cs@seorilabs.com.'
	}
};
