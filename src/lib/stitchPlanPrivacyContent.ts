import type { PrivacyLocaleKey } from '$lib/content';
import type { LegalDocContent } from '$lib/legal/types';

export const stitchPlanPrivacyPaths: Array<{ key: PrivacyLocaleKey; path: string }> = [
  { key: 'ko', path: '/apps/stitch-plan/privacy/' },
  { key: 'en', path: '/en/apps/stitch-plan/privacy/' }
];

export const stitchPlanPrivacyContent: Record<'ko' | 'en', LegalDocContent> = {
	"ko": {
		"title": "Stitch Plan 개인정보 처리방침",
		"description": "Stitch Plan의 기기 내 뜨개 기록과 Google AdMob의 데이터 처리 방식입니다.",
		"kicker": "Stitch Plan",
		"lastUpdated": "2026년 12월 8일",
		"intro": "이 방침은 Seori Labs가 제공하고 Seori Apps가 Google Play에 게시하는 Stitch Plan(Android 앱 ID com.seorilabs.stitchplan)에 적용됩니다.",
		"sections": [
			{
				"title": "뜨개 기록 보관",
				"body": [
					"시험편 측정값, 비교 초안, 저장한 계획, 단위와 언어 설정을 기기에 저장합니다. 로그인 없이 계산과 저장 기능을 이용할 수 있습니다. Seori Labs는 뜨개 기록을 서버로 보내거나 별도의 앱 이용 통계를 수집하지 않습니다.",
					"설정에서 시험편, 계획과 초안을 삭제할 수 있습니다. 백업을 내보내면 Android에서 사용자가 선택한 위치나 앱으로 파일을 보냅니다. Stitch Plan에서 데이터를 삭제해도 이미 내보낸 파일은 해당 위치에 남습니다. 공유할 때 쓰는 임시 사본은 기기의 앱 캐시에 두고, 다음에 내보낼 때 24시간이 지난 사본을 삭제합니다."
				]
			},
			{
				"title": "Google AdMob과 광고 선택",
				"body": [
					"계획을 저장한 뒤 저장한 계획 목록에 배너가 표시될 수 있습니다. Google Mobile Ads SDK는 광고 제공과 측정, 분석, 부정 이용 방지를 위해 IP 주소, 앱 및 광고 상호작용, 진단 및 성능 정보, 기기 및 광고 식별자를 처리하고 공유할 수 있습니다. IP 주소로 대략적인 지역을 추정할 수 있습니다. Google은 SDK에서 수집한 데이터를 암호화해 전송합니다.",
					"지역에 따라 Google User Messaging Platform이 동의를 요청합니다. 앱 설정에 광고 개인정보 선택이 표시되면 선택을 변경하거나 철회할 수 있습니다. 광고를 이용할 수 없는 경우에도 계산과 저장은 작동합니다."
				],
				"items": [
					{
						"name": "Google의 데이터 처리와 관리 옵션",
						"link": {
							"label": "Google 개인정보 보호 및 약관",
							"href": "https://policies.google.com/technologies/partner-sites"
						}
					}
				]
			},
			{
				"title": "개인정보 문의",
				"body": [
					"cs@seorilabs.com으로 문의해 주세요. 이메일 주소와 문의 내용은 답변과 요청 처리에 필요한 기간 동안 보관합니다."
				]
			}
		],
		"footerNote": "지원 및 개인정보 문의는 cs@seorilabs.com으로 보내 주세요."
	},
	"en": {
		"title": "Stitch Plan Privacy Policy",
		"description": "How Stitch Plan stores knitting records and how Google AdMob handles data.",
		"kicker": "Stitch Plan",
		"lastUpdated": "December 8, 2026",
		"intro": "This policy applies to Stitch Plan (Android app ID com.seorilabs.stitchplan), provided by Seori Labs and published on Google Play by Seori Apps.",
		"sections": [
			{
				"title": "Knitting records on your device",
				"body": [
					"Stitch Plan stores swatch measurements, comparison drafts, saved plans, unit and language settings on your device. You can calculate and save without creating an account. Seori Labs does not send knitting records to a server or collect its own in-app usage analytics.",
					"You can delete swatches, plans and drafts in Settings. Exported backups are files that Android sends to the destination or app you choose. Deleting the data in Stitch Plan leaves any files you previously exported at that destination. We keep a temporary copy in the app cache for the sharing destination to read. The next export removes copies that are more than 24 hours old."
				]
			},
			{
				"title": "Google AdMob and ad choices",
				"body": [
					"A banner may appear in the saved plans list after you save a plan. The Google Mobile Ads SDK may process and share IP addresses, app and ad interactions, diagnostics and performance information, and device and advertising identifiers for ad delivery, measurement, analytics and fraud prevention. IP addresses can be used to estimate approximate location. Google encrypts SDK data in transit.",
					"Depending on your region, Google User Messaging Platform may ask for consent. Where Ad privacy choices is available in Settings, you can change or withdraw your choices. Calculations and saved plans work when ads are unavailable."
				],
				"items": [
					{
						"name": "Google data handling and privacy controls",
						"link": {
							"label": "Google Privacy & Terms",
							"href": "https://policies.google.com/technologies/partner-sites"
						}
					}
				]
			},
			{
				"title": "Contact",
				"body": [
					"Email cs@seorilabs.com with privacy questions. We retain your email address and message for as long as needed to respond and handle your request."
				]
			}
		],
		"footerNote": "For privacy and support, email cs@seorilabs.com."
	}
};
