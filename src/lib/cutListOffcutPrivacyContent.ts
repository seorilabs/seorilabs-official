import type { Locale } from '$lib/content';
import type { LegalDocContent } from '$lib/legal/types';

export const cutListOffcutPrivacyPaths: Array<{ key: Locale; path: string }> = [
	{ key: 'ko', path: '/apps/cutlist-offcut/privacy/' },
	{ key: 'en', path: '/en/apps/cutlist-offcut/privacy/' }
];

export const cutListOffcutPrivacyContent: Record<Locale, LegalDocContent> = {
	ko: {
		title: 'CutList & Offcut 개인정보 처리방침',
		description:
			'기기 내 재단 기록, 파일 내보내기, Google AdMob 배너와 광고 개인정보 선택을 안내합니다.',
		kicker: 'CutList & Offcut',
		lastUpdated: '2026년 12월 3일',
		lastUpdatedLabel: '시행일 및 최종 수정일',
		backLabel: '서리랩스 홈으로',
		languageLabel: '언어',
		intro:
			'이 방침은 Seori Apps가 Google Play에 배포하고 서리랩스가 지원하는 CutList & Offcut(Android 패키지 com.seorilabs.cutlistoffcut)에 적용됩니다.',
		sections: [
			{
				title: '기기에 저장하는 정보',
				body: [
					'프로젝트 이름, 부품과 판재의 규격, 재단 계획, 자투리의 재질과 보관 위치, 앱 설정은 기기의 로컬 데이터베이스에 저장합니다. 계산과 기록 이용은 오프라인으로 가능합니다.',
					'앱은 계정이나 서버 동기화를 제공하지 않습니다. 개발자 서버로 프로젝트 기록을 전송하거나 광고 요청에 프로젝트 기록을 넣지 않습니다.'
				]
			},
			{
				title: '백업 파일과 기록 삭제',
				body: [
					'설정에서 JSON 백업을 내보낼 수 있습니다. 내보내기를 선택하면 앱은 기기의 임시 저장 공간에 백업을 만들고 Android 공유 화면을 엽니다. 사용자가 선택한 앱이나 저장 위치로 파일을 보내며 해당 제공자의 방침이 적용됩니다.',
					'설정에서 로컬 기록을 삭제할 수 있습니다. 앱 밖에 저장하거나 공유한 파일은 해당 위치에서 직접 삭제해야 합니다.'
				]
			},
			{
				title: 'Google AdMob 배너와 동의 설정',
				body: [
					'프로젝트 목록에 Google AdMob 배너를 표시합니다. Google 및 광고 파트너는 광고 제공, 측정, 부정 이용 방지를 위해 IP 주소와 이를 바탕으로 추정한 대략적 위치, 기기 및 광고 식별자, 앱·광고 상호작용, 진단 정보를 처리할 수 있습니다. 광고 SDK가 처리하는 데이터는 전송 중 암호화됩니다.',
					'필요한 지역에서는 Google User Messaging Platform으로 광고 개인정보 선택을 받습니다. 제공되는 경우 앱 설정의 광고 개인정보 메뉴에서 선택을 변경할 수 있습니다. 광고 선택은 재단과 자투리 관리 기능 이용에 영향을 주지 않습니다.',
					'Google 및 광고 파트너는 이용자의 국가 밖에서 정보를 처리할 수 있습니다. Google의 처리 방식은 https://policies.google.com/privacy 와 https://policies.google.com/technologies/partner-sites 에서 확인할 수 있습니다.'
				]
			},
			{
				title: '이용 대상과 문의',
				body: [
					'앱은 성인 목공 사용자를 대상으로 합니다. 개인정보 열람·정정·삭제 요청과 지원 문의는 cs@seorilabs.com으로 보내 주세요. 문의에 답하기 위해 발신 이메일 주소와 문의 내용을 처리합니다.'
				]
			}
		],
		footerNote: 'CutList & Offcut 개인정보 및 지원 문의는 cs@seorilabs.com으로 보내 주세요.'
	},
	en: {
		title: 'CutList & Offcut Privacy Policy',
		description:
			'On-device workshop records, backup export, Google AdMob banners and ad privacy choices.',
		kicker: 'CutList & Offcut',
		lastUpdated: 'December 3, 2026',
		lastUpdatedLabel: 'Effective and last updated',
		backLabel: 'Back to Seori Labs',
		languageLabel: 'Language',
		intro:
			'This policy applies to CutList & Offcut (Android package com.seorilabs.cutlistoffcut), distributed on Google Play by Seori Apps and supported by Seori Labs.',
		sections: [
			{
				title: 'Records stored on your device',
				body: [
					'Project names, part and sheet dimensions, cutting plans, offcut materials and storage locations, and app settings are stored in a local database on your device. You can calculate cuts and use your records offline.',
					'The app does not offer accounts or server sync. It does not send project records to our servers or include them in ad requests.'
				]
			},
			{
				title: 'Exporting and deleting records',
				body: [
					'You can export a JSON backup from Settings. The app creates a temporary file on your device and opens the Android share sheet. The file goes to the app or storage destination you choose, where the recipient’s privacy policy applies.',
					'You can delete local records in Settings. Delete files you have saved or shared outside the app directly from those destinations.'
				]
			},
			{
				title: 'Google AdMob banners and consent',
				body: [
					'The project list displays a Google AdMob banner. Google and its advertising partners may process IP addresses and approximate location inferred from them, device and advertising identifiers, app and ad interactions, and diagnostic information for ad delivery, measurement and fraud prevention. The ad SDK encrypts data in transit.',
					'In regions where required, the app uses Google’s User Messaging Platform to collect ad privacy choices. When available, you can change those choices in the app’s ad privacy settings. Your choices do not affect access to cut planning or offcut inventory.',
					'Google and its partners may process data outside your country. See https://policies.google.com/privacy and https://policies.google.com/technologies/partner-sites for details on Google’s data use.'
				]
			},
			{
				title: 'Audience and contact',
				body: [
					'The app is intended for adult woodworkers. Send privacy requests, including requests to access, correct or delete information, and support questions to cs@seorilabs.com. We process your email address and message to respond.'
				]
			}
		],
		footerNote:
			'Privacy and support questions about CutList & Offcut can be sent to cs@seorilabs.com.'
	}
};
