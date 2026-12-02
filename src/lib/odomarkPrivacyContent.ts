import type { LegalDocContent } from '$lib/legal/types';
import type { PrivacyLocaleKey } from '$lib/content';

export const odomarkPrivacyPaths: Array<{ key: PrivacyLocaleKey; path: string }> = [
	{ key: 'ko', path: '/apps/odomark/privacy/' },
	{ key: 'en', path: '/en/apps/odomark/privacy/' }
];

export const odomarkPrivacyContent: Record<'ko' | 'en', LegalDocContent> = {
	ko: {
		title: 'Odomark 개인정보 처리방침',
		description: 'Odomark의 기기 내 차량 기록, 정비 알림, 가져오기와 내보내기, 광고와 개인정보 관리 안내입니다.',
		kicker: 'Odomark',
		lastUpdated: '2026년 12월 3일',
		intro:
			'이 방침은 Seori Labs가 제공하는 Odomark(Android 앱 식별자 com.seorilabs.odomark)에 적용됩니다. 계정 없이 차량의 주유, 정비, 비용을 기록하고 다음 정비 시기를 확인할 수 있습니다.',
		sections: [
			{
				title: '기기에 보관하는 기록',
				body: [
					'차량 이름과 제조사·모델·연식, 단위와 통화, 주유 날짜·주행거리·주유량·금액, 정비 항목·비용·정비소, 기타 비용, 정비 주기 규칙과 앱 설정을 기기에 저장합니다. Seori Labs는 이 기록을 서버로 전송하거나 앱 이용 통계를 수집하지 않습니다.',
					'Android 백업이 켜져 있으면 Android가 앱 기록을 사용자의 Google 계정 기기 백업에 포함할 수 있습니다. 이 백업은 Android와 Google이 관리하며 Android 설정에서 끌 수 있습니다.',
					'설정의 “모든 데이터 삭제”를 누르면 앱 안의 차량 기록, 설정과 예약된 정비 알림이 지워집니다.'
				]
			},
			{
				title: '가져오기, 내보내기와 정비 이력 PDF',
				body: [
					'다른 앱에서 내보낸 CSV 파일이나 백업 파일은 사용자가 고른 파일만 기기 안에서 읽습니다. 파일 내용은 Seori Labs로 전송되지 않습니다.',
					'CSV 내보내기, 백업 파일과 정비 이력 PDF는 기기에서 만들어지며 저장 위치나 공유할 앱은 사용자가 선택합니다. 이미 내보낸 파일은 보관한 곳에서 따로 지울 수 있습니다.'
				]
			},
			{
				title: '정비 알림',
				body: [
					'정비 주기 규칙에서 알림을 켜면 예정일 오전에 기기에서 로컬 알림을 예약합니다. 서버를 거치는 푸시 알림은 사용하지 않습니다. 알림 권한은 Android 설정에서 언제든 끌 수 있습니다.'
				]
			},
			{
				title: 'Google AdMob과 광고 선택',
				body: [
					'기록 목록과 통계 화면에 배너가 표시될 수 있고, 기록을 저장한 뒤나 앱으로 돌아올 때 빈도를 제한한 전면 광고가 표시될 수 있습니다. 정비 이력 PDF를 만들 때는 사용자가 선택한 경우에만 보상형 광고가 재생됩니다. Google Mobile Ads SDK는 광고 제공, 측정, 분석 및 부정 이용 방지를 위해 IP 주소, 광고 및 기기 식별자, 앱·광고 상호작용과 진단 정보를 수집하고 공유할 수 있습니다. IP 주소에서 대략적인 위치를 추정할 수 있습니다.',
					'지역에 따라 Google의 광고 동의 화면이 표시됩니다. 필요한 지역에서는 설정의 “광고 개인정보 설정”에서 결정을 다시 열 수 있습니다. Android 개인정보 보호 설정에서도 광고 ID를 관리할 수 있습니다. 광고가 표시되지 않아도 기록, 가져오기, 내보내기와 백업을 사용할 수 있습니다.',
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
		title: 'Odomark Privacy Policy',
		description: 'How Odomark stores vehicle records on your device, schedules service reminders, imports and exports files, and uses Google AdMob.',
		kicker: 'Odomark',
		lastUpdated: 'December 3, 2026',
		intro:
			'This policy applies to Odomark (Android app ID com.seorilabs.odomark), provided by Seori Labs. You can log fill-ups, services and costs for your vehicles and see when service is due, without an account.',
		sections: [
			{
				title: 'Records on your device',
				body: [
					'The app stores vehicle names, make, model and year, units and currency, fill-up dates, odometer readings, fuel amounts and costs, service items, costs and shops, other costs, service reminder rules and app settings on your device. Seori Labs does not send these records to a server or collect app usage analytics.',
					'If Android backup is turned on, Android may include the app’s records in your device backup to your Google account. Android and Google manage that backup, and you can turn it off in Android settings.',
					'“Delete all data” in Settings removes vehicle records, settings and scheduled service reminders from the app.'
				]
			},
			{
				title: 'Import, export and service history',
				body: [
					'When you import a CSV or backup file exported from another app, Odomark reads only the file you pick, on your device. Its contents are not sent to Seori Labs.',
					'CSV exports, backup files and the service history PDF are created on your device. You choose where to save or share them. You can delete exported copies separately wherever you keep them.'
				]
			},
			{
				title: 'Service reminders',
				body: [
					'When you turn on a reminder for a service rule, the app schedules a local notification on your device for the morning of the due date. It does not use server push notifications. You can turn notification permission off at any time in Android settings.'
				]
			},
			{
				title: 'Google AdMob and ad choices',
				body: [
					'Banners may appear on the history and statistics screens, and frequency-limited full-screen ads may appear after you save a record or when you return to the app. A rewarded ad plays only when you choose to create the service history PDF. The Google Mobile Ads SDK may collect and share your IP address, advertising or device identifiers, app and ad interactions, and diagnostics for ad delivery, measurement, analytics and fraud prevention. An IP address can reveal an approximate location.',
					'Google may display a consent message depending on your region. Where required, you can reopen your choices from Ad privacy choices in Settings. You can also manage the advertising ID in Android privacy settings. Logging, import, export and backup work when ads are unavailable.',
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
