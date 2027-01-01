import { site } from '$lib/content';
import type { LegalPageContent } from '$lib/legalContent';

export const vernhaldAccountDeletionContent: Record<'ko' | 'en', LegalPageContent> = {
	ko: {
		title: '베른할드 연대기 데이터 삭제',
		description:
			'베른할드 연대기의 기기 내 데이터를 지우고 분석 데이터 삭제를 요청하는 방법입니다.',
		kicker: 'Vernhald Chronicles Data Deletion',
		lastUpdated: '2027년 1월 1일',
		intro:
			'베른할드 연대기는 Seori Labs가 제공합니다. 이용자 계정을 만들지 않으며 서버에 이용자 데이터를 보관하지 않습니다.',
		sections: [
			{
				title: '기기에 저장된 데이터',
				body: [
					'도전과 무한모드의 진행, 기록과 설정은 기기에만 저장됩니다. 앱을 삭제하면 함께 지워지며 되돌릴 수 없습니다.'
				]
			},
			{
				title: '이용 통계와 오류 보고',
				body: [
					'설정의 “사용 통계”와 “오류 보고”를 끄면 그 뒤로는 보내지 않습니다.',
					`이미 보낸 데이터의 삭제를 요청하려면 ${site.email}로 제목에 베른할드 연대기 데이터 삭제 요청이라고 적어 보내 주세요. 사용 기기와 대략적인 이용 기간을 적어 주시면 확인할 수 있는 범위를 안내하고 처리 결과를 회신합니다. 비밀번호나 결제 영수증은 보내지 마세요.`
				]
			},
			{
				title: '종료한 정기 리그와 인앱 구매',
				body: [
					'이전 버전의 정기 리그와 구매 확인에 쓰던 익명 식별자, 덱과 경기 기록, 구매 권한 연결은 2027년 1월 1일에 서버에서 모두 삭제했습니다. 따로 요청하지 않아도 됩니다.',
					'Google Play와 App Store의 구매 내역, 광고 제공자가 처리하는 데이터는 각 제공자의 삭제 절차를 따릅니다.'
				]
			}
		],
		footerNote: '삭제 요청을 확인하고 결과를 안내하는 데 필요한 최소한의 정보만 사용합니다.'
	},
	en: {
		title: 'Vernhald Chronicles Data Deletion',
		description:
			'How to remove on-device data from Vernhald Chronicles and request deletion of analytics data.',
		kicker: 'Vernhald Chronicles Data Deletion',
		lastUpdated: '1 January 2027',
		intro:
			'Vernhald Chronicles is provided by Seori Labs. It does not create user accounts, and we do not keep player data on a server.',
		sections: [
			{
				title: 'Data on your device',
				body: [
					'Challenge and Endless progress, records and settings are stored only on your device. Uninstalling the app deletes them, and they cannot be restored.'
				]
			},
			{
				title: 'Usage statistics and crash reports',
				body: [
					'Turn off “Usage stats” and “Crash reports” in Settings to stop sending them.',
					`To request deletion of data already sent, email ${site.email} with the subject Vernhald Chronicles Data Deletion Request. Tell us your device and roughly when you played, and we will explain what we can identify and reply with the result. Do not send passwords or payment receipts.`
				]
			},
			{
				title: 'The discontinued league and in-app purchases',
				body: [
					'The anonymous identifiers, decks, match records and entitlement links used by the scheduled league and purchase checks in earlier versions were all deleted from our server on 1 January 2027. You do not need to request this.',
					'Google Play and App Store purchase history and data processed by advertising providers follow the respective provider’s deletion process.'
				]
			}
		],
		footerNote: 'We use only the minimum information needed to process the request and reply.'
	}
};
